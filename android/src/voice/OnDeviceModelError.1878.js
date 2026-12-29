// Metro 1878 · OnDeviceModelError
module.exports = function(H) {
  // F1879
  function make1879(env) {
    return H.capture(function module1878(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
      r3 = H.scope(env);
      r9 = metroRequire;
      r3[0] = r9;
      r4 = exports;
      r2 = dependencies;
      r3[1] = r2;
      r16 = make13145(r3);
      r3[7] = r16;
      r1 = void 0;
      r8 = make13147(r1);
      r3[8] = r8;
      r7 = make13148(r1);
      r3[9] = r7;
      r11 = make13150(r3);
      r3[10] = r11;
      r12 = make13151(r3);
      r3[11] = r12;
      r17 = make13152(r1);
      r3[12] = r17;
      r14 = make13153(r3);
      r3[13] = r14;
      r15 = make13154(r3);
      r3[14] = r15;
      r10 = make13155(r3);
      r3[15] = r10;
      r5 = make13156(r1);
      r3[16] = r5;
      r18 = make13157(r3);
      r3[17] = r18;
      r5 = make13158(r3);
      r3[18] = r5;
      r19 = make13159(r3);
      r3[19] = r19;
      r5 = make13160(r3);
      r3[20] = r5;
      r13 = make13161(r3);
      r3[21] = r13;
      r5 = make13162(r3);
      r3[22] = r5;
      r20 = make13163(r3);
      r3[23] = r20;
      r5 = make13164(r3);
      r3[24] = r5;
      r5 = make13166(r3);
      r3[25] = r5;
      r5 = make13168(r3);
      r3[26] = r5;
      r5 = make13169(r1);
      r3[27] = r5;
      r5 = make13170(r3);
      r3[28] = r5;
      r5 = make13171(r3);
      r3[29] = r5;
      r5 = make13172(r3);
      r3[30] = r5;
      r5 = make13173(r3);
      r3[31] = r5;
      r5 = make13174(r3);
      r3[32] = r5;
      r5 = make13175(r3);
      r3[33] = r5;
      r5 = make13176(r3);
      r3[34] = r5;
      r5 = make13177(r3);
      r3[35] = r5;
      r5 = make13178(r3);
      r3[36] = r5;
      r5 = make13179(r3);
      r3[37] = r5;
      r5 = make13180(r3);
      r3[38] = r5;
      r5 = make13181(r3);
      r3[39] = r5;
      r5 = make13182(r3);
      r3[40] = r5;
      r5 = make13183(r3);
      r3[41] = r5;
      r5 = make13184(r3);
      r3[42] = r5;
      r5 = make13185(r1);
      r3[43] = r5;
      r6 = make13186(r3);
      r3[47] = r6;
      r5 = make13190(r3);
      r3[48] = r5;
      r5 = make13192(r3);
      r3[49] = r5;
      r5 = make13194(r3);
      r3[50] = r5;
      r5 = make13196(r3);
      r3[51] = r5;
      r5 = make13199(r3);
      r3[52] = r5;
      r5 = make13201(r3);
      r3[53] = r5;
      r5 = make13203(r3);
      r3[54] = r5;
      r5 = make13205(r3);
      r3[55] = r5;
      r5 = globalThis;
      r24 = H.globalValue("Object");
      r23 = r24.defineProperty;
      r22 = "__esModule";
      r21 = {value: true};
      r21 = Reflect.apply(r23, r24, [r4, r22, r21]);
      r4.ON_DEVICE_MODELS = r1;
      r4.OnDeviceModelError = r1;
      r4.SLICE_BYTES = r1;
      r4.VOICE_ONDEVICE_EVENTS = r1;
      r21 = make13188(r3);
      r4.canStreamOnDeviceVoice = r21;
      r21 = make13187(r3);
      r4.canUseOnDeviceVoice = r21;
      r21 = make13195(r3);
      r4.cancelOnDeviceStream = r21;
      r4.defaultStorage = r1;
      r21 = make13204(r3);
      r4.detectOnDeviceLanguage = r21;
      r21 = make13165(r3);
      r4.ensureModelForType = r21;
      r21 = make13191(r3);
      r4.feedOnDevicePcm = r21;
      r4.installModel = r20;
      r4.installedDirOf = r19;
      r4.isModelReady = r18;
      r4.joinPath = r17;
      r17 = make13198(r3);
      r4.loadOnDeviceModel = r17;
      r4.manifestsOfType = r16;
      r16 = make13149(r1);
      r4.missingFiles = r16;
      r4.modelDirOf = r15;
      r4.modelsRoot = r14;
      r14 = make13167(r3);
      r4.removeModel = r14;
      r14 = make13146(r3);
      r4.requiredManifests = r14;
      r4.resolveModelDir = r13;
      r4.sliceCountOf = r12;
      r4.sliceSizeOf = r11;
      r4.stagingDirOf = r10;
      r10 = make13189(r3);
      r4.startOnDeviceStream = r10;
      r10 = make13193(r3);
      r4.stopOnDeviceStream = r10;
      r10 = make13197(r3);
      r4.subscribeOnDeviceVoiceEvents = r10;
      r4.totalBytesOf = r8;
      r8 = make13202(r3);
      r4.transcribeOnDeviceFile = r8;
      r8 = make13200(r3);
      r4.unloadOnDeviceModel = r8;
      r4.validateManifest = r7;
      r4.voiceOnDeviceModule = r6;
      r6 = r2[0];
      r8 = Reflect.apply(r9, r1, [r6]);
      r7 = r8.default;
      r6 = r2[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r6 = Reflect.apply(r7, r8, [r6]);
      r3[2] = r6;
      r7 = r2[2];
      r7 = Reflect.apply(r9, r1, [r7]);
      r3[3] = r7;
      r7 = r2[0];
      r8 = Reflect.apply(r9, r1, [r7]);
      r7 = r8.default;
      r2 = r2[3];
      r2 = Reflect.apply(r9, r1, [r2]);
      r2 = Reflect.apply(r7, r8, [r2]);
      r8 = H.globalValue("Error");
      r7 = H.derived(make13206(r3), r8);
      r3[56] = r7;
      r3[4] = r7;
      r4.OnDeviceModelError = r7;
      r0 = 8388608;
      r4.SLICE_BYTES = r0;
      r3[5] = r0;
      r8 = H.globalValue("Object");
      r7 = r8.freeze;
      r9 = {name: "sensevoice", type: "asr", version: "2365bae", optional: false, note: "SenseVoiceSmall int8：中英日韩粤，自带 LID、标点与 ITN", files: null};
      r10 = {path: "model.int8.onnx", url: "https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/model.int8.onnx", mirrors: null, size: 239233841, sha256: "c71f0ce00bec95b07744e116345e33d8cbbe08cef896382cf907bf4b51a2cd51"};
      r5 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/model.int8.onnx"];
      r10.mirrors = r5;
      r5 = [];
      r5[0] = r10;
      r10 = {path: "tokens.txt", url: "https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/tokens.txt", mirrors: null, size: 315894, sha256: "f449eb28dc567533d7fa59be34e2abca8784f771850c78a47fb731a31429a1dc"};
      r11 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17/resolve/2365baeacb507f821a0c8120fcee3d484dba7a07/tokens.txt"];
      r10.mirrors = r11;
      r5[1] = r10;
      r9.files = r5;
      r5 = [];
      r5[0] = r9;
      r9 = {name: "streaming-zipformer", type: "asr-stream", version: "98590b7", optional: false, note: "流式 Zipformer 中英双语 int8：边说边出字（真正的流式识别，非 SenseVoice 那种整段模型）", files: null};
      r11 = {path: "encoder-epoch-99-avg-1.int8.onnx", url: "https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/encoder-epoch-99-avg-1.int8.onnx", mirrors: null, size: 181895032, sha256: "8fa764187a261844f859d7143ebaa563af5d10adfece4c18a8f414c88cba2a9b"};
      r10 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/encoder-epoch-99-avg-1.int8.onnx"];
      r11.mirrors = r10;
      r10 = [];
      r10[0] = r11;
      r11 = {path: "decoder-epoch-99-avg-1.int8.onnx", url: "https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/decoder-epoch-99-avg-1.int8.onnx", mirrors: null, size: 13091040, sha256: "1a70c593d71e53f023f5f55b0b4cfff5055abb786ee3992e5f63dc2e273cc4fa"};
      r12 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/decoder-epoch-99-avg-1.int8.onnx"];
      r11.mirrors = r12;
      r10[1] = r11;
      r11 = {path: "joiner-epoch-99-avg-1.int8.onnx", url: "https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/joiner-epoch-99-avg-1.int8.onnx", mirrors: null, size: 3228404, sha256: "1ed689c5ed19dbaa725d9d191bb4822b5f4855a39e1ffd28cbc1f340d25b2ee0"};
      r12 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/joiner-epoch-99-avg-1.int8.onnx"];
      r11.mirrors = r12;
      r10[2] = r11;
      r11 = {path: "tokens.txt", url: "https://huggingface.co/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/tokens.txt", mirrors: null, size: 56317, sha256: "a8e0e4ec53810e433789b54a5c0134a7eaa2ffca595a6334d54c00da858841d3"};
      r12 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-streaming-zipformer-bilingual-zh-en-2023-02-20/resolve/98590b7ed6443e77b714204da2757d75e1a642f4/tokens.txt"];
      r11.mirrors = r12;
      r10[3] = r11;
      r9.files = r10;
      r5[1] = r9;
      r9 = {name: "silero-vad", type: "vad", version: "fba88cd", optional: false, note: "Silero VAD：判断一句话什么时候说完，流式识别的分段依据", files: null};
      r11 = {path: "silero_vad.onnx", url: "https://huggingface.co/csukuangfj/vad/resolve/fba88cd2e921609e7675c3aaf51e0b9b295da4bc/silero_vad.onnx", mirrors: null, size: 1807522, sha256: "a35ebf52fd3ce5f1469b2a36158dba761bc47b973ea3382b3186ca15b1f5af28"};
      r10 = ["https://hf-mirror.com/csukuangfj/vad/resolve/fba88cd2e921609e7675c3aaf51e0b9b295da4bc/silero_vad.onnx"];
      r11.mirrors = r10;
      r10 = [];
      r10[0] = r11;
      r9.files = r10;
      r5[2] = r9;
      r9 = {name: "punct-ct-transformer", type: "punctuation", version: "432aeba", optional: true, note: "中英标点模型（294 MB）：SenseVoice 已自带标点，只有需要更细断句时才装", files: null};
      r11 = {path: "model.onnx", url: "https://huggingface.co/csukuangfj/sherpa-onnx-punct-ct-transformer-zh-en-vocab272727-2024-04-12/resolve/432aeba669265e7aeb06b9359753419683b38597/model.onnx", mirrors: null, size: 294372519, sha256: "e93593a6dbd69a07f8734ef269dbe861a379755f8d1c8354719432116f2c44bd"};
      r10 = ["https://hf-mirror.com/csukuangfj/sherpa-onnx-punct-ct-transformer-zh-en-vocab272727-2024-04-12/resolve/432aeba669265e7aeb06b9359753419683b38597/model.onnx"];
      r11.mirrors = r10;
      r10 = [];
      r10[0] = r11;
      r9.files = r10;
      r5[3] = r9;
      r9 = {name: "3dspeaker-campplus", type: "speaker-embedding", version: "a8055d6", optional: true, note: "3D-Speaker CAM++ 中文声纹（28 MB）：只做「只认机主」的体验开关，不是安全边界", files: null};
      r11 = {path: "model.onnx", url: "https://huggingface.co/csukuangfj/speaker-embedding-models/resolve/a8055d6daef723a6a4ecf4de233708575bf4994f/3dspeaker_speech_campplus_sv_zh-cn_16k-common.onnx", mirrors: null, size: 28281139, sha256: "e6af4d4c444f3dab01d991bb9b7d5af98eb979e329f6c8880a19d5553561ed25"};
      r10 = ["https://hf-mirror.com/csukuangfj/speaker-embedding-models/resolve/a8055d6daef723a6a4ecf4de233708575bf4994f/3dspeaker_speech_campplus_sv_zh-cn_16k-common.onnx"];
      r11.mirrors = r10;
      r10 = [];
      r10[0] = r11;
      r9.files = r10;
      r5[4] = r9;
      r5 = Reflect.apply(r7, r8, [r5]);
      r4.ON_DEVICE_MODELS = r5;
      r3[6] = r5;
      r2 = r2.default;
      r5 = r2.fs;
      r3[44] = r5;
      r2 = {docDir: null, exists: null, size: null, mkdir: null, hash: null, move: null, remove: null, list: null, readText: null, writeText: null, concat: null, download: null};
      r5 = r5.dirs;
      r5 = r5.DocumentDir;
      r2.docDir = r5;
      r5 = make13207(r3);
      r2.exists = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24242(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24243(r5);
      r2.size = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24244(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24245(r5);
      r2.mkdir = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24246(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24247(r5);
      r2.hash = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24248(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24249(r5);
      r2.move = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24250(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24251(r5);
      r2.remove = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24252(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24253(r5);
      r2.list = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24254(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24255(r5);
      r2.readText = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24256(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24257(r5);
      r2.writeText = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r8 = r6.default;
      r7 = make24258(r5);
      r7 = Reflect.apply(r8, r1, [r7]);
      r5[0] = r7;
      r5 = make24259(r5);
      r2.concat = r5;
      r5 = H.scope(r3);
      r5[0] = r1;
      r7 = r6.default;
      r6 = make24260(r5);
      r6 = Reflect.apply(r7, r1, [r6]);
      r5[0] = r6;
      r5 = make24261(r5);
      r2.download = r5;
      r4.defaultStorage = r2;
      r3[45] = r2;
      r2 = {partial: "dsh.voice.ondevice.partial", final: "dsh.voice.ondevice.final", error: "dsh.voice.ondevice.error"};
      r4.VOICE_ONDEVICE_EVENTS = r2;
      r3[46] = r2;
      return r1;
    }, env);
  }

  // F13145 · manifestsOfType
  function make13145(env) {
    return H.capture(function manifestsOfType(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[6];
      const get_filter = value.filter;
      const value2 = make24209(scope);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F13146 · requiredManifests
  function make13146(env) {
    return H.capture(function requiredManifests() {
      const value = env[6];
      const get_filter = value.filter;
      const value2 = make24210(void 0);
      return Reflect.apply(get_filter, value, [value2]);
    }, env);
  }

  // F13147 · totalBytesOf
  function make13147(env) {
    return H.capture(function totalBytesOf(arg1) {
      const get_files = arg1.files;
      const get_reduce = get_files.reduce;
      const value = make24211(void 0);
      return Reflect.apply(get_reduce, get_files, [value, 0]);
    }, env);
  }

  // F13148 · validateManifest
  function make13148(env) {
    return H.capture(function validateManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r15 = void 0;
              r16 = void 0;
              r1 = [];
              r4 = new RegExp("^[a-z0-9][a-z0-9-]{1,47}$", "");
              r3 = r4.test;
              r2 = r0.name;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 59; continue; }
              r3 = r1.push;
              r2 = "name 不合法";
              r2 = Reflect.apply(r3, r1, [r2]);
            case 59:
              handler = -1;
              r4 = new RegExp("^[A-Za-z0-9._-]{1,48}$", "");
              r3 = r4.test;
              r2 = r0.version;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 107; continue; }
              r3 = r1.push;
              r2 = "version 不合法";
              r2 = Reflect.apply(r3, r1, [r2]);
            case 107:
              handler = -1;
              r14 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r2 = r0.files;
              r2 = Reflect.apply(r3, r4, [r2]);
              if (!r2) { block = 748; continue; }
              r2 = r0.files;
              r2 = r2.length;
              r3 = 0;
              if (r2 === r3) { block = 748; continue; }
              r2 = H.globalValue("Set");
              r4 = void 0;
              r22 = r4;
              r2 = Reflect.construct(r2, []);
              r13 = H.isObject(r2) ? r2 : r4;
              r0 = r0.files;
              r12 = r0;
              r2 = H.begin(r12);
              r11 = "文件路径不合法：";
              r10 = " 的 url 不合法";
              r9 = "";
              r8 = " 的 sha256 不合法";
              r7 = " 的 size 不合法";
              r6 = "文件路径重复：";
              r5 = "\\";
              r4 = "..";
              r0 = "/";
            case 240:
              handler = -1;
              r17 = r12;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r15) { block = 723; continue; }
              handler = 716;
              r16 = r17;
              r17 = r17.path;
              if (!(typeof r17 === "string")) { block = 666; continue; }
              r17 = r16;
              r17 = r17.path;
              if (!r17) { block = 666; continue; }
              r17 = r16;
              r18 = r17.path;
              r17 = r18.startsWith;
              r17 = Reflect.apply(r17, r18, [r0]);
              if (r17) { block = 666; continue; }
              r17 = r16;
              r18 = r17.path;
              r17 = r18.includes;
              r17 = Reflect.apply(r17, r18, [r4]);
              if (r17) { block = 666; continue; }
              r17 = r16;
              r18 = r17.path;
              r17 = r18.includes;
              r17 = Reflect.apply(r17, r18, [r5]);
              if (r17) { block = 666; continue; }
              r18 = r13.has;
              r17 = r16;
              r17 = r17.path;
              r17 = Reflect.apply(r18, r13, [r17]);
              if (!r17) { block = 414; continue; }
              r18 = r1.push;
              r17 = r16;
              r19 = r17.path;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r6, [r19]);
              r17 = Reflect.apply(r18, r1, [r17]);
            case 414:
              handler = 716;
              r19 = r13.add;
              r17 = r16;
              r18 = r17.path;
              r18 = Reflect.apply(r19, r13, [r18]);
              r19 = H.globalValue("Number");
              r18 = r19.isSafeInteger;
              r17 = r17.size;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (!r17) { block = 469; continue; }
              r17 = r16;
              r17 = r17.size;
              if (!(r17 <= r3)) { block = 504; continue; }
            case 469:
              handler = 716;
              r18 = r1.push;
              r17 = r16;
              r19 = r17.path;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r19, r7]);
              r17 = Reflect.apply(r18, r1, [r17]);
            case 504:
              handler = 716;
              r19 = new RegExp("^[a-f0-9]{64}$", "");
              r18 = r19.test;
              r17 = r16;
              r17 = r17.sha256;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 575; continue; }
              r18 = r1.push;
              r17 = r16;
              r19 = r17.path;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r19, r8]);
              r17 = Reflect.apply(r18, r1, [r17]);
            case 575:
              handler = 716;
              r17 = r16;
              r17 = r17.url;
              if (!(typeof r17 === "string")) { block = 626; continue; }
              r19 = new RegExp("^https?:\\/\\/", "");
              r18 = r19.test;
              r17 = r16;
              r17 = r17.url;
              r17 = Reflect.apply(r18, r19, [r17]);
              if (r17) { block = 661; continue; }
            case 626:
              handler = 716;
              r18 = r1.push;
              r17 = r16;
              r19 = r17.path;
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r9, [r19, r10]);
              r17 = Reflect.apply(r18, r1, [r17]);
            case 661:
              handler = 716;
              block = 240; continue;
            case 666:
              handler = 716;
              r18 = r1.push;
              r19 = H.globalValue("String");
              r17 = r16;
              r17 = r17.path;
              r19 = Reflect.apply(r19, r15, [r17]);
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r11, [r19]);
              r17 = Reflect.apply(r18, r1, [r17]);
              block = 240; continue;
            case 716:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 723:
              handler = -1;
              r0 = {ok: null, errors: null};
              r2 = r1.length;
              r2 = r2 === r3;
              r0.ok = r2;
              r0.errors = r1;
              return r0;
            case 748:
              handler = -1;
              r2 = r1.push;
              r0 = "files 必须非空";
              r0 = Reflect.apply(r2, r1, [r0]);
              r0 = {ok: false, errors: null};
              r0.errors = r1;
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

  // F13149 · missingFiles
  function make13149(env) {
    return H.capture(function missingFiles(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_files = arg1.files;
      const get_filter = get_files.filter;
      const value = make24212(scope);
      return Reflect.apply(get_filter, get_files, [value]);
    }, env);
  }

  // F13150 · sliceSizeOf
  function make13150(env) {
    return H.capture(function sliceSizeOf(arg1, arg2) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_min = global_Math2.min;
      const value = env[5];
      const value2 = arg2 * value;
      const value3 = arg1 - value2;
      const value4 = Reflect.apply(get_min, global_Math2, [value, value3]);
      return Reflect.apply(get_max, global_Math, [0, value4]);
    }, env);
  }

  // F13151 · sliceCountOf
  function make13151(env) {
    return H.capture(function sliceCountOf(arg1) {
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const global_Math2 = H.globalValue("Math");
      const get_ceil = global_Math2.ceil;
      const value = env[5];
      const value2 = arg1 / value;
      const value3 = Reflect.apply(get_ceil, global_Math2, [value2]);
      return Reflect.apply(get_max, global_Math, [1, value3]);
    }, env);
  }

  // F13152 · joinPath
  function make13152(env) {
    return H.capture(function joinPath() {
      const value = H.rest(arguments, 0);
      const get_map = value.map;
      const value2 = make24213(void 0);
      const value3 = Reflect.apply(get_map, value, [value2]);
      const get_filter = value3.filter;
      const value4 = make24214(void 0);
      const value5 = Reflect.apply(get_filter, value3, [value4]);
      const get_map2 = value5.map;
      const value6 = make24215(void 0);
      const value7 = Reflect.apply(get_map2, value5, [value6]);
      const get_join = value7.join;
      return Reflect.apply(get_join, value7, ["/"]);
    }, env);
  }

  // F13153 · modelsRoot
  function make13153(env) {
    return H.capture(function modelsRoot(arg1) {
      const value = env[12];
      return value(arg1, "models", "sherpa-onnx");
    }, env);
  }

  // F13154 · modelDirOf
  function make13154(env) {
    return H.capture(function modelDirOf(arg1, arg2) {
      const value = env[12];
      const value2 = value(arg1, "models", "sherpa-onnx");
      const get_name = arg2.name;
      const get_version = arg2.version;
      return value(value2, get_name, get_version);
    }, env);
  }

  // F13155 · stagingDirOf
  function make13155(env) {
    return H.capture(function stagingDirOf(arg1, arg2) {
      const value = env[12];
      const value2 = value(arg1, "models", "sherpa-onnx");
      const get_name = arg2.name;
      const get_version = arg2.version;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value3 = Reflect.apply(get_concat, ".staging-", [get_version]);
      return value(value2, get_name, value3);
    }, env);
  }

  // F13156 · parseMarker
  function make13156(env) {
    return H.capture(function parseMarker(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r0 = void 0;
              if (r4) { block = 12; continue; }
              r1 = null;
              return r1;
            case 12:
              handler = 110;
              r1 = arg2;
              r2 = globalThis;
              r3 = H.globalValue("JSON");
              r2 = r3.parse;
              r2 = Reflect.apply(r2, r3, [r4]);
              r0 = r2;
              r3 = r2.name;
              r2 = r1.name;
              if (!(r3 === r2)) { block = 106; continue; }
              r2 = r0;
              r2 = r2.version;
              r1 = r1.version;
              if (!(r2 === r1)) { block = 106; continue; }
              r1 = r0;
              r1 = r1.installedAt;
              if (!(typeof r1 === "number")) { block = 102; continue; }
              r1 = r0;
              r1 = r1.bytes;
              if (!(typeof r1 === "number")) { block = 102; continue; }
              handler = -1;
              return r0;
            case 102:
              handler = -1;
              r0 = null;
              return r0;
            case 106:
              handler = -1;
              r0 = null;
              return r0;
            case 110:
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

  // F13157 · isModelReady
  function make13157(env) {
    return H.capture(function isModelReady(arg1, arg2) {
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

  // F13158 · _isModelReady
  function make13158(env) {
    return H.capture(function _isModelReady() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24216(r4);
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

  // F13159 · installedDirOf
  function make13159(env) {
    return H.capture(function installedDirOf(arg1, arg2) {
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

  // F13160 · _installedDirOf
  function make13160(env) {
    return H.capture(function _installedDirOf() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24217(r4);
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

  // F13161 · resolveModelDir
  function make13161(env) {
    return H.capture(function resolveModelDir(arg1) {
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

  // F13162 · _resolveModelDir
  function make13162(env) {
    return H.capture(function _resolveModelDir() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24218(r4);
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

  // F13163 · installModel
  function make13163(env) {
    return H.capture(function installModel(arg1) {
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

  // F13164 · _installModel
  function make13164(env) {
    return H.capture(function _installModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24219(r4);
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

  // F13165 · ensureModelForType
  function make13165(env) {
    return H.capture(function ensureModelForType(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[25];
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

  // F13166 · _ensureModelForType
  function make13166(env) {
    return H.capture(function _ensureModelForType() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24220(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[25] = r2;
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

  // F13167 · removeModel
  function make13167(env) {
    return H.capture(function removeModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[26];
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

  // F13168 · _removeModel
  function make13168(env) {
    return H.capture(function _removeModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24221(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[26] = r2;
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

  // F13169 · hostsOfFile
  function make13169(env) {
    return H.capture(function hostsOfFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arg1;
      r3 = r4.mirrors;
      if (!(r3)) {
        r3 = [];
      }
      r6 = [];
      r0 = 0;
      r9 = r6;
      r8 = r3;
      r7 = 0;
      r1 = H.append(r9, r8, r7);
      r3 = r4.url;
      H.own(r6, r1, r3, true);
      r5 = r6.filter;
      r2 = void 0;
      r3 = make24222(r2);
      r3 = Reflect.apply(r5, r6, [r3]);
      r5 = r3.length;
      if (!(r5 > r0)) {
        r5 = r4.url;
        r4 = [];
        r4[0] = r5;
        r3 = r4;
      }
      return r3;
    }, env);
  }

  // F13170 · downloadFile
  function make13170(env) {
    return H.capture(function downloadFile(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[29];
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

  // F13171 · _downloadFile
  function make13171(env) {
    return H.capture(function _downloadFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24223(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[29] = r2;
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

  // F13172 · sliceState
  function make13172(env) {
    return H.capture(function sliceState(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[31];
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

  // F13173 · _sliceState
  function make13173(env) {
    return H.capture(function _sliceState() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24224(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[31] = r2;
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

  // F13174 · mergeFromSlices
  function make13174(env) {
    return H.capture(function mergeFromSlices(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[33];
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

  // F13175 · _mergeFromSlices
  function make13175(env) {
    return H.capture(function _mergeFromSlices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24225(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[33] = r2;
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

  // F13176 · slicePathOf
  function make13176(env) {
    return H.capture(function slicePathOf(arg1, arg2, arg3) {
      const value = env[12];
      const get_replace = arg2.replace;
      const value2 = new RegExp("\\/", "g");
      const value3 = Reflect.apply(get_replace, arg2, [value2, "_"]);
      const global_String = H.globalValue("String");
      const value4 = global_String(arg3);
      const get_padStart = value4.padStart;
      const value5 = Reflect.apply(get_padStart, value4, [4, "0"]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value6 = Reflect.apply(get_concat, "slice-", [value5, ".bin"]);
      return value(arg1, ".slices", value3, value6);
    }, env);
  }

  // F13177 · isCompleteFile
  function make13177(env) {
    return H.capture(function isCompleteFile(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[36];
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

  // F13178 · _isCompleteFile
  function make13178(env) {
    return H.capture(function _isCompleteFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24226(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[36] = r2;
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

  // F13179 · safeSize
  function make13179(env) {
    return H.capture(function safeSize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[38];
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

  // F13180 · _safeSize
  function make13180(env) {
    return H.capture(function _safeSize() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24227(r0);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[38] = r2;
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

  // F13181 · newestInstalledVersion
  function make13181(env) {
    return H.capture(function newestInstalledVersion(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[40];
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

  // F13182 · _newestInstalledVersion
  function make13182(env) {
    return H.capture(function _newestInstalledVersion() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24228(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[40] = r2;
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

  // F13183 · pruneVersions
  function make13183(env) {
    return H.capture(function pruneVersions(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[42];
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

  // F13184 · _pruneVersions
  function make13184(env) {
    return H.capture(function _pruneVersions() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24229(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[42] = r2;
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

  // F13185 · isCancelled
  function make13185(env) {
    return H.capture(function isCancelled(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r3 = globalThis;
      r3 = H.globalValue("Error");
      r0 = r2 instanceof r3;
      if (r0) {
        r3 = r2.code;
        r2 = "cancelled";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F13186 · voiceOnDeviceModule
  function make13186(env) {
    return H.capture(function voiceOnDeviceModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      r3 = r2.DSHVoiceOnDevice;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.loadModel;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.startStream;
        r0 = typeof r2 === "function";
      }
      if (r0) {
        r2 = r3.transcribeFile;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F13187 · canUseOnDeviceVoice
  function make13187(env) {
    return H.capture(function canUseOnDeviceVoice() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[3];
      r3 = r3.NativeModules;
      r5 = r3.DSHVoiceOnDevice;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.loadModel;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.startStream;
          r0 = typeof r4 === "function";
        }
        if (r0) {
          r4 = r5.transcribeFile;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F13188 · canStreamOnDeviceVoice
  function make13188(env) {
    return H.capture(function canStreamOnDeviceVoice() {
      var r0, r1, r2, r3, r4, r5;
      r2 = env;
      r2 = r2[3];
      r2 = r2.NativeModules;
      r4 = r2.DSHVoiceOnDevice;
      r2 = null;
      if (r4) {
        r5 = r4.loadModel;
        r0 = typeof r5 === "function";
        if (!(!(typeof r5 === "function"))) {
          r5 = r4.startStream;
          r0 = typeof r5 === "function";
        }
        if (r0) {
          r5 = r4.transcribeFile;
          r0 = typeof r5 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r4;
        }
        r2 = r3;
      }
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r3 = r2.feedPcm;
        r0 = typeof r3 === "function";
      }
      if (r0) {
        r3 = r2.stopStream;
        r0 = typeof r3 === "function";
      }
      if (r0) {
        r2 = r2.cancelStream;
        r0 = typeof r2 === "function";
      }
      return r0;
    }, env);
  }

  // F13189 · startOnDeviceStream
  function make13189(env) {
    return H.capture(function startOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[48];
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

  // F13190 · _startOnDeviceStream
  function make13190(env) {
    return H.capture(function _startOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24230(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[48] = r2;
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

  // F13191 · feedOnDevicePcm
  function make13191(env) {
    return H.capture(function feedOnDevicePcm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[49];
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

  // F13192 · _feedOnDevicePcm
  function make13192(env) {
    return H.capture(function _feedOnDevicePcm() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24231(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[49] = r2;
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

  // F13193 · stopOnDeviceStream
  function make13193(env) {
    return H.capture(function stopOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[50];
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

  // F13194 · _stopOnDeviceStream
  function make13194(env) {
    return H.capture(function _stopOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24232(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[50] = r2;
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

  // F13195 · cancelOnDeviceStream
  function make13195(env) {
    return H.capture(function cancelOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[51];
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

  // F13196 · _cancelOnDeviceStream
  function make13196(env) {
    return H.capture(function _cancelOnDeviceStream() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24233(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[51] = r2;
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

  // F13197 · subscribeOnDeviceVoiceEvents
  function make13197(env) {
    return H.capture(function subscribeOnDeviceVoiceEvents(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = [];
      scope[1] = value;
      const get_push = value.push;
      const value2 = env[3];
      const get_DeviceEventEmitter = value2.DeviceEventEmitter;
      const get_addListener = get_DeviceEventEmitter.addListener;
      const value3 = env[46];
      const get_partial = value3.partial;
      const fn_partial = make24234(scope);
      const value4 = Reflect.apply(get_addListener, get_DeviceEventEmitter, [get_partial, fn_partial]);
      Reflect.apply(get_push, value, [value4]);
      const get_push2 = value.push;
      const get_DeviceEventEmitter2 = value2.DeviceEventEmitter;
      const get_addListener2 = get_DeviceEventEmitter2.addListener;
      const get_final = value3.final;
      const fn_final = make24235(scope);
      const value5 = Reflect.apply(get_addListener2, get_DeviceEventEmitter2, [get_final, fn_final]);
      Reflect.apply(get_push2, value, [value5]);
      const get_push3 = value.push;
      const get_DeviceEventEmitter3 = value2.DeviceEventEmitter;
      const get_addListener3 = get_DeviceEventEmitter3.addListener;
      const get_error = value3.error;
      const fn_error = make24236(scope);
      const value6 = Reflect.apply(get_addListener3, get_DeviceEventEmitter3, [get_error, fn_error]);
      Reflect.apply(get_push3, value, [value6]);
      return make24237(scope);
    }, env);
  }

  // F13198 · loadOnDeviceModel
  function make13198(env) {
    return H.capture(function loadOnDeviceModel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[52];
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

  // F13199 · _loadOnDeviceModel
  function make13199(env) {
    return H.capture(function _loadOnDeviceModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24238(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[52] = r2;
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

  // F13200 · unloadOnDeviceModel
  function make13200(env) {
    return H.capture(function unloadOnDeviceModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[53];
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

  // F13201 · _unloadOnDeviceModel
  function make13201(env) {
    return H.capture(function _unloadOnDeviceModel() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24239(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[53] = r2;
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

  // F13202 · transcribeOnDeviceFile
  function make13202(env) {
    return H.capture(function transcribeOnDeviceFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[54];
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

  // F13203 · _transcribeOnDeviceFile
  function make13203(env) {
    return H.capture(function _transcribeOnDeviceFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24240(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[54] = r2;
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

  // F13204 · detectOnDeviceLanguage
  function make13204(env) {
    return H.capture(function detectOnDeviceLanguage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[55];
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

  // F13205 · _detectOnDeviceLanguage
  function make13205(env) {
    return H.capture(function _detectOnDeviceLanguage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24241(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[55] = r2;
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

  // F13206 · OnDeviceModelError
  function make13206(env) {
    return H.capture(function OnDeviceModelError(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[56];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg2], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.name = "OnDeviceModelError";
      value4.code = arg1;
      return value4;
    }, env);
  }

  // F13207 · exists
  function make13207(env) {
    return H.capture(function exists(arg1) {
      const value = env[44];
      const get_exists = value.exists;
      return Reflect.apply(get_exists, value, [arg1]);
    }, env);
  }

  // F24209
  function make24209(env) {
    return H.capture(function fn24209(arg1) {
      const get_type = arg1.type;
      const value = env[0];
      return get_type === value;
    }, env);
  }

  // F24210
  function make24210(env) {
    return H.capture(function fn24210(arg1) {
      const get_optional = arg1.optional;
      return !get_optional;
    }, env);
  }

  // F24211
  function make24211(env) {
    return H.capture(function fn24211(arg1, arg2) {
      const get_size = arg2.size;
      return arg1 + get_size;
    }, env);
  }

  // F24212
  function make24212(env) {
    return H.capture(function fn24212(arg1) {
      const value = env[0];
      const get_path = arg1.path;
      const value2 = value[get_path];
      const get_size = arg1.size;
      return value2 !== get_size;
    }, env);
  }

  // F24213
  function make24213(env) {
    return H.capture(function fn24213(arg1) {
      const global_String = H.globalValue("String");
      return global_String(arg1);
    }, env);
  }

  // F24214
  function make24214(env) {
    return H.capture(function fn24214(arg1) {
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  // F24215
  function make24215(env) {
    return H.capture(function fn24215(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r0 = 0;
      r1 = arg2;
      if (!(r1 === r0)) {
        r3 = r5.replace;
        r2 = "";
        r1 = new RegExp("^\\/+|\\/+$", "g");
        r1 = Reflect.apply(r3, r5, [r1, r2]);
      } else {
        r4 = r5.replace;
        r3 = "";
        r2 = new RegExp("\\/+$", "");
        r1 = Reflect.apply(r4, r5, [r2, r3]);
      }
      return r1;
    }, env);
  }

  // F24216
  function make24216(env) {
    return H.capture(function fn24216(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[9] = 0;
      scope[10] = 0;
      scope[7] = 0;
      return H.generator(make32613(scope));
    }, env);
  }

  // F24217
  function make24217(env) {
    return H.capture(function fn24217(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32614(scope));
    }, env);
  }

  // F24218
  function make24218(env) {
    return H.capture(function fn24218(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make32615(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24219
  function make24219(env) {
    return H.capture(function fn24219(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[12] = 0;
      scope[13] = 0;
      scope[10] = 0;
      const value2 = H.generator(make32616(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24220
  function make24220(env) {
    return H.capture(function fn24220(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32617(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24221
  function make24221(env) {
    return H.capture(function fn24221(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32618(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24222
  function make24222(env) {
    return H.capture(function fn24222(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = typeof r1 === "string";
      if (!(!(typeof r1 === "string"))) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F24223
  function make24223(env) {
    return H.capture(function fn24223(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      scope[18] = 0;
      scope[19] = 0;
      scope[16] = 0;
      return H.generator(make32619(scope));
    }, env);
  }

  // F24224
  function make24224(env) {
    return H.capture(function fn24224(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make32620(scope));
    }, env);
  }

  // F24225
  function make24225(env) {
    return H.capture(function fn24225(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make32621(scope));
    }, env);
  }

  // F24226
  function make24226(env) {
    return H.capture(function fn24226(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32622(scope));
    }, env);
  }

  // F24227
  function make24227(env) {
    return H.capture(function fn24227(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      scope[4] = 0;
      return H.generator(make32623(scope));
    }, env);
  }

  // F24228
  function make24228(env) {
    return H.capture(function fn24228(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[10] = 0;
      scope[11] = 0;
      scope[8] = 0;
      return H.generator(make32624(scope));
    }, env);
  }

  // F24229
  function make24229(env) {
    return H.capture(function fn24229(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[12] = 0;
      scope[13] = 0;
      scope[10] = 0;
      return H.generator(make32625(scope));
    }, env);
  }

  // F24230
  function make24230(env) {
    return H.capture(function fn24230() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32626(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24231
  function make24231(env) {
    return H.capture(function fn24231(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32627(scope));
    }, env);
  }

  // F24232
  function make24232(env) {
    return H.capture(function fn24232() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make32628(scope));
    }, env);
  }

  // F24233
  function make24233(env) {
    return H.capture(function fn24233() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make32629(scope));
    }, env);
  }

  // F24234 · partial
  function make24234(env) {
    return H.capture(function partial(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r2 = r1.text;
        if (!(!(typeof r2 === "string"))) {
          r2 = env;
          r3 = r2[0];
          r2 = r3.onPartial;
          if (r2) {
            r2 = r3.onPartial;
            r1 = r1.text;
            r1 = Reflect.apply(r2, r3, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24235 · final
  function make24235(env) {
    return H.capture(function final(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      if (r1) {
        r2 = r1.text;
        if (!(!(typeof r2 === "string"))) {
          r2 = env;
          r3 = r2[0];
          r2 = r3.onFinal;
          if (r2) {
            r2 = r3.onFinal;
            r1 = r1.text;
            r1 = Reflect.apply(r2, r3, [r1]);
          }
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24236 · error
  function make24236(env) {
    return H.capture(function error(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[0];
      r1 = r3.onError;
      if (r1) {
        r6 = arg1;
        r2 = r3.onError;
        r1 = globalThis;
        r4 = H.globalValue("String");
        r1 = r6;
        if (r1) {
          r5 = r6.message;
          if (!(r5)) {
            r5 = r6.code;
          }
          r1 = r5;
        }
        if (!(r1)) {
          r1 = "ondevice-error";
        }
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24237
  function make24237(env) {
    return H.capture(function fn24237() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = env;
              r4 = r1[1];
              r1 = r4;
              r2 = H.begin(r1);
            case 17:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 60; continue; }
              handler = 53;
              r3 = r4;
              handler = 49;
              r5 = r3;
              r4 = r5.remove;
              r4 = Reflect.apply(r4, r5, []);
              block = 51; continue;
            case 49:
              handler = 53;
              r4 = caught;
            case 51:
              handler = 53;
              block = 17; continue;
            case 53:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 60:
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

  // F24238
  function make24238(env) {
    return H.capture(function fn24238(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32630(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24239
  function make24239(env) {
    return H.capture(function fn24239() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32631(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24240
  function make24240(env) {
    return H.capture(function fn24240(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make32632(scope));
    }, env);
  }

  // F24241
  function make24241(env) {
    return H.capture(function fn24241() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[3] = 0;
      scope[4] = 0;
      const value2 = H.generator(make32633(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24242
  function make24242(env) {
    return H.capture(function fn24242(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32634(scope));
    }, env);
  }

  // F24243 · size
  function make24243(env) {
    return H.capture(function size(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24244
  function make24244(env) {
    return H.capture(function fn24244(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32635(scope));
    }, env);
  }

  // F24245 · mkdir
  function make24245(env) {
    return H.capture(function mkdir(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24246
  function make24246(env) {
    return H.capture(function fn24246(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32636(scope));
    }, env);
  }

  // F24247 · hash
  function make24247(env) {
    return H.capture(function hash(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24248
  function make24248(env) {
    return H.capture(function fn24248(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32637(scope));
    }, env);
  }

  // F24249 · move
  function make24249(env) {
    return H.capture(function move(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24250
  function make24250(env) {
    return H.capture(function fn24250(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32638(scope));
    }, env);
  }

  // F24251 · remove
  function make24251(env) {
    return H.capture(function remove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24252
  function make24252(env) {
    return H.capture(function fn24252(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32639(scope));
    }, env);
  }

  // F24253 · list
  function make24253(env) {
    return H.capture(function list(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24254
  function make24254(env) {
    return H.capture(function fn24254(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32640(scope));
    }, env);
  }

  // F24255 · readText
  function make24255(env) {
    return H.capture(function readText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24256
  function make24256(env) {
    return H.capture(function fn24256(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make32641(scope));
    }, env);
  }

  // F24257 · writeText
  function make24257(env) {
    return H.capture(function writeText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24258
  function make24258(env) {
    return H.capture(function fn24258(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make32642(scope));
    }, env);
  }

  // F24259 · concat
  function make24259(env) {
    return H.capture(function concat(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F24260
  function make24260(env) {
    return H.capture(function fn24260(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[3] = 0;
      return H.generator(make32643(scope));
    }, env);
  }

  // F24261 · download
  function make24261(env) {
    return H.capture(function download(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F32613 · ?anon_0_
  function make32613(env) {
    return H.capture(function fn32613(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 845; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 4;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = ".installed.json";
              r8 = 5;
              if (r14 === r7) { block = 811; continue; }
            case 61:
              handler = 763;
              r2 = r4;
              r1[10] = r4;
              r14 = r1[9];
              if (r12 === r14) { block = 624; continue; }
              if (r5 === r14) { block = 494; continue; }
              if (r4 === r14) { block = 257; continue; }
              if (r7 === r14) { block = 237; continue; }
              if (r13 === r14) { block = 207; continue; }
              if (r3 === r5) { block = 198; continue; }
              if (r3 === r4) { block = 168; continue; }
              r14 = r1[5];
              r14 = r14[4];
              r14 = r14.size;
              if (!(r0 === r14)) { block = 138; continue; }
              r1[7] = r12;
              block = 351; continue;
            case 138:
              handler = 763;
              r1[7] = r12;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 168:
              handler = 763;
              r1[7] = r12;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 198:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 207:
              handler = 763;
              r1[7] = r12;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 237:
              handler = 763;
              r14 = r1[8];
              r6 = r14;
              r1[7] = r12;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 257:
              handler = 763;
              if (r3 === r5) { block = 485; continue; }
              if (r3 === r4) { block = 466; continue; }
              r16 = r1[4];
              r14 = r1[5];
              r15 = r14[0];
              r15 = Reflect.apply(r16, r10, [r0, r15]);
              r14[3] = r15;
              r14 = r14[3];
              if (r14) { block = 319; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 319:
              handler = 763;
              r14 = r1[5];
              r14 = r14[0];
              r14 = r14.files;
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 351:
              handler = 763;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[2] = r14;
              if (r14 === r10) { block = 451; continue; }
              r14 = r1[5];
              r14[4] = r15;
              r17 = r1[6];
              r1[7] = r4;
              r16 = r14[1];
              r15 = r16.size;
              r18 = r17[12];
              r17 = r14[2];
              r14 = r14[4];
              r14 = r14.path;
              r14 = Reflect.apply(r18, r10, [r17, r14]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 451:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: true, done: true};
              return r14;
            case 466:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 485:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 494:
              handler = 763;
              if (r3 === r5) { block = 615; continue; }
              if (r3 === r4) { block = 596; continue; }
              if (r0) { block = 524; continue; }
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: false, done: true};
              return r14;
            case 524:
              handler = 763;
              r14 = r1[5];
              r17 = r1[6];
              r15 = r17[16];
              r1[4] = r15;
              r16 = r14[1];
              r15 = r16.readText;
              r17 = r17[12];
              r14 = r14[2];
              r14 = Reflect.apply(r17, r10, [r14, r9]);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 596:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 615:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 624:
              handler = 763;
              if (r3 === r5) { block = 754; continue; }
              if (r3 === r4) { block = 735; continue; }
              r1[6] = r11;
              r14 = H.scope(null);
              r1[5] = r14;
              r18 = r1[0];
              r14[0] = r18;
              r16 = r1[1];
              r14[1] = r16;
              r14[2] = r10;
              r14[3] = r10;
              r14[4] = r10;
              r17 = r11[14];
              r15 = r16.docDir;
              r15 = Reflect.apply(r17, r10, [r15, r18]);
              r14[2] = r15;
              r14 = r16.exists;
              r15 = Reflect.apply(r14, r16, [r15]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 735:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 754:
              handler = 763;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 763:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[8] = r14;
              r14 = r1[7];
              if (r12 === r14) { block = 802; continue; }
              if (r5 === r14) { block = 793; continue; }
              r1[9] = r13;
              block = 61; continue;
            case 793:
              handler = -1;
              r1[9] = r7;
              block = 61; continue;
            case 802:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 811:
              handler = -1;
              if (r3 === r5) { block = 843; continue; }
              if (r3 === r4) { block = 831; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 831:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 843:
              handler = -1;
              throw r0;
            case 845:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32614 · ?anon_0_
  function make32614(env) {
    return H.capture(function fn32614(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 312; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 275; continue; }
              handler = 264;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 153; continue; }
              r5 = 1;
              if (r3 === r5) { block = 144; continue; }
              if (r3 === r4) { block = 125; continue; }
              r7 = null;
              if (!r0) { block = 106; continue; }
              r5 = r1[2];
              r8 = r1[3];
              r10 = r8[14];
              r8 = r5[1];
              r9 = r8.docDir;
              r8 = r5[0];
              r5 = void 0;
              r7 = Reflect.apply(r10, r5, [r9, r8]);
            case 106:
              handler = 264;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 125:
              handler = 264;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 144:
              handler = 264;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 153:
              handler = 264;
              r5 = 1;
              if (r3 === r5) { block = 255; continue; }
              if (r3 === r4) { block = 236; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r10 = r1[0];
              r8[0] = r10;
              r9 = r1[1];
              r8[1] = r9;
              r8 = r7[17];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r10, r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 236:
              handler = 264;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 255:
              handler = 264;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 264:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 275:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 310; continue; }
              if (r3 === r4) { block = 298; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 298:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 310:
              handler = -1;
              throw r0;
            case 312:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32615 · ?anon_0_
  function make32615(env) {
    return H.capture(function fn32615(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 558; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r10 = 0;
              r9 = void 0;
              r5 = 1;
              r8 = env.p;
              if (r11 === r7) { block = 524; continue; }
            case 49:
              handler = 489;
              r2 = r4;
              r1[9] = r4;
              r11 = r1[8];
              if (r10 === r11) { block = 380; continue; }
              if (r5 === r11) { block = 203; continue; }
              if (r4 === r11) { block = 183; continue; }
              if (r3 === r5) { block = 174; continue; }
              if (r3 === r4) { block = 144; continue; }
              r11 = r1[4];
              r11[3] = r0;
              r12 = r11[3];
              if (r12) { block = 110; continue; }
              r1[7] = r10;
              block = 256; continue;
            case 110:
              handler = 489;
              r12 = r11[3];
              r1[7] = r10;
              r11 = r1[2];
              H.close(r11, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r12;
              return r11;
            case 144:
              handler = 489;
              r1[7] = r10;
              r11 = r1[2];
              H.close(r11, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 174:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 183:
              handler = 489;
              r11 = r1[6];
              r6 = r11;
              r1[7] = r10;
              r12 = r1[2];
              H.close(r12, true);
              throw r11;
            case 203:
              handler = 489;
              if (r3 === r5) { block = 371; continue; }
              if (r3 === r4) { block = 352; continue; }
              r11 = r1[4];
              r12 = r1[5];
              r12 = r12[7];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r9, [r11]);
              r1[3] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[3] = r12;
              r1[2] = r11;
            case 256:
              handler = 489;
              r12 = r1[3];
              r11 = r1[2];
              step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
              r1[2] = r11;
              if (r11 === r9) { block = 337; continue; }
              r11 = r1[4];
              r12 = r1[5];
              r1[7] = r5;
              r11[2] = r13;
              r13 = r12[19];
              r12 = r11[2];
              r11 = r11[1];
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 337:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              return r11;
            case 352:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 371:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 380:
              handler = 489;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r1[5] = r8;
              r11 = H.scope(null);
              r1[4] = r11;
              r11[1] = r9;
              r12 = r1[0];
              r11[0] = r12;
              r12 = r1[1];
              if (!(r12 === r9)) { block = 426; continue; }
              r12 = r8[45];
            case 426:
              handler = 489;
              r11[1] = r12;
              r11[2] = r9;
              r11[3] = r9;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r11 = {value: void 0, done: false};
              return r11;
            case 461:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 480:
              handler = 489;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 489:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[6] = r11;
              r11 = r1[7];
              if (r10 === r11) { block = 515; continue; }
              r1[8] = r4;
              block = 49; continue;
            case 515:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 524:
              handler = -1;
              if (r3 === r5) { block = 556; continue; }
              if (r3 === r4) { block = 544; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 544:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 556:
              handler = -1;
              throw r0;
            case 558:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F32616 · ?anon_0_
  function make32616(env) {
    return H.capture(function fn32616(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53, r54, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2609; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r35 = r2;
              r7 = 3;
              r34 = 4;
              r33 = 5;
              r32 = 8;
              r5 = 1;
              r31 = 0;
              r30 = "download-failed";
              r29 = void 0;
              r28 = globalThis;
              r27 = env.p;
              r26 = "；";
              r25 = "manifest-invalid";
              r24 = ".installed.json";
              r23 = 6;
              r22 = 7;
              r21 = "iterator.next() did not return an object";
              r20 = Symbol;
              r19 = "iterator is not an object";
              r18 = 12;
              r17 = 13;
              r16 = "concat-unavailable";
              r15 = "checksum-mismatch";
              r14 = 9;
              r13 = "iterator.return() did not return an object";
              r12 = "return";
              r11 = "iterator.throw() did not return an object";
              r10 = "throw";
              r9 = 10;
              r8 = 11;
              if (r35 === r7) { block = 2575; continue; }
            case 152:
              handler = 2514;
              r2 = r4;
              r1[13] = r4;
              r35 = r1[12];
              switch (r35) {
                case 0: block = 2112; break;
                case 1: block = 1867; break;
                case 2: block = 1669; break;
                case 3: block = 1221; break;
                case 4: block = 971; break;
                case 5: block = 951; break;
                case 6: block = 846; break;
                case 7: block = 666; break;
                case 8: block = 551; break;
                case 9: block = 456; break;
                case 10: block = 358; break;
                case 11: block = 220; break;
                case 12: block = 181; break;
                default: block = 2278;
              }
              continue;
            case 181:
              handler = 2514;
              if (r3 === r5) { block = 211; continue; }
              if (!(r3 === r4)) { block = 1091; continue; }
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 211:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 220:
              handler = 2514;
              if (r3 === r5) { block = 349; continue; }
              if (r3 === r4) { block = 326; continue; }
              r35 = r1[8];
              r36 = {name: null, version: null, dir: null, receivedBytes: null, reusedBytes: null, fallback: false};
              r37 = r35[0];
              r37 = r37.name;
              r36.name = r37;
              r37 = r35[0];
              r37 = r37.version;
              r36.version = r37;
              r37 = r35[5];
              r36.dir = r37;
              r38 = r35[4];
              r37 = r35[9];
              r37 = r38 - r37;
              r36.receivedBytes = r37;
              r35 = r35[9];
              r36.reusedBytes = r35;
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 326:
              handler = 2514;
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 349:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 358:
              handler = 2514;
              if (r3 === r5) { block = 447; continue; }
              if (r3 === r4) { block = 424; continue; }
              r35 = r1[8];
              r36 = r1[9];
              r38 = r36[41];
              r37 = r35[2];
              r36 = r35[0];
              r35 = r35[5];
              r36 = Reflect.apply(r38, r29, [r37, r36, r35]);
              r1[12] = r8;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 424:
              handler = 2514;
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 447:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 456:
              handler = 2514;
              if (r3 === r5) { block = 542; continue; }
              if (r3 === r4) { block = 519; continue; }
              r35 = r1[8];
              r38 = r35[2];
              r37 = r38.move;
              r36 = r35[6];
              r35 = r35[5];
              r36 = Reflect.apply(r37, r38, [r36, r35]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 519:
              handler = 2514;
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 542:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 551:
              handler = 2514;
              r46 = r1[7];
              r37 = r1[11];
              r6 = r37;
              r1[10] = r4;
              r45 = r10;
              r36 = H.method(r46, r45);
              if (r36 === r29) { block = 626; continue; }
              r35 = r1[7];
              r35 = Reflect.apply(r36, r35, [r37]);
              r46 = r35;
              r45 = r11;
              r36 = H.verify(r46, r45);
              r36 = r35.done;
              if (r36) { block = 617; continue; }
              r1[12] = r22;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r35;
            case 617:
              handler = 2514;
              r1[5] = r35;
              block = 1454; continue;
            case 626:
              handler = 2514;
              r46 = r1[7];
              r45 = r12;
              r36 = H.method(r46, r45);
              if (r36 === r29) { block = 656; continue; }
              r35 = r1[7];
              r46 = Reflect.apply(r36, r35, []);
              r45 = r13;
              r35 = H.verify(r46, r45);
            case 656:
              handler = 2514;
              r46 = "yield* delegate must have a .throw() method";
              r35 = H.invalid(r46);
            case 666:
              handler = 2514;
              r1[10] = r7;
              if (r3 === r5) { block = 837; continue; }
              r1[4] = r0;
              if (r3 === r4) { block = 697; continue; }
              r1[10] = r4;
              r37 = r0;
              block = 1406; continue;
            case 697:
              handler = 2514;
              r1[4] = r0;
              r1[10] = r4;
              r46 = r1[7];
              r45 = r12;
              r38 = H.method(r46, r45);
              if (r38 === r29) { block = 803; continue; }
              r36 = r1[7];
              r35 = r1[4];
              r35 = Reflect.apply(r38, r36, [r35]);
              r46 = r35;
              r45 = r13;
              r36 = H.verify(r46, r45);
              r36 = r35.done;
              if (r36) { block = 764; continue; }
              r1[12] = r22;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r35;
            case 764:
              handler = 2514;
              r36 = r35.value;
              r1[10] = r5;
              r35 = r1[2];
              H.close(r35, false);
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 803:
              handler = 2514;
              r1[10] = r5;
              r35 = r1[2];
              H.close(r35, false);
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 837:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 846:
              handler = 2514;
              if (r3 === r5) { block = 942; continue; }
              if (r3 === r4) { block = 919; continue; }
              r35 = r1[8];
              r38 = r35[2];
              r36 = r38.remove;
              r35 = r35[5];
              r38 = Reflect.apply(r36, r38, [r35]);
              r36 = r38.catch;
              r35 = make36955(r29);
              r36 = Reflect.apply(r36, r38, [r35]);
              r1[12] = r14;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 919:
              handler = 2514;
              r1[10] = r31;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 942:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 951:
              handler = 2514;
              r35 = r1[11];
              r6 = r35;
              r1[10] = r5;
              r36 = r1[2];
              H.close(r36, true);
              throw r35;
            case 971:
              handler = 2514;
              r35 = r1[8];
              r36 = r1[9];
              r38 = r1[11];
              r6 = r38;
              r1[10] = r31;
              r35[17] = r38;
              r36 = r36[43];
              r35 = r35[17];
              r36 = Reflect.apply(r36, r29, [r35]);
              r35 = r1[8];
              if (r36) { block = 1215; continue; }
              r36 = r1[9];
              r38 = r35[17];
              r36 = r36[4];
              r38 = r38 instanceof r36;
              if (!r38) { block = 1076; continue; }
              r36 = r1[8];
              r36 = r36[17];
              r36 = r36.code;
              r36 = r36 === r15;
              if (r36) { block = 1073; continue; }
              r39 = r1[8];
              r39 = r39[17];
              r39 = r39.code;
              r36 = r39 === r16;
            case 1073:
              handler = 2514;
              r38 = r36;
            case 1076:
              handler = 2514;
              r36 = r1[8];
              r36[15] = r38;
              r38 = r36[15];
              if (r38) { block = 1154; continue; }
            case 1091:
              handler = 2514;
              r38 = r1[8];
              r39 = r1[9];
              r41 = r39[39];
              r40 = r38[2];
              r39 = r38[0];
              r38 = r38[0];
              r38 = r38.version;
              r39 = Reflect.apply(r41, r29, [r40, r39, r38]);
              r1[12] = r17;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r38 = {value: null, done: false};
              r38.value = r39;
              return r38;
            case 1154:
              handler = 2514;
              r39 = r36[2];
              r38 = r39.remove;
              r36 = r36[6];
              r39 = Reflect.apply(r38, r39, [r36]);
              r38 = r39.catch;
              r36 = make36956(r29);
              r38 = Reflect.apply(r38, r39, [r36]);
              r1[12] = r18;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r36 = {value: null, done: false};
              r36.value = r38;
              return r36;
            case 1215:
              handler = 2514;
              r35 = r35[17];
              throw r35;
            case 1221:
              handler = 2514;
              if (r3 === r5) { block = 1660; continue; }
              if (r3 === r4) { block = 1641; continue; }
              r35 = r1[8];
              r35[7] = r31;
              r35[8] = r31;
              r35[9] = r31;
              r36 = {index: 0};
              r35[10] = r36;
              r36 = make36953(r35);
              r35[11] = r36;
              r1[10] = r5;
              r36 = make36954(r35);
              r35[12] = r36;
              r35 = r35[0];
              r35 = r35.files;
              r1[3] = r35;
              r36 = r35;
              r35 = H.begin(r36);
              r1[3] = r36;
              r1[2] = r35;
            case 1315:
              handler = 2514;
              r36 = r1[3];
              r35 = r1[2];
              step = H.next(r35); if (step) { r36 = step.value; } else { r35 = r36 = void 0; };
              r1[2] = r35;
              if (r35 === r29) { block = 1497; continue; }
              r35 = r1[8];
              r1[10] = r4;
              r35[14] = r36;
              r36 = r35[12];
              r35 = r35[14];
              r36 = Reflect.apply(r36, r29, [r35]);
              r35 = r20.iterator;
              r35 = r36[r35];
              r35 = Reflect.apply(r35, r36, []);
              r1[7] = r35;
              r46 = r35;
              r45 = r19;
              r36 = H.verify(r46, r45);
              r35 = r35.next;
              r1[6] = r35;
              r1[4] = r29;
              r37 = void 0;
            case 1406:
              handler = 2514;
              r36 = r1[6];
              r35 = r1[7];
              r35 = Reflect.apply(r36, r35, [r37]);
              r46 = r35;
              r45 = r21;
              r36 = H.verify(r46, r45);
              r1[5] = r35;
              r36 = r35.done;
              if (r36) { block = 1454; continue; }
              r1[12] = r22;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              return r35;
            case 1454:
              handler = 2514;
              r35 = r1[8];
              r36 = r1[5];
              r36 = r36.value;
              r35[13] = r36;
              r35 = r35[13];
              if (r35 === r31) { block = 1488; continue; }
              r1[10] = r5;
              block = 1315; continue;
            case 1488:
              handler = 2514;
              r1[10] = r5;
              block = 1315; continue;
            case 1497:
              handler = 2514;
              r41 = r1[8];
              r35 = r1[9];
              r38 = r41[2];
              r37 = r38.writeText;
              r36 = r35[12];
              r35 = r41[6];
              r36 = Reflect.apply(r36, r29, [r35, r24]);
              r40 = H.globalValue("JSON");
              r39 = r40.stringify;
              r35 = {name: null, version: null, installedAt: null, bytes: null};
              r42 = r41[0];
              r42 = r42.name;
              r35.name = r42;
              r42 = r41[0];
              r42 = r42.version;
              r35.version = r42;
              r43 = H.globalValue("Date");
              r42 = r43.now;
              r42 = Reflect.apply(r42, r43, []);
              r35.installedAt = r42;
              r41 = r41[4];
              r35.bytes = r41;
              r35 = Reflect.apply(r39, r40, [r35]);
              r36 = Reflect.apply(r37, r38, [r36, r35]);
              r1[12] = r23;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 1641:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1660:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1669:
              handler = 2514;
              if (r3 === r5) { block = 1858; continue; }
              if (r3 === r4) { block = 1839; continue; }
              r35 = r1[8];
              if (r0) { block = 1768; continue; }
              r36 = r1[9];
              r38 = r36[15];
              r36 = r35[2];
              r37 = r36.docDir;
              r36 = r35[0];
              r36 = Reflect.apply(r38, r29, [r37, r36]);
              r35[6] = r36;
              r38 = r35[2];
              r37 = r38.mkdir;
              r36 = r35[6];
              r37 = Reflect.apply(r37, r38, [r36]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r36 = {value: null, done: false};
              r36.value = r37;
              return r36;
            case 1768:
              handler = 2514;
              r36 = {name: null, version: null, dir: null, receivedBytes: 0, reusedBytes: null, fallback: false};
              r37 = r35[0];
              r37 = r37.name;
              r36.name = r37;
              r37 = r35[0];
              r37 = r37.version;
              r36.version = r37;
              r37 = r35[5];
              r36.dir = r37;
              r35 = r35[4];
              r36.reusedBytes = r35;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 1839:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 1858:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1867:
              handler = 2514;
              if (r3 === r5) { block = 2103; continue; }
              if (r3 === r4) { block = 2084; continue; }
              r35 = r1[8];
              r35 = r35[1];
              r37 = r35.storage;
              if (r37) { block = 1906; continue; }
              r35 = r1[9];
              r37 = r35[45];
            case 1906:
              handler = 2514;
              r35 = r1[8];
              r36 = r1[9];
              r35[2] = r37;
              r37 = r36[9];
              r36 = r35[0];
              r36 = Reflect.apply(r37, r29, [r36]);
              r35[3] = r36;
              r35 = r35[3];
              r37 = r35.ok;
              r35 = r1[8];
              r36 = r1[9];
              if (r37) { block = 1994; continue; }
              r38 = r36[4];
              r37 = r35[3];
              r39 = r37.errors;
              r37 = r39.join;
              r45 = Reflect.apply(r37, r39, [r26]);
              r39 = void 0;
              r47 = void 0;
              r46 = r25;
              r37 = Reflect.construct(r38, [r46, r45]);
              throw r37;
            case 1994:
              handler = 2514;
              r38 = r36[8];
              r37 = r35[0];
              r37 = Reflect.apply(r38, r29, [r37]);
              r35[4] = r37;
              r39 = r36[14];
              r37 = r35[2];
              r38 = r37.docDir;
              r37 = r35[0];
              r37 = Reflect.apply(r39, r29, [r38, r37]);
              r35[5] = r37;
              r37 = r36[17];
              r36 = r35[0];
              r35 = r35[2];
              r36 = Reflect.apply(r37, r29, [r36, r35]);
              r1[12] = r4;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2084:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2103:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2112:
              handler = 2514;
              if (r3 === r5) { block = 2269; continue; }
              if (r3 === r4) { block = 2250; continue; }
              r1[9] = r27;
              r35 = H.scope(r27);
              r1[8] = r35;
              r35[1] = r29;
              r36 = r1[0];
              r35[0] = r36;
              r36 = r1[1];
              if (!(r36 === r29)) { block = 2163; continue; }
              r36 = {};
            case 2163:
              handler = 2514;
              r35[1] = r36;
              r35[2] = r29;
              r35[3] = r29;
              r35[4] = r29;
              r35[5] = r29;
              r35[6] = r29;
              r35[7] = r29;
              r35[8] = r29;
              r35[9] = r29;
              r35[10] = r29;
              r35[11] = r29;
              r35[12] = r29;
              r35[13] = r29;
              r35[14] = r29;
              r35[15] = r29;
              r35[16] = r29;
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r35 = {value: void 0, done: false};
              return r35;
            case 2250:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2269:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2278:
              handler = 2514;
              if (r3 === r5) { block = 2505; continue; }
              if (r3 === r4) { block = 2486; continue; }
              r35 = r1[8];
              r35[16] = r0;
              r36 = r35[16];
              if (r36) { block = 2409; continue; }
              r36 = r1[9];
              r37 = r35[17];
              r36 = r36[4];
              r36 = r37 instanceof r36;
              r37 = r1[8];
              if (r36) { block = 2403; continue; }
              r36 = r1[9];
              r38 = r36[4];
              r39 = r37[17];
              r36 = H.globalValue("Error");
              r36 = r39 instanceof r36;
              r39 = r1[8];
              if (r36) { block = 2376; continue; }
              r40 = H.globalValue("String");
              r36 = r39[17];
              r36 = Reflect.apply(r40, r29, [r36]);
              block = 2385; continue;
            case 2376:
              handler = 2514;
              r39 = r39[17];
              r36 = r39.message;
            case 2385:
              handler = 2514;
              r39 = void 0;
              r47 = void 0;
              r46 = r30;
              r45 = r36;
              r36 = Reflect.construct(r38, [r46, r45]);
              block = 2407; continue;
            case 2403:
              handler = 2514;
              r36 = r37[17];
            case 2407:
              handler = 2514;
              throw r36;
            case 2409:
              handler = 2514;
              r36 = {name: null, version: null, dir: null, receivedBytes: 0, reusedBytes: null, fallback: true};
              r37 = r35[0];
              r37 = r37.name;
              r36.name = r37;
              r37 = r35[16];
              r37 = r37.version;
              r36.version = r37;
              r37 = r35[16];
              r37 = r37.dir;
              r36.dir = r37;
              r35 = r35[4];
              r36.reusedBytes = r35;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 2486:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r0;
              return r35;
            case 2505:
              handler = 2514;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 2514:
              handler = -1;
              r35 = caught;
              r6 = r35;
              r1[11] = r35;
              r35 = r1[10];
              if (r31 === r35) { block = 2566; continue; }
              if (r5 === r35) { block = 2557; continue; }
              if (r4 === r35) { block = 2548; continue; }
              r1[12] = r32;
              block = 152; continue;
            case 2548:
              handler = -1;
              r1[12] = r33;
              block = 152; continue;
            case 2557:
              handler = -1;
              r1[12] = r34;
              block = 152; continue;
            case 2566:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 2575:
              handler = -1;
              if (r3 === r5) { block = 2607; continue; }
              if (r3 === r4) { block = 2595; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2595:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2607:
              handler = -1;
              throw r0;
            case 2609:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r46 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r46);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32617 · ?anon_0_
  function make32617(env) {
    return H.capture(function fn32617(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 358; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 321; continue; }
              handler = 310;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 199; continue; }
              r5 = 1;
              if (r3 === r5) { block = 190; continue; }
              if (r3 === r4) { block = 171; continue; }
              r5 = r1[2];
              r7 = r1[3];
              r8 = r7[7];
              r7 = r5[0];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r7 = r7[0];
              r5[2] = r7;
              r5 = r5[2];
              if (r5) { block = 126; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              return r5;
            case 126:
              handler = 310;
              r5 = r1[2];
              r7 = r1[3];
              r8 = r7[23];
              r7 = r5[2];
              r5 = r5[1];
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 171:
              handler = 310;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 190:
              handler = 310;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 199:
              handler = 310;
              r5 = 1;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 282; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 251; continue; }
              r9 = {};
            case 251:
              handler = 310;
              r8[1] = r9;
              r8[2] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 282:
              handler = 310;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 301:
              handler = 310;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 310:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 321:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 344; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 344:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 356:
              handler = -1;
              throw r0;
            case 358:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32618 · ?anon_0_
  function make32618(env) {
    return H.capture(function fn32618(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 539; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 502; continue; }
              handler = 491;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 382; continue; }
              r5 = 1;
              if (r5 === r7) { block = 255; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 128:
              handler = 491;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r7[1];
              r9 = r10.remove;
              r12 = r8[15];
              r8 = r7[1];
              r11 = r8.docDir;
              r8 = r7[0];
              r7 = void 0;
              r8 = Reflect.apply(r12, r7, [r11, r8]);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36958(r7);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 227:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 246:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 255:
              handler = 491;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r7[1];
              r9 = r10.remove;
              r12 = r8[14];
              r8 = r7[1];
              r11 = r8.docDir;
              r8 = r7[0];
              r7 = void 0;
              r8 = Reflect.apply(r12, r7, [r11, r8]);
              r9 = Reflect.apply(r9, r10, [r8]);
              r8 = r9.catch;
              r7 = make36957(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 354:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 382:
              handler = 491;
              r5 = 1;
              if (r3 === r5) { block = 482; continue; }
              if (r3 === r4) { block = 463; continue; }
              r9 = env.p;
              r1[3] = r9;
              r8 = H.scope(null);
              r1[2] = r8;
              r10 = void 0;
              r8[1] = r10;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r10)) { block = 436; continue; }
              r7 = r9[45];
            case 436:
              handler = 491;
              r8[1] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 463:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 482:
              handler = 491;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 491:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 502:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 537; continue; }
              if (r3 === r4) { block = 525; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 525:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 537:
              handler = -1;
              throw r0;
            case 539:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32619 · ?anon_0_
  function make32619(env) {
    return H.capture(function fn32619(arg1, arg2, arg3, arg4, arg5, arg6) {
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
              r1 = env;
              r0 = r1[19];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1651; continue; }
              r0 = arg2;
              r3 = arg1;
              r30 = r2;
              r7 = 3;
              r29 = 5;
              r28 = 6;
              r5 = 1;
              r27 = 0;
              r26 = env.p;
              r25 = void 0;
              r24 = 4;
              r23 = "iterator.next() did not return an object";
              r22 = Symbol;
              r21 = "iterator is not an object";
              r20 = "原生拼文件通道不可用，不能装端侧模型";
              r19 = "concat-unavailable";
              r18 = 7;
              r17 = 8;
              r16 = null;
              r15 = "iterator.return() did not return an object";
              r14 = "return";
              r13 = "iterator.throw() did not return an object";
              r12 = "throw";
              r11 = globalThis;
              r10 = " 拼完大小不对";
              r9 = "";
              r8 = "checksum-mismatch";
              if (r30 === r7) { block = 1617; continue; }
            case 131:
              handler = 1556;
              r2 = r4;
              r1[19] = r4;
              r30 = r1[18];
              if (r27 === r30) { block = 1332; continue; }
              if (r5 === r30) { block = 944; continue; }
              if (r4 === r30) { block = 924; continue; }
              if (r7 === r30) { block = 669; continue; }
              if (r24 === r30) { block = 519; continue; }
              if (r29 === r30) { block = 404; continue; }
              if (r28 === r30) { block = 384; continue; }
              if (r18 === r30) { block = 251; continue; }
              if (r3 === r5) { block = 242; continue; }
              if (r3 === r4) { block = 212; continue; }
              r1[16] = r27;
              block = 724; continue;
            case 212:
              handler = 1556;
              r1[16] = r27;
              r30 = r1[10];
              H.close(r30, false);
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 242:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 251:
              handler = 1556;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 356; continue; }
              r30 = r1[14];
              r30 = r30[2];
              r30 = r30.size;
              if (!(r0 === r30)) { block = 303; continue; }
              r30 = r1[14];
              r31 = r30[11];
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r31;
              return r30;
            case 303:
              handler = 1556;
              r30 = r1[14];
              r31 = r1[15];
              r31 = r31[4];
              r30 = r30[2];
              r32 = r30.path;
              r30 = H.globalValue("HermesInternal");
              r30 = r30.concat;
              r37 = Reflect.apply(r30, r9, [r32, r10]);
              r32 = void 0;
              r39 = void 0;
              r38 = r8;
              r30 = Reflect.construct(r31, [r38, r37]);
              throw r30;
            case 356:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 375:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 384:
              handler = 1556;
              r30 = r1[17];
              r6 = r30;
              r1[16] = r27;
              r31 = r1[10];
              H.close(r31, true);
              throw r30;
            case 404:
              handler = 1556;
              r38 = r1[13];
              r32 = r1[17];
              r6 = r32;
              r1[16] = r27;
              r37 = r12;
              r31 = H.method(r38, r37);
              if (r31 === r25) { block = 479; continue; }
              r30 = r1[13];
              r30 = Reflect.apply(r31, r30, [r32]);
              r38 = r30;
              r37 = r13;
              r31 = H.verify(r38, r37);
              r31 = r30.done;
              if (r31) { block = 470; continue; }
              r1[18] = r24;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r30;
            case 470:
              handler = 1556;
              r1[9] = r30;
              block = 1210; continue;
            case 479:
              handler = 1556;
              r38 = r1[13];
              r37 = r14;
              r31 = H.method(r38, r37);
              if (r31 === r25) { block = 509; continue; }
              r30 = r1[13];
              r38 = Reflect.apply(r31, r30, []);
              r37 = r15;
              r30 = H.verify(r38, r37);
            case 509:
              handler = 1556;
              r38 = "yield* delegate must have a .throw() method";
              r30 = H.invalid(r38);
            case 519:
              handler = 1556;
              r1[16] = r4;
              if (r3 === r5) { block = 660; continue; }
              r1[8] = r0;
              if (r3 === r4) { block = 550; continue; }
              r1[16] = r27;
              r32 = r0;
              block = 1162; continue;
            case 550:
              handler = 1556;
              r1[8] = r0;
              r1[16] = r27;
              r38 = r1[13];
              r37 = r14;
              r33 = H.method(r38, r37);
              if (r33 === r25) { block = 641; continue; }
              r31 = r1[13];
              r30 = r1[8];
              r30 = Reflect.apply(r33, r31, [r30]);
              r38 = r30;
              r37 = r15;
              r31 = H.verify(r38, r37);
              r31 = r30.done;
              if (r31) { block = 617; continue; }
              r1[18] = r24;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r30;
            case 617:
              handler = 1556;
              r31 = r30.value;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r31;
              return r30;
            case 641:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 660:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 669:
              handler = 1556;
              if (r3 === r5) { block = 915; continue; }
              if (r3 === r4) { block = 896; continue; }
              r30 = r1[14];
              r30[15] = r0;
              r31 = r30[15];
              if (r31 === r16) { block = 870; continue; }
              r30 = r30[12];
              r1[11] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[11] = r31;
              r1[10] = r30;
            case 724:
              handler = 1556;
              r31 = r1[11];
              r30 = r1[10];
              step = H.next(r30); if (step) { r31 = step.value; } else { r30 = r31 = void 0; };
              r1[10] = r30;
              if (r30 === r25) { block = 817; continue; }
              r30 = r1[14];
              r1[16] = r7;
              r30[16] = r31;
              r33 = r30[0];
              r31 = r33.remove;
              r30 = r30[16];
              r33 = Reflect.apply(r31, r33, [r30]);
              r31 = r33.catch;
              r30 = make36960(r25);
              r31 = Reflect.apply(r31, r33, [r30]);
              r1[18] = r17;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 817:
              handler = 1556;
              r30 = r1[14];
              r31 = r1[15];
              r33 = r31[37];
              r31 = r30[0];
              r30 = r30[6];
              r31 = Reflect.apply(r33, r25, [r31, r30]);
              r1[18] = r18;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 870:
              handler = 1556;
              r30 = r1[15];
              r30 = r30[4];
              r31 = void 0;
              r39 = void 0;
              r38 = r19;
              r37 = r20;
              r30 = Reflect.construct(r30, [r38, r37]);
              throw r30;
            case 896:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 915:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 924:
              handler = 1556;
              r30 = r1[17];
              r6 = r30;
              r1[16] = r27;
              r31 = r1[6];
              H.close(r31, true);
              throw r30;
            case 944:
              handler = 1556;
              if (r3 === r5) { block = 1323; continue; }
              if (r3 === r4) { block = 1304; continue; }
              r30 = r1[14];
              r30[8] = r0;
              r30[9] = r27;
              r30 = r30[8];
              r1[7] = r30;
              r31 = r30;
              r30 = H.begin(r31);
              r1[7] = r31;
              r1[6] = r30;
            case 992:
              handler = 1556;
              r30 = r1[7];
              r31 = r1[6];
              step = H.next(r31); if (step) { r30 = step.value; } else { r31 = r30 = void 0; };
              r1[6] = r31;
              if (r31 === r25) { block = 1046; continue; }
              r31 = r1[14];
              r1[16] = r5;
              r31[10] = r30;
              r33 = r31[9];
              r30 = r31[10];
              r30 = r33 + r30;
              r31[9] = r30;
              r1[16] = r27;
              block = 992; continue;
            case 1046:
              handler = 1556;
              r30 = r1[14];
              r31 = r30[9];
              r30[11] = r31;
              r33 = r30[4];
              r31 = r30[9];
              r31 = Reflect.apply(r33, r25, [r31]);
              r31 = [];
              r30[12] = r31;
              r31 = make36959(r30);
              r30[13] = r31;
              r30[14] = r27;
              r31 = r30[14];
              r30 = r30[7];
              if (!(r31 < r30)) { block = 1250; continue; }
            case 1107:
              handler = 1556;
              r30 = r1[14];
              r30 = r30[13];
              r31 = Reflect.apply(r30, r25, []);
              r30 = r22.iterator;
              r30 = r31[r30];
              r30 = Reflect.apply(r30, r31, []);
              r1[13] = r30;
              r38 = r30;
              r37 = r21;
              r31 = H.verify(r38, r37);
              r30 = r30.next;
              r1[12] = r30;
              r1[8] = r25;
              r32 = void 0;
            case 1162:
              handler = 1556;
              r31 = r1[12];
              r30 = r1[13];
              r30 = Reflect.apply(r31, r30, [r32]);
              r38 = r30;
              r37 = r23;
              r31 = H.verify(r38, r37);
              r1[9] = r30;
              r31 = r30.done;
              if (r31) { block = 1210; continue; }
              r1[18] = r24;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              return r30;
            case 1210:
              handler = 1556;
              r30 = r1[9];
              r30 = r30.value;
              r30 = r1[14];
              r31 = r30[14];
              r31 = r31 + r5;
              r30[14] = r31;
              r31 = r30[14];
              r30 = r30[7];
              if (r31 < r30) { block = 1107; continue; }
            case 1250:
              handler = 1556;
              r30 = r1[14];
              r33 = r30[0];
              r32 = r33.concat;
              r31 = r30[12];
              r30 = r30[6];
              r31 = Reflect.apply(r32, r33, [r31, r30]);
              r1[18] = r7;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1304:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1323:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1332:
              handler = 1556;
              if (r3 === r5) { block = 1547; continue; }
              if (r3 === r4) { block = 1528; continue; }
              r1[15] = r26;
              r34 = H.scope(r26);
              r1[14] = r34;
              r33 = r1[0];
              r34[0] = r33;
              r32 = r1[1];
              r34[1] = r32;
              r31 = r1[2];
              r34[2] = r31;
              r30 = r1[3];
              r34[3] = r30;
              r30 = r1[4];
              r34[4] = r30;
              r30 = r1[5];
              r34[5] = r30;
              r34[6] = r25;
              r34[7] = r25;
              r34[8] = r25;
              r34[9] = r25;
              r34[10] = r25;
              r34[11] = r25;
              r34[12] = r25;
              r34[13] = r25;
              r34[14] = r25;
              r34[15] = r25;
              r34[16] = r25;
              r35 = r26[12];
              r30 = r31.path;
              r30 = Reflect.apply(r35, r25, [r32, r30]);
              r34[6] = r30;
              r35 = r26[11];
              r30 = r31.size;
              r30 = Reflect.apply(r35, r25, [r30]);
              r34[7] = r30;
              r30 = r26[30];
              r31 = Reflect.apply(r30, r25, [r33, r32, r31]);
              r1[18] = r5;
              r2 = r5;
              r1[19] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 1528:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              handler = -1;
              r30 = {value: null, done: true};
              r30.value = r0;
              return r30;
            case 1547:
              handler = 1556;
              r2 = r7;
              r1[19] = r7;
              throw r0;
            case 1556:
              handler = -1;
              r30 = caught;
              r6 = r30;
              r1[17] = r30;
              r30 = r1[16];
              if (r27 === r30) { block = 1608; continue; }
              if (r5 === r30) { block = 1599; continue; }
              if (r4 === r30) { block = 1590; continue; }
              r1[18] = r28;
              block = 131; continue;
            case 1590:
              handler = -1;
              r1[18] = r29;
              block = 131; continue;
            case 1599:
              handler = -1;
              r1[18] = r4;
              block = 131; continue;
            case 1608:
              handler = -1;
              r2 = r7;
              r1[19] = r7;
              throw r6;
            case 1617:
              handler = -1;
              if (r3 === r5) { block = 1649; continue; }
              if (r3 === r4) { block = 1637; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1637:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1649:
              handler = -1;
              throw r0;
            case 1651:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[19] = r0;
              r38 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r38);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32620 · ?anon_0_
  function make32620(env) {
    return H.capture(function fn32620(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 520; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 483; continue; }
              handler = 472;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r10 = 0;
              if (r10 === r5) { block = 225; continue; }
              r8 = 1;
              if (r3 === r8) { block = 216; continue; }
              if (r3 === r4) { block = 197; continue; }
              r5 = r1[3];
              r9 = r1[4];
              r5[6] = r0;
              r7 = r5[6];
              r12 = r9[10];
              r9 = r5[2];
              r11 = r9.size;
              r5 = r5[4];
              r9 = void 0;
              r5 = Reflect.apply(r12, r9, [r11, r5]);
              if (!(r7 === r5)) { block = 143; continue; }
              r5 = r1[3];
              r11 = r5[3];
              r7 = r11.push;
              r5 = r5[6];
              r5 = Reflect.apply(r7, r11, [r5]);
            case 143:
              handler = 472;
              r5 = r1[3];
              r7 = r5[4];
              r7 = r7 + r8;
              r5[4] = r7;
              r8 = r1[4];
              r7 = r5[4];
              r8 = r8[11];
              r5 = r5[2];
              r5 = r5.size;
              r5 = Reflect.apply(r8, r9, [r5]);
              if (r7 < r5) { block = 354; continue; }
              block = 327; continue;
            case 197:
              handler = 472;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 216:
              handler = 472;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 225:
              handler = 472;
              r5 = 1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 444; continue; }
              r8 = env.p;
              r1[4] = r8;
              r7 = H.scope(null);
              r1[3] = r7;
              r5 = r1[0];
              r7[0] = r5;
              r5 = r1[1];
              r7[1] = r5;
              r5 = r1[2];
              r7[2] = r5;
              r9 = void 0;
              r7[5] = r9;
              r7[6] = r9;
              r11 = [];
              r7[3] = r11;
              r7[4] = r10;
              r7 = r7[4];
              r8 = r8[11];
              r5 = r5.size;
              r5 = Reflect.apply(r8, r9, [r5]);
              if (r7 < r5) { block = 354; continue; }
            case 327:
              handler = 472;
              r5 = r1[3];
              r7 = r5[3];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 354:
              handler = 472;
              r5 = r1[3];
              r7 = r1[4];
              r12 = r7[34];
              r11 = r5[1];
              r8 = r5[2];
              r10 = r8.path;
              r8 = r5[4];
              r9 = void 0;
              r8 = Reflect.apply(r12, r9, [r11, r10, r8]);
              r5[5] = r8;
              r8 = r7[37];
              r7 = r5[0];
              r5 = r5[5];
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              r5 = 1;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 444:
              handler = 472;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 463:
              handler = 472;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 472:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 483:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 518; continue; }
              if (r3 === r4) { block = 506; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 506:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 518:
              handler = -1;
              throw r0;
            case 520:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F32621 · ?anon_0_
  function make32621(env) {
    return H.capture(function fn32621(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1471; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r18 = 4;
              r17 = 0;
              r16 = "已取消";
              r15 = "cancelled";
              r14 = void 0;
              r5 = 1;
              r13 = env.p;
              r12 = null;
              r11 = 5;
              r10 = 6;
              r9 = 7;
              r8 = 8;
              if (r19 === r7) { block = 1437; continue; }
            case 74:
              handler = 1402;
              r2 = r4;
              r1[11] = r4;
              r19 = r1[10];
              if (r17 === r19) { block = 1184; continue; }
              if (r5 === r19) { block = 1072; continue; }
              if (r4 === r19) { block = 801; continue; }
              if (r7 === r19) { block = 557; continue; }
              if (r18 === r19) { block = 537; continue; }
              if (r11 === r19) { block = 419; continue; }
              if (r10 === r19) { block = 363; continue; }
              if (r9 === r19) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 161:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 180:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 189:
              handler = 1402;
              if (r3 === r5) { block = 354; continue; }
              if (r3 === r4) { block = 335; continue; }
              r19 = r1[6];
              r20 = r0.toLowerCase;
              r20 = Reflect.apply(r20, r0, []);
              r19[10] = r20;
              r20 = r19[10];
              r19 = r19[2];
              r19 = r19.sha256;
              if (!(r20 === r19)) { block = 270; continue; }
              r19 = r1[6];
              r19 = r19[2];
              r20 = r19.size;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 270:
              handler = 1402;
              r19 = r1[6];
              r21 = r19[0];
              r20 = r21.remove;
              r19 = r19[3];
              r21 = Reflect.apply(r20, r21, [r19]);
              r20 = r21.catch;
              r19 = make36962(r14);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 335:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 354:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 363:
              handler = 1402;
              if (r3 === r5) { block = 410; continue; }
              if (r3 === r4) { block = 380; continue; }
              r1[9] = r17;
              block = 612; continue;
            case 380:
              handler = 1402;
              r1[9] = r17;
              r19 = r1[4];
              H.close(r19, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 410:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 419:
              handler = 1402;
              if (r3 === r5) { block = 528; continue; }
              if (r3 === r4) { block = 509; continue; }
              r19 = r1[6];
              r19 = r19[2];
              r19 = r19.size;
              if (!(r0 === r19)) { block = 494; continue; }
              r19 = r1[6];
              r21 = r19[0];
              r20 = r21.hash;
              r19 = r19[3];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[10] = r9;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 494:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 509:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 528:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 537:
              handler = 1402;
              r19 = r1[8];
              r6 = r19;
              r1[9] = r17;
              r20 = r1[4];
              H.close(r20, true);
              throw r19;
            case 557:
              handler = 1402;
              if (r3 === r5) { block = 792; continue; }
              if (r3 === r4) { block = 773; continue; }
              r19 = r1[6];
              r19[8] = r0;
              r20 = r19[8];
              if (r20 === r12) { block = 758; continue; }
              r19 = r19[6];
              r1[5] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[5] = r20;
              r1[4] = r19;
            case 612:
              handler = 1402;
              r20 = r1[5];
              r19 = r1[4];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[4] = r19;
              if (r19 === r14) { block = 705; continue; }
              r19 = r1[6];
              r1[9] = r5;
              r19[9] = r20;
              r21 = r19[0];
              r20 = r21.remove;
              r19 = r19[9];
              r21 = Reflect.apply(r20, r21, [r19]);
              r20 = r21.catch;
              r19 = make36961(r14);
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[10] = r10;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 705:
              handler = 1402;
              r19 = r1[6];
              r20 = r1[7];
              r21 = r20[37];
              r20 = r19[0];
              r19 = r19[3];
              r20 = Reflect.apply(r21, r14, [r20, r19]);
              r1[10] = r11;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 758:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 773:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 792:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 801:
              handler = 1402;
              if (r3 === r5) { block = 1063; continue; }
              if (r3 === r4) { block = 1044; continue; }
              r19 = r1[6];
              r20 = r1[7];
              r19[4] = r0;
              r21 = r20[11];
              r20 = r19[2];
              r20 = r20.size;
              r20 = Reflect.apply(r21, r14, [r20]);
              r19[5] = r20;
              r20 = r19[4];
              r20 = r20.length;
              r19 = r19[5];
              if (!(r20 === r19)) { block = 1029; continue; }
              r19 = r1[6];
              r20 = [];
              r19[6] = r20;
              r19[7] = r17;
              r20 = r19[7];
              r19 = r19[5];
              if (!(r20 < r19)) { block = 975; continue; }
            case 897:
              handler = 1402;
              r19 = r1[6];
              r22 = r1[7];
              r21 = r19[6];
              r20 = r21.push;
              r24 = r22[34];
              r23 = r19[1];
              r22 = r19[2];
              r22 = r22.path;
              r19 = r19[7];
              r19 = Reflect.apply(r24, r14, [r23, r22, r19]);
              r19 = Reflect.apply(r20, r21, [r19]);
              r19 = r1[6];
              r20 = r19[7];
              r20 = r20 + r5;
              r19[7] = r20;
              r20 = r19[7];
              r19 = r19[5];
              if (r20 < r19) { block = 897; continue; }
            case 975:
              handler = 1402;
              r19 = r1[6];
              r22 = r19[0];
              r21 = r22.concat;
              r20 = r19[6];
              r19 = r19[3];
              r20 = Reflect.apply(r21, r22, [r20, r19]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1029:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 1044:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1063:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1072:
              handler = 1402;
              if (r3 === r5) { block = 1175; continue; }
              if (r3 === r4) { block = 1156; continue; }
              if (r0) { block = 1141; continue; }
              r19 = r1[6];
              r20 = r1[7];
              r22 = r20[30];
              r21 = r19[0];
              r20 = r19[1];
              r19 = r19[2];
              r20 = Reflect.apply(r22, r14, [r21, r20, r19]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1141:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 1156:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1175:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1184:
              handler = 1402;
              if (r3 === r5) { block = 1393; continue; }
              if (r3 === r4) { block = 1374; continue; }
              r1[7] = r13;
              r20 = H.scope(null);
              r1[6] = r20;
              r22 = r1[0];
              r20[0] = r22;
              r24 = r1[1];
              r20[1] = r24;
              r19 = r1[2];
              r20[2] = r19;
              r23 = r1[3];
              r20[3] = r14;
              r20[4] = r14;
              r20[5] = r14;
              r20[6] = r14;
              r20[7] = r14;
              r20[8] = r14;
              r20[9] = r14;
              r20[10] = r14;
              r25 = r23 == r12;
              r21 = void 0;
              if (r25) { block = 1287; continue; }
              r21 = r23.aborted;
            case 1287:
              handler = 1402;
              if (r21) { block = 1352; continue; }
              r23 = r13[12];
              r21 = r19.path;
              r21 = Reflect.apply(r23, r14, [r24, r21]);
              r20[3] = r21;
              r20 = r13[35];
              r19 = r19.size;
              r20 = Reflect.apply(r20, r14, [r22, r21, r19]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1352:
              handler = 1402;
              r19 = r13[4];
              r20 = void 0;
              r29 = void 0;
              r28 = r15;
              r27 = r16;
              r19 = Reflect.construct(r19, [r28, r27]);
              throw r19;
            case 1374:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1393:
              handler = 1402;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1402:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[8] = r19;
              r19 = r1[9];
              if (r17 === r19) { block = 1428; continue; }
              r1[10] = r18;
              block = 74; continue;
            case 1428:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1437:
              handler = -1;
              if (r3 === r5) { block = 1469; continue; }
              if (r3 === r4) { block = 1457; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1457:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1469:
              handler = -1;
              throw r0;
            case 1471:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r28 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r28);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32622 · ?anon_0_
  function make32622(env) {
    return H.capture(function fn32622(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 281; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 244; continue; }
              handler = 233;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 126; continue; }
              r5 = 1;
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 98; continue; }
              r5 = r1[3];
              r5 = r5[0];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = r0 === r5;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 98:
              handler = 233;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 117:
              handler = 233;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 126:
              handler = 233;
              r5 = 1;
              if (r3 === r5) { block = 224; continue; }
              if (r3 === r4) { block = 205; continue; }
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = r1[0];
              r9 = r1[1];
              r7 = r1[2];
              r8[0] = r7;
              r7 = env.p;
              r8 = r7[37];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, [r10, r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 205:
              handler = 233;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 224:
              handler = 233;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 233:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 244:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 267; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 267:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 279:
              handler = -1;
              throw r0;
            case 281:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32623 · ?anon_0_
  function make32623(env) {
    return H.capture(function fn32623(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 296; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r8 = 0;
              if (r6 === r7) { block = 262; continue; }
            case 44:
              handler = 234;
              r2 = r4;
              r1[2] = r4;
              r6 = r1[3];
              if (r8 === r6) { block = 149; continue; }
              if (r5 === r6) { block = 126; continue; }
              if (r3 === r5) { block = 117; continue; }
              if (r3 === r4) { block = 94; continue; }
              r1[4] = r8;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 94:
              handler = 234;
              r1[4] = r8;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 117:
              handler = 234;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 126:
              handler = 234;
              r1[4] = r8;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: 0, done: true};
              return r6;
            case 149:
              handler = 234;
              if (r3 === r5) { block = 225; continue; }
              if (r3 === r4) { block = 206; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r1[4] = r5;
              r6 = r10.size;
              r9 = Reflect.apply(r6, r10, [r9]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r9;
              return r6;
            case 206:
              handler = 234;
              r2 = r7;
              r1[2] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 225:
              handler = 234;
              r2 = r7;
              r1[2] = r7;
              throw r0;
            case 234:
              handler = -1;
              r6 = caught;
              r9 = r1[4];
              if (r8 === r9) { block = 253; continue; }
              r1[3] = r5;
              block = 44; continue;
            case 253:
              handler = -1;
              r2 = r7;
              r1[2] = r7;
              throw r6;
            case 262:
              handler = -1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 282; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 282:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 294:
              handler = -1;
              throw r0;
            case 296:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32624 · ?anon_0_
  function make32624(env) {
    return H.capture(function fn32624(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 939; continue; }
              r0 = arg2;
              r3 = arg1;
              r13 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r5 = 1;
              r8 = ".installed.json";
              if (r13 === r7) { block = 905; continue; }
            case 55:
              handler = 870;
              r2 = r4;
              r1[11] = r4;
              r13 = r1[10];
              if (r12 === r13) { block = 679; continue; }
              if (r5 === r13) { block = 281; continue; }
              if (r4 === r13) { block = 261; continue; }
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 222; continue; }
              r15 = r1[5];
              r13 = r1[6];
              r14 = {};
              r19 = r13[1];
              r20 = r14;
              r16 = H.spread(r20, r19);
              r16 = r13[6];
              H.own(r14, "version", r16);
              r14 = Reflect.apply(r15, r10, [r0, r14]);
              r13[8] = r14;
              r13 = r13[8];
              if (r13) { block = 158; continue; }
              r1[8] = r12;
              block = 333; continue;
            case 158:
              handler = 870;
              r16 = r1[6];
              r15 = r16[5];
              r14 = r15.push;
              r13 = {version: null, dir: null, installedAt: null};
              r17 = r16[6];
              r13.version = r17;
              r17 = r16[7];
              r13.dir = r17;
              r16 = r16[8];
              r16 = r16.installedAt;
              r13.installedAt = r16;
              r13 = Reflect.apply(r14, r15, [r13]);
              r1[8] = r12;
              block = 333; continue;
            case 222:
              handler = 870;
              r1[8] = r12;
              r13 = r1[3];
              H.close(r13, false);
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 252:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 261:
              handler = 870;
              r13 = r1[9];
              r6 = r13;
              r1[8] = r12;
              r14 = r1[3];
              H.close(r14, true);
              throw r13;
            case 281:
              handler = 870;
              if (r3 === r5) { block = 670; continue; }
              if (r3 === r4) { block = 651; continue; }
              r13 = r1[6];
              r13[4] = r0;
              r14 = [];
              r13[5] = r14;
              r13 = r13[4];
              r1[4] = r13;
              r14 = r13;
              r13 = H.begin(r14);
              r1[4] = r14;
              r1[3] = r13;
            case 333:
              handler = 870;
              r14 = r1[4];
              r13 = r1[3];
              step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
              r1[3] = r13;
              if (r13 === r10) { block = 548; continue; }
              r13 = r1[6];
              r1[8] = r5;
              r13[6] = r14;
              r15 = r13[6];
              r14 = r15.startsWith;
              r13 = ".";
              r13 = Reflect.apply(r14, r15, [r13]);
              if (r13) { block = 539; continue; }
              r13 = r1[6];
              r14 = r13[6];
              r13 = r13[1];
              r13 = r13.version;
              if (r14 === r13) { block = 539; continue; }
              r13 = r1[6];
              r15 = r13[6];
              r14 = r13[2];
              if (r15 === r14) { block = 539; continue; }
              r16 = r1[7];
              r17 = r16[12];
              r15 = r13[3];
              r14 = r13[6];
              r14 = Reflect.apply(r17, r10, [r15, r14]);
              r13[7] = r14;
              r14 = r16[16];
              r1[5] = r14;
              r15 = r13[0];
              r14 = r15.readText;
              r16 = r16[12];
              r13 = r13[7];
              r13 = Reflect.apply(r16, r10, [r13, r8]);
              r15 = Reflect.apply(r14, r15, [r13]);
              r14 = r15.catch;
              r13 = make36964(r10);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[10] = r7;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 539:
              handler = 870;
              r1[8] = r12;
              block = 333; continue;
            case 548:
              handler = 870;
              r13 = r1[6];
              r16 = r13[5];
              r15 = r16.sort;
              r14 = make36965(r10);
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[5];
              r13 = r13[0];
              r14 = null;
              if (!r13) { block = 632; continue; }
              r15 = r1[6];
              r13 = {version: null, dir: null};
              r16 = r15[5];
              r16 = r16[0];
              r16 = r16.version;
              r13.version = r16;
              r15 = r15[5];
              r15 = r15[0];
              r15 = r15.dir;
              r13.dir = r15;
              r14 = r13;
            case 632:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 651:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 670:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 679:
              handler = 870;
              if (r3 === r5) { block = 861; continue; }
              if (r3 === r4) { block = 842; continue; }
              r1[7] = r11;
              r13 = H.scope(null);
              r1[6] = r13;
              r15 = r1[0];
              r13[0] = r15;
              r14 = r1[1];
              r13[1] = r14;
              r16 = r1[2];
              r13[2] = r16;
              r13[3] = r10;
              r13[4] = r10;
              r13[5] = r10;
              r13[6] = r10;
              r13[7] = r10;
              r13[8] = r10;
              r17 = r11[12];
              r18 = r11[13];
              r16 = r15.docDir;
              r16 = Reflect.apply(r18, r10, [r16]);
              r14 = r14.name;
              r14 = Reflect.apply(r17, r10, [r16, r14]);
              r13[3] = r14;
              r13 = r15.list;
              r15 = Reflect.apply(r13, r15, [r14]);
              r14 = r15.catch;
              r13 = make36963(r10);
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 842:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 861:
              handler = 870;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 870:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[9] = r13;
              r13 = r1[8];
              if (r12 === r13) { block = 896; continue; }
              r1[10] = r4;
              block = 55; continue;
            case 896:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 905:
              handler = -1;
              if (r3 === r5) { block = 937; continue; }
              if (r3 === r4) { block = 925; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 925:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 937:
              handler = -1;
              throw r0;
            case 939:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32625 · ?anon_0_
  function make32625(env) {
    return H.capture(function fn32625(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[13];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1135; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r13 = 4;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = 5;
              r8 = ".installed.json";
              if (r14 === r7) { block = 1101; continue; }
            case 61:
              handler = 1053;
              r2 = r4;
              r1[13] = r4;
              r14 = r1[12];
              if (r12 === r14) { block = 858; continue; }
              if (r5 === r14) { block = 347; continue; }
              if (r4 === r14) { block = 327; continue; }
              if (r7 === r14) { block = 177; continue; }
              if (r13 === r14) { block = 157; continue; }
              if (r3 === r5) { block = 148; continue; }
              if (r3 === r4) { block = 118; continue; }
              r1[10] = r12;
              block = 712; continue;
            case 118:
              handler = 1053;
              r1[10] = r12;
              r14 = r1[5];
              H.close(r14, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 148:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 157:
              handler = 1053;
              r14 = r1[11];
              r6 = r14;
              r1[10] = r12;
              r15 = r1[5];
              H.close(r15, true);
              throw r14;
            case 177:
              handler = 1053;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 288; continue; }
              r16 = r1[7];
              r14 = r1[8];
              r15 = {};
              r20 = r14[1];
              r21 = r15;
              r17 = H.spread(r21, r20);
              r17 = r14[6];
              H.own(r15, "version", r17);
              r15 = Reflect.apply(r16, r10, [r0, r15]);
              r14[8] = r15;
              r14 = r14[8];
              if (!r14) { block = 282; continue; }
              r17 = r1[8];
              r16 = r17[5];
              r15 = r16.push;
              r14 = {dir: null, installedAt: null};
              r18 = r17[7];
              r14.dir = r18;
              r17 = r17[8];
              r17 = r17.installedAt;
              r14.installedAt = r17;
              r14 = Reflect.apply(r15, r16, [r14]);
            case 282:
              handler = 1053;
              r1[10] = r12;
              block = 399; continue;
            case 288:
              handler = 1053;
              r1[10] = r12;
              r14 = r1[3];
              H.close(r14, false);
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 318:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 327:
              handler = 1053;
              r14 = r1[11];
              r6 = r14;
              r1[10] = r12;
              r15 = r1[3];
              H.close(r15, true);
              throw r14;
            case 347:
              handler = 1053;
              if (r3 === r5) { block = 849; continue; }
              if (r3 === r4) { block = 830; continue; }
              r14 = r1[8];
              r14[4] = r0;
              r15 = [];
              r14[5] = r15;
              r14 = r14[4];
              r1[4] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[4] = r15;
              r1[3] = r14;
            case 399:
              handler = 1053;
              r15 = r1[4];
              r14 = r1[3];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[3] = r14;
              if (r14 === r10) { block = 657; continue; }
              r14 = r1[8];
              r1[10] = r5;
              r14[6] = r15;
              r16 = r14[6];
              r15 = r16.startsWith;
              r14 = ".";
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 648; continue; }
              r14 = r1[8];
              r15 = r1[9];
              r17 = r15[12];
              r16 = r14[3];
              r15 = r14[6];
              r15 = Reflect.apply(r17, r10, [r16, r15]);
              r14[7] = r15;
              r15 = r14[7];
              r14 = r14[2];
              if (r15 === r14) { block = 589; continue; }
              r14 = r1[8];
              r17 = r1[9];
              r15 = r17[16];
              r1[7] = r15;
              r16 = r14[0];
              r15 = r16.readText;
              r17 = r17[12];
              r14 = r14[7];
              r14 = Reflect.apply(r17, r10, [r14, r8]);
              r16 = Reflect.apply(r15, r16, [r14]);
              r15 = r16.catch;
              r14 = make36967(r10);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[12] = r7;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 589:
              handler = 1053;
              r17 = r1[8];
              r16 = r17[5];
              r15 = r16.push;
              r14 = {dir: null, installedAt: null};
              r17 = r17[7];
              r14.dir = r17;
              r17 = globalThis;
              r17 = H.globalValue("Number");
              r17 = r17.MAX_SAFE_INTEGER;
              r14.installedAt = r17;
              r14 = Reflect.apply(r15, r16, [r14]);
              r1[10] = r12;
              block = 399; continue;
            case 648:
              handler = 1053;
              r1[10] = r12;
              block = 399; continue;
            case 657:
              handler = 1053;
              r14 = r1[8];
              r17 = r14[5];
              r16 = r17.sort;
              r15 = make36968(r10);
              r15 = Reflect.apply(r16, r17, [r15]);
              r15 = r14[5];
              r14 = r15.slice;
              r14 = Reflect.apply(r14, r15, [r4]);
              r1[6] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[6] = r15;
              r1[5] = r14;
            case 712:
              handler = 1053;
              r15 = r1[6];
              r14 = r1[5];
              step = H.next(r14); if (step) { r15 = step.value; } else { r14 = r15 = void 0; };
              r1[5] = r14;
              if (r14 === r10) { block = 811; continue; }
              r14 = r1[8];
              r1[10] = r4;
              r14[9] = r15;
              r16 = r14[0];
              r15 = r16.remove;
              r14 = r14[9];
              r14 = r14.dir;
              r16 = Reflect.apply(r15, r16, [r14]);
              r15 = r16.catch;
              r14 = make36969(r10);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[12] = r9;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 811:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 830:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 849:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 858:
              handler = 1053;
              if (r3 === r5) { block = 1044; continue; }
              if (r3 === r4) { block = 1025; continue; }
              r1[9] = r11;
              r14 = H.scope(null);
              r1[8] = r14;
              r16 = r1[0];
              r14[0] = r16;
              r15 = r1[1];
              r14[1] = r15;
              r17 = r1[2];
              r14[2] = r17;
              r14[3] = r10;
              r14[4] = r10;
              r14[5] = r10;
              r14[6] = r10;
              r14[7] = r10;
              r14[8] = r10;
              r14[9] = r10;
              r18 = r11[12];
              r19 = r11[13];
              r17 = r16.docDir;
              r17 = Reflect.apply(r19, r10, [r17]);
              r15 = r15.name;
              r15 = Reflect.apply(r18, r10, [r17, r15]);
              r14[3] = r15;
              r14 = r16.list;
              r16 = Reflect.apply(r14, r16, [r15]);
              r15 = r16.catch;
              r14 = make36966(r10);
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[12] = r5;
              r2 = r5;
              r1[13] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 1025:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 1044:
              handler = 1053;
              r2 = r7;
              r1[13] = r7;
              throw r0;
            case 1053:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[11] = r14;
              r14 = r1[10];
              if (r12 === r14) { block = 1092; continue; }
              if (r5 === r14) { block = 1083; continue; }
              r1[12] = r13;
              block = 61; continue;
            case 1083:
              handler = -1;
              r1[12] = r4;
              block = 61; continue;
            case 1092:
              handler = -1;
              r2 = r7;
              r1[13] = r7;
              throw r6;
            case 1101:
              handler = -1;
              if (r3 === r5) { block = 1133; continue; }
              if (r3 === r4) { block = 1121; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1121:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1133:
              handler = -1;
              throw r0;
            case 1135:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[13] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32626 · ?anon_0_
  function make32626(env) {
    return H.capture(function fn32626() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 270; continue; }
              r5 = 1;
              if (r3 === r5) { block = 261; continue; }
              if (r3 === r4) { block = 242; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7[47];
              r9 = void 0;
              r7 = Reflect.apply(r7, r9, []);
              r5[1] = r7;
              r5 = r5[1];
              if (r5) { block = 135; continue; }
              r5 = r1[2];
              r8 = r5[4];
              r5 = void 0;
              r13 = "这台安装包没有端侧语音模块";
              r14 = "unavailable";
              r15 = void 0;
              r5 = Reflect.construct(r8, [r14, r13]);
              throw r5;
            case 135:
              handler = 373;
              r5 = r1[1];
              r8 = r5[1];
              r7 = r8.startStream;
              r9 = globalThis;
              r10 = H.globalValue("JSON");
              r9 = r10.stringify;
              r5 = r5[0];
              r12 = r5.lang;
              if (r12) { block = 179; continue; }
              r12 = "auto";
            case 179:
              handler = 373;
              r5 = {lang: null, punctuate: null};
              r11 = r1[1];
              r5.lang = r12;
              r11 = r11[0];
              r12 = r11.punctuate;
              r11 = false;
              r11 = r12 !== r11;
              r5.punctuate = r11;
              r5 = Reflect.apply(r9, r10, [r5]);
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 242:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 261:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 270:
              handler = 373;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 314; continue; }
              r9 = {};
            case 314:
              handler = 373;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32627 · ?anon_0_
  function make32627(env) {
    return H.capture(function fn32627(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 292; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 255; continue; }
              handler = 244;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 244;
              r5 = 1;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r9 = r1[0];
              r7 = env.p;
              r8 = r7[47];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              if (!r8) { block = 197; continue; }
              r7 = r8.feedPcm;
              if (!(typeof r7 === "function")) { block = 197; continue; }
              r7 = r8.feedPcm;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 197:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 216:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 244;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 244:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 255:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 278; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 278:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 290:
              handler = -1;
              throw r0;
            case 292:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32628 · ?anon_0_
  function make32628(env) {
    return H.capture(function fn32628() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 215; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 178; continue; }
              handler = 167;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 158; continue; }
              if (r3 === r4) { block = 139; continue; }
              r5 = env.p;
              r7 = r5[47];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, []);
              if (r7) { block = 110; continue; }
              r8 = {text: "", finals: null, lang: "auto"};
              r5 = [];
              r8.finals = r5;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 110:
              handler = 167;
              r5 = r7.stopStream;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 139:
              handler = 167;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 158:
              handler = 167;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 167:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 178:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 213; continue; }
              if (r3 === r4) { block = 201; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 201:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 213:
              handler = -1;
              throw r0;
            case 215:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32629 · ?anon_0_
  function make32629(env) {
    return H.capture(function fn32629() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 305; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 268; continue; }
              handler = 257;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 257;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 257;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 257;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r7 = env.p;
              r8 = r7[47];
              r7 = void 0;
              r9 = Reflect.apply(r8, r7, []);
              if (!r9) { block = 210; continue; }
              r8 = r9.cancelStream;
              if (!(typeof r8 === "function")) { block = 210; continue; }
              r8 = r9.cancelStream;
              r9 = Reflect.apply(r8, r9, []);
              r8 = r9.catch;
              r7 = make36970(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 210:
              handler = 257;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 229:
              handler = 257;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 257;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 257:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 268:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 291; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 291:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 303:
              handler = -1;
              throw r0;
            case 305:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32630 · ?anon_0_
  function make32630(env) {
    return H.capture(function fn32630(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 800; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 763; continue; }
              handler = 752;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 637; continue; }
              r5 = 1;
              if (r5 === r7) { block = 466; continue; }
              if (r4 === r7) { block = 154; continue; }
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
              r7 = r1[2];
              r8 = {type: null, dir: null};
              r9 = r7[0];
              r8.type = r9;
              r7 = r7[3];
              r8.dir = r7;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 126:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 145:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 154:
              handler = 752;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r12 = r1[2];
              r12[3] = r0;
              r7 = r12[3];
              if (r7) { block = 244; continue; }
              r7 = r1[3];
              r10 = r7[4];
              r11 = r12[0];
              r7 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r9 = r7.concat;
              r8 = " 模型";
              r7 = "还没有安装 ";
              r15 = Reflect.apply(r9, r7, [r11, r8]);
              r7 = void 0;
              r16 = "model-missing";
              r17 = void 0;
              r7 = Reflect.construct(r10, [r16, r15]);
              throw r7;
            case 244:
              handler = 752;
              r9 = r12[2];
              r8 = r9.loadModel;
              r7 = globalThis;
              r11 = H.globalValue("JSON");
              r10 = r11.stringify;
              r7 = {type: null, dir: null};
              r13 = r12[0];
              r7.type = r13;
              r13 = r12[3];
              r7.dir = r13;
              r12 = r12[1];
              r12 = r12.numThreads;
              if (r12) { block = 306; continue; }
              r13 = {};
              block = 333; continue;
            case 306:
              handler = 752;
              r14 = r1[2];
              r12 = {numThreads: null};
              r14 = r14[1];
              r14 = r14.numThreads;
              r12.numThreads = r14;
              r13 = r12;
            case 333:
              handler = 752;
              r12 = r1[2];
              r16 = r7;
              r15 = r13;
              r13 = H.spread(r16, r15);
              r12 = r12[1];
              r12 = r12.language;
              if (r12) { block = 364; continue; }
              r12 = {};
              block = 391; continue;
            case 364:
              handler = 752;
              r14 = r1[2];
              r13 = {language: null};
              r14 = r14[1];
              r14 = r14.language;
              r13.language = r14;
              r12 = r13;
            case 391:
              handler = 752;
              r16 = r7;
              r15 = r12;
              r12 = H.spread(r16, r15);
              r7 = Reflect.apply(r10, r11, [r7]);
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 438:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 457:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 466:
              handler = 752;
              if (r3 === r5) { block = 628; continue; }
              if (r3 === r4) { block = 609; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r8 = r8[47];
              r10 = void 0;
              r8 = Reflect.apply(r8, r10, []);
              r7[2] = r8;
              r7 = r7[2];
              if (r7) { block = 539; continue; }
              r7 = r1[3];
              r9 = r7[4];
              r7 = void 0;
              r15 = "这台安装包没有端侧语音模块";
              r16 = "unavailable";
              r17 = void 0;
              r7 = Reflect.construct(r9, [r16, r15]);
              throw r7;
            case 539:
              handler = 752;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[21];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7.storage;
              if (r7) { block = 576; continue; }
              r11 = r1[3];
              r7 = r11[45];
            case 576:
              handler = 752;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 609:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 628:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 637:
              handler = 752;
              r5 = 1;
              if (r3 === r5) { block = 743; continue; }
              if (r3 === r4) { block = 724; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 689; continue; }
              r9 = {};
            case 689:
              handler = 752;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 724:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 743:
              handler = 752;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 752:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 763:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 798; continue; }
              if (r3 === r4) { block = 786; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 786:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 798:
              handler = -1;
              throw r0;
            case 800:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F32631 · ?anon_0_
  function make32631(env) {
    return H.capture(function fn32631() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 413; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 376; continue; }
              handler = 365;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 260; continue; }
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
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 365;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 232; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r9 = r8[47];
              r8 = void 0;
              r8 = Reflect.apply(r9, r8, []);
              r7[1] = r8;
              r7 = r7[1];
              if (r7) { block = 180; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 180:
              handler = 365;
              r7 = r1[1];
              r9 = r7[1];
              r8 = r9.unloadModel;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 232:
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 251:
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 260:
              handler = 365;
              r5 = 1;
              if (r3 === r5) { block = 356; continue; }
              if (r3 === r4) { block = 337; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 306; continue; }
              r9 = "all";
            case 306:
              handler = 365;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 337:
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 356:
              handler = 365;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 365:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 376:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 411; continue; }
              if (r3 === r4) { block = 399; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 399:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 411:
              handler = -1;
              throw r0;
            case 413:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32632 · ?anon_0_
  function make32632(env) {
    return H.capture(function fn32632(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 209; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 172; continue; }
              handler = 161;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 133; continue; }
              r5 = env.p;
              r8 = r1[0];
              r7 = r5[47];
              r11 = void 0;
              r7 = Reflect.apply(r7, r11, []);
              if (r7) { block = 103; continue; }
              r10 = r5[4];
              r5 = void 0;
              r12 = "这台安装包没有端侧语音模块";
              r13 = "unavailable";
              r14 = void 0;
              r5 = Reflect.construct(r10, [r13, r12]);
              throw r5;
            case 103:
              handler = 161;
              r5 = r7.transcribeFile;
              r7 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 133:
              handler = 161;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 152:
              handler = 161;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 161:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 172:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 195; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 195:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 207:
              handler = -1;
              throw r0;
            case 209:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32633 · ?anon_0_
  function make32633(env) {
    return H.capture(function fn32633() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 357; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 320; continue; }
              handler = 309;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 204; continue; }
              r5 = 1;
              if (r3 === r5) { block = 195; continue; }
              if (r3 === r4) { block = 176; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r7 = r7[47];
              r9 = void 0;
              r7 = Reflect.apply(r7, r9, []);
              r5[1] = r7;
              r5 = r5[1];
              if (r5) { block = 132; continue; }
              r5 = r1[2];
              r8 = r5[4];
              r5 = void 0;
              r11 = "这台安装包没有端侧语音模块";
              r12 = "unavailable";
              r13 = void 0;
              r5 = Reflect.construct(r8, [r12, r11]);
              throw r5;
            case 132:
              handler = 309;
              r5 = r1[1];
              r8 = r5[1];
              r7 = r8.detectLanguage;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 176:
              handler = 309;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 195:
              handler = 309;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 204:
              handler = 309;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r7 = void 0;
              r8[0] = r7;
              r9 = r1[0];
              if (!(r9 === r7)) { block = 250; continue; }
              r9 = "";
            case 250:
              handler = 309;
              r8[0] = r9;
              r8[1] = r7;
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 281:
              handler = 309;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 300:
              handler = 309;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 309:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 320:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 343; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 343:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 355:
              handler = -1;
              throw r0;
            case 357:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32634 · ?anon_0_
  function make32634(env) {
    return H.capture(function fn32634(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 302; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 265; continue; }
              handler = 254;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 146; continue; }
              r5 = 1;
              if (r3 === r5) { block = 137; continue; }
              if (r3 === r4) { block = 118; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r7 = globalThis;
              r8 = H.globalValue("Number");
              r5 = r5[0];
              r7 = r5.size;
              r5 = void 0;
              r7 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 118:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 137:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 146:
              handler = 254;
              r5 = 1;
              if (r3 === r5) { block = 245; continue; }
              if (r3 === r4) { block = 226; continue; }
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r7 = void 0;
              r8[0] = r7;
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.stat;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 226:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 245:
              handler = 254;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 254:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 265:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 300:
              handler = -1;
              throw r0;
            case 302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32635 · ?anon_0_
  function make32635(env) {
    return H.capture(function fn32635(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 395; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 358; continue; }
              handler = 347;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 237; continue; }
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
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 121:
              handler = 347;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              if (r0) { block = 190; continue; }
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p;
              r9 = r8[44];
              r8 = r9.mkdir;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 209:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 237:
              handler = 347;
              r5 = 1;
              if (r3 === r5) { block = 338; continue; }
              if (r3 === r4) { block = 319; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.exists;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 319:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 338:
              handler = 347;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 347:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 358:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 393; continue; }
              if (r3 === r4) { block = 381; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 381:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 393:
              handler = -1;
              throw r0;
            case 395:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32636 · ?anon_0_
  function make32636(env) {
    return H.capture(function fn32636(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 291; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 254; continue; }
              handler = 243;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 134; continue; }
              r5 = 1;
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 106; continue; }
              r7 = r1[1];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r0]);
              r5 = r7.toLowerCase;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 106:
              handler = 243;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 125:
              handler = 243;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 134:
              handler = 243;
              r5 = 1;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              r10 = r1[0];
              r7 = globalThis;
              r7 = H.globalValue("String");
              r1[1] = r7;
              r7 = env.p;
              r7 = r7.p;
              r9 = r7[44];
              r8 = r9.hash;
              r7 = "sha256";
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 215:
              handler = 243;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 234:
              handler = 243;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 243:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 254:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 289; continue; }
              if (r3 === r4) { block = 277; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 277:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 289:
              handler = -1;
              throw r0;
            case 291:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32637 · ?anon_0_
  function make32637(env) {
    return H.capture(function fn32637(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 259; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 222; continue; }
              handler = 211;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 211;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 211;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 211;
              r5 = 1;
              if (r3 === r5) { block = 202; continue; }
              if (r3 === r4) { block = 183; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.mv;
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 183:
              handler = 211;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 202:
              handler = 211;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 211:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 222:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 257; continue; }
              if (r3 === r4) { block = 245; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 245:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 257:
              handler = -1;
              throw r0;
            case 259:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32638 · ?anon_0_
  function make32638(env) {
    return H.capture(function fn32638(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 376; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 339; continue; }
              handler = 328;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 113; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 102:
              handler = 328;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              if (r0) { block = 132; continue; }
            case 113:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 132:
              handler = 328;
              r7 = r1[1];
              r8 = r1[2];
              r8 = r8.p;
              r9 = r8[44];
              r8 = r9.unlink;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 218:
              handler = 328;
              r5 = 1;
              if (r3 === r5) { block = 319; continue; }
              if (r3 === r4) { block = 300; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.exists;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 300:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 319:
              handler = 328;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 328:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 339:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 374; continue; }
              if (r3 === r4) { block = 362; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 362:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 374:
              handler = -1;
              throw r0;
            case 376:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32639 · ?anon_0_
  function make32639(env) {
    return H.capture(function fn32639(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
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
              if (r0 === r4) { block = 317; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 280; continue; }
              handler = 269;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 161; continue; }
              r5 = 1;
              if (r3 === r5) { block = 152; continue; }
              if (r3 === r4) { block = 133; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r8 = r5[0];
              r7 = r8.map;
              r5 = void 0;
              r5 = make36971(r5);
              r8 = Reflect.apply(r7, r8, [r5]);
              r7 = r8.filter;
              r5 = globalThis;
              r5 = H.globalValue("Boolean");
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 133:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 152:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 161:
              handler = 269;
              r5 = 1;
              if (r3 === r5) { block = 260; continue; }
              if (r3 === r4) { block = 241; continue; }
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = r1[0];
              r7 = void 0;
              r8[0] = r7;
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.ls;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 241:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 260:
              handler = 269;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 269:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 280:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 315; continue; }
              if (r3 === r4) { block = 303; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 303:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 315:
              handler = -1;
              throw r0;
            case 317:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32640 · ?anon_0_
  function make32640(env) {
    return H.capture(function fn32640(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 421; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 384; continue; }
              handler = 373;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 263; continue; }
              r5 = 1;
              if (r5 === r7) { block = 132; continue; }
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r8 = r1[1];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, [r0]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 104:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 123:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 132:
              handler = 373;
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
              if (r0) { block = 158; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              return r7;
            case 158:
              handler = 373;
              r7 = r1[2];
              r8 = r1[3];
              r9 = globalThis;
              r9 = H.globalValue("String");
              r1[1] = r9;
              r8 = r8.p;
              r10 = r8[44];
              r9 = r10.readFile;
              r8 = r7[0];
              r7 = "utf8";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 235:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 254:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 263:
              handler = 373;
              r5 = 1;
              if (r3 === r5) { block = 364; continue; }
              if (r3 === r4) { block = 345; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r9 = r1[0];
              r8[0] = r9;
              r7 = r7.p;
              r8 = r7[44];
              r7 = r8.exists;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 345:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 364:
              handler = 373;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 373:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 384:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 407; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 407:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 419:
              handler = -1;
              throw r0;
            case 421:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32641 · ?anon_0_
  function make32641(env) {
    return H.capture(function fn32641(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 266; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 229; continue; }
              handler = 218;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 218;
              r5 = 1;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r11 = r1[0];
              r10 = r1[1];
              r7 = env.p;
              r7 = r7.p;
              r9 = r7[44];
              r8 = r9.writeFile;
              r7 = "utf8";
              r7 = Reflect.apply(r8, r9, [r11, r10, r7]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 218;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 218:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 229:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 264; continue; }
              if (r3 === r4) { block = 252; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 252:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 264:
              handler = -1;
              throw r0;
            case 266:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32642 · ?anon_0_
  function make32642(env) {
    return H.capture(function fn32642(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 208; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 171; continue; }
              handler = 160;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 151; continue; }
              if (r3 === r4) { block = 132; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r5 = r10.length;
              r7 = null;
              if (!r5) { block = 113; continue; }
              r5 = env.p;
              r5 = r5.p;
              r11 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r8 = void 0;
              r5 = Reflect.apply(r11, r8, [r5]);
              r5 = r5.concatParts;
              r7 = Reflect.apply(r5, r8, [r10, r9]);
            case 113:
              handler = 160;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 132:
              handler = 160;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 151:
              handler = 160;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 160:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 171:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 206; continue; }
              if (r3 === r4) { block = 194; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 194:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 206:
              handler = -1;
              throw r0;
            case 208:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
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

  // F32643 · ?anon_0_
  function make32643(env) {
    return H.capture(function fn32643(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 292; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 255; continue; }
              handler = 244;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 244;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 244;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 114:
              handler = 244;
              r5 = 1;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 216; continue; }
              r10 = r1[0];
              r12 = r1[1];
              r11 = r1[2];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r9 = void 0;
              r7 = Reflect.apply(r8, r9, [r7]);
              r8 = r7.downloadNatively;
              r7 = {onProgress: null, signal: null};
              r7.onProgress = r12;
              r7.signal = r11;
              r7 = Reflect.apply(r8, r9, [r10, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 216:
              handler = 244;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 235:
              handler = 244;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 244:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 255:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 278; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 278:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 290:
              handler = -1;
              throw r0;
            case 292:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36953 · report
  function make36953(env) {
    return H.capture(function report(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = r4[1];
      r2 = r3.onProgress;
      r0 = null;
      if (!(r2 == r0)) {
        r5 = arg1;
        r1 = {name: null, version: null, file: null, receivedBytes: null, totalBytes: null};
        r6 = r4[0];
        r7 = r6.name;
        r1.name = r7;
        r6 = r6.version;
        r1.version = r6;
        r1.file = r5;
        r6 = r4[7];
        r5 = r4[8];
        r5 = r6 + r5;
        r1.receivedBytes = r5;
        r4 = r4[4];
        r1.totalBytes = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F36954 · _loop
  function make36954(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38413(scope));
    }, env);
  }

  // F36955
  function make36955(env) {
    return H.capture(function fn36955() {
      return void 0;
    }, env);
  }

  // F36956
  function make36956(env) {
    return H.capture(function fn36956() {
      return void 0;
    }, env);
  }

  // F36957
  function make36957(env) {
    return H.capture(function fn36957() {
      return void 0;
    }, env);
  }

  // F36958
  function make36958(env) {
    return H.capture(function fn36958() {
      return void 0;
    }, env);
  }

  // F36959 · _loop2
  function make36959(env) {
    return H.capture(function _loop2() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38414(scope));
    }, env);
  }

  // F36960
  function make36960(env) {
    return H.capture(function fn36960() {
      return void 0;
    }, env);
  }

  // F36961
  function make36961(env) {
    return H.capture(function fn36961() {
      return void 0;
    }, env);
  }

  // F36962
  function make36962(env) {
    return H.capture(function fn36962() {
      return void 0;
    }, env);
  }

  // F36963
  function make36963(env) {
    return H.capture(function fn36963() {
      return [];
    }, env);
  }

  // F36964
  function make36964(env) {
    return H.capture(function fn36964() {
      return null;
    }, env);
  }

  // F36965
  function make36965(env) {
    return H.capture(function fn36965(arg1, arg2) {
      const get_installedAt = arg2.installedAt;
      const get_installedAt2 = arg1.installedAt;
      return get_installedAt - get_installedAt2;
    }, env);
  }

  // F36966
  function make36966(env) {
    return H.capture(function fn36966() {
      return [];
    }, env);
  }

  // F36967
  function make36967(env) {
    return H.capture(function fn36967() {
      return null;
    }, env);
  }

  // F36968
  function make36968(env) {
    return H.capture(function fn36968(arg1, arg2) {
      const get_installedAt = arg2.installedAt;
      const get_installedAt2 = arg1.installedAt;
      return get_installedAt - get_installedAt2;
    }, env);
  }

  // F36969
  function make36969(env) {
    return H.capture(function fn36969() {
      return void 0;
    }, env);
  }

  // F36970
  function make36970(env) {
    return H.capture(function fn36970() {
      return void 0;
    }, env);
  }

  // F36971
  function make36971(env) {
    return H.capture(function fn36971(arg1) {
      const global_String = H.globalValue("String");
      return global_String(arg1);
    }, env);
  }

  // F38413 · _loop
  function make38413(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31;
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
              if (r0 === r4) { block = 1159; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1122; continue; }
              handler = 1111;
              r2 = r4;
              r1[4] = r4;
              r9 = r1[3];
              r8 = 0;
              if (r8 === r9) { block = 938; continue; }
              r7 = 1;
              if (r7 === r9) { block = 729; continue; }
              if (r4 === r9) { block = 525; continue; }
              if (r6 === r9) { block = 428; continue; }
              r5 = 4;
              if (r5 === r9) { block = 209; continue; }
              if (r3 === r7) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r5 = r1[1];
              r9 = r1[2];
              r10 = r9.p;
              r11 = r10[4];
              r9 = r9[0];
              r23 = r9.name;
              r5 = r5[0];
              r21 = r5.path;
              r5 = globalThis;
              r5 = H.globalValue("HermesInternal");
              r12 = r5.concat;
              r20 = " 校验失败";
              r22 = "/";
              r24 = "";
              r22 = Reflect.apply(r12, r24, [r23, r22, r21, r20]);
              r5 = void 0;
              r23 = "checksum-mismatch";
              r24 = void 0;
              r5 = Reflect.construct(r11, [r23, r22]);
              throw r5;
            case 181:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 200:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 209:
              handler = 1111;
              if (r3 === r7) { block = 419; continue; }
              if (r3 === r4) { block = 400; continue; }
              r5 = r1[1];
              r9 = r0.toLowerCase;
              r9 = Reflect.apply(r9, r0, []);
              r5[4] = r9;
              r9 = r5[4];
              r5 = r5[0];
              r5 = r5.sha256;
              if (!(r9 === r5)) { block = 326; continue; }
              r9 = r1[1];
              r5 = r1[2];
              r11 = r5[9];
              r10 = r9[3];
              r10 = r11 + r10;
              r5[9] = r10;
              r10 = r5[7];
              r9 = r9[0];
              r9 = r9.size;
              r9 = r10 + r9;
              r5[7] = r9;
              r5[8] = r8;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 326:
              handler = 1111;
              r5 = r1[1];
              r9 = r1[2];
              r10 = r9[2];
              r9 = r10.remove;
              r5 = r5[1];
              r10 = Reflect.apply(r9, r10, [r5]);
              r9 = r10.catch;
              r5 = void 0;
              r5 = make38961(r5);
              r9 = Reflect.apply(r9, r10, [r5]);
              r5 = 5;
              r1[3] = r5;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r9;
              return r5;
            case 400:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 419:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 428:
              handler = 1111;
              if (r3 === r7) { block = 516; continue; }
              if (r3 === r4) { block = 497; continue; }
              r5 = r1[1];
              r9 = r1[2];
              r5[3] = r0;
              r10 = r9[2];
              r9 = r10.hash;
              r5 = r5[1];
              r9 = Reflect.apply(r9, r10, [r5]);
              r5 = 4;
              r1[3] = r5;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r9;
              return r5;
            case 497:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 516:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 525:
              handler = 1111;
              if (r3 === r7) { block = 720; continue; }
              if (r3 === r4) { block = 701; continue; }
              r5 = r1[1];
              r9 = r1[2];
              if (r0) { block = 616; continue; }
              r10 = r9.p;
              r17 = r10[28];
              r23 = r9[2];
              r22 = r9[6];
              r21 = r5[0];
              r20 = r9[1];
              r18 = r9[10];
              r24 = void 0;
              r19 = make38960(r5);
              r11 = Reflect.apply(r17, r24, [r23, r22, r21, r20, r19, r18]);
              r1[3] = r6;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 616:
              handler = 1111;
              r11 = r9[9];
              r10 = r5[0];
              r10 = r10.size;
              r10 = r11 + r10;
              r9[9] = r10;
              r11 = r9[7];
              r10 = r5[0];
              r10 = r10.size;
              r10 = r11 + r10;
              r9[7] = r10;
              r9[8] = r8;
              r10 = r9[11];
              r5 = r5[0];
              r9 = r5.path;
              r5 = void 0;
              r5 = Reflect.apply(r10, r5, [r9]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 701:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 720:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 729:
              handler = 1111;
              if (r3 === r7) { block = 929; continue; }
              if (r3 === r4) { block = 910; continue; }
              r5 = r1[1];
              r5[2] = r0;
              r10 = r5[2];
              r9 = null;
              if (!(r10 === r9)) { block = 826; continue; }
              r9 = r1[2];
              r10 = r9.p;
              r13 = r10[35];
              r12 = r9[2];
              r11 = r5[1];
              r9 = r5[0];
              r10 = r9.size;
              r9 = void 0;
              r9 = Reflect.apply(r13, r9, [r12, r11, r10]);
              r1[3] = r4;
              r2 = r7;
              r1[4] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 826:
              handler = 1111;
              r7 = r1[2];
              r10 = r7[9];
              r9 = r5[2];
              r9 = r10 + r9;
              r7[9] = r9;
              r10 = r7[7];
              r9 = r5[0];
              r9 = r9.size;
              r9 = r10 + r9;
              r7[7] = r9;
              r7[8] = r8;
              r8 = r7[11];
              r5 = r5[0];
              r7 = r5.path;
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 910:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 929:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 938:
              handler = 1111;
              r5 = 1;
              if (r3 === r5) { block = 1102; continue; }
              if (r3 === r4) { block = 1083; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(r7);
              r1[1] = r10;
              r12 = r1[0];
              r10[0] = r12;
              r11 = void 0;
              r10[1] = r11;
              r10[2] = r11;
              r10[3] = r11;
              r10[4] = r11;
              r8 = r7.p;
              r14 = r8[12];
              r13 = r7[6];
              r9 = r12.path;
              r9 = Reflect.apply(r14, r11, [r13, r9]);
              r10[1] = r9;
              r10 = r8[32];
              r23 = r7[2];
              r22 = r7[6];
              r7 = r7[1];
              r20 = r7.signal;
              r24 = void 0;
              r21 = r12;
              r7 = Reflect.apply(r10, r24, [r23, r22, r21, r20]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1083:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1102:
              handler = 1111;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1111:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1122:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1157; continue; }
              if (r3 === r4) { block = 1145; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1145:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1157:
              handler = -1;
              throw r0;
            case 1159:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38414 · _loop2
  function make38414(env) {
    return H.capture(function _loop2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1707; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r28 = r2;
              r7 = 3;
              r27 = 0;
              r26 = env.p;
              r25 = void 0;
              r24 = r26.p;
              r5 = 1;
              r23 = globalThis;
              r22 = "-";
              r21 = "bytes=";
              r20 = 4;
              r19 = 6;
              r18 = " 个源都试过）：";
              r17 = " 片下载失败（";
              r16 = " 第 ";
              r15 = "";
              r14 = "download-failed";
              r13 = false;
              r12 = 5;
              r11 = true;
              r10 = 7;
              r9 = "/";
              r8 = " 片大小不对：";
              if (r28 === r7) { block = 1673; continue; }
            case 119:
              handler = 1638;
              r2 = r4;
              r1[5] = r4;
              r28 = r1[4];
              if (r27 === r28) { block = 1423; continue; }
              if (r5 === r28) { block = 1260; continue; }
              if (r4 === r28) { block = 791; continue; }
              if (r7 === r28) { block = 622; continue; }
              if (r20 === r28) { block = 547; continue; }
              if (r12 === r28) { block = 470; continue; }
              if (r19 === r28) { block = 291; continue; }
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r28 = r1[0];
              r30 = r1[1];
              r29 = r30.p;
              r29 = r29[4];
              r31 = r30[2];
              r43 = r31.path;
              r41 = r30[14];
              r39 = r28[10];
              r37 = r28[0];
              r28 = H.globalValue("HermesInternal");
              r28 = r28.concat;
              r44 = r15;
              r42 = r16;
              r40 = r8;
              r38 = r9;
              r42 = Reflect.apply(r28, r44, [r43, r42, r41, r40, r39, r38, r37]);
              r30 = void 0;
              r44 = void 0;
              r43 = r14;
              r28 = Reflect.construct(r29, [r43, r42]);
              throw r28;
            case 263:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 282:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 291:
              handler = 1638;
              if (r3 === r5) { block = 461; continue; }
              if (r3 === r4) { block = 442; continue; }
              r28 = r1[0];
              r28[10] = r0;
              r30 = r28[10];
              r29 = r28[0];
              if (!(r30 === r29)) { block = 377; continue; }
              r29 = r1[1];
              r31 = r28[3];
              r30 = r28[0];
              r30 = r31 + r30;
              r29[9] = r30;
              r30 = r29[4];
              r29 = r29[9];
              r29 = Reflect.apply(r30, r25, [r29]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 377:
              handler = 1638;
              r29 = r1[1];
              r30 = r29[0];
              r29 = r30.remove;
              r28 = r28[1];
              r30 = Reflect.apply(r29, r30, [r28]);
              r29 = r30.catch;
              r28 = make38965(r25);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[4] = r10;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 442:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 461:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 470:
              handler = 1638;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 519; continue; }
              r28 = r1[0];
              r29 = r28[8];
              r29 = r29 + r5;
              r28[8] = r29;
              r29 = r28[8];
              r28 = r28[5];
              r28 = r28.length;
              if (r29 < r28) { block = 1026; continue; }
              block = 890; continue;
            case 519:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 538:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 547:
              handler = 1638;
              if (r3 === r5) { block = 613; continue; }
              if (r3 === r4) { block = 590; continue; }
              r28 = r1[0];
              r29 = r1[1];
              r30 = r29[5];
              r29 = r28[9];
              r30.index = r29;
              r28[6] = r11;
              r1[3] = r27;
              block = 890; continue;
            case 590:
              handler = 1638;
              r1[3] = r27;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 613:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 622:
              handler = 1638;
              r28 = r1[0];
              r29 = r1[1];
              r30 = r1[2];
              r6 = r30;
              r1[3] = r27;
              r28[11] = r30;
              r29 = r29.p;
              r29 = r29[43];
              r28 = r28[11];
              r29 = Reflect.apply(r29, r25, [r28]);
              r28 = r1[0];
              r28 = r28[11];
              if (r29) { block = 789; continue; }
              r29 = H.globalValue("Error");
              r30 = r28 instanceof r29;
              r29 = r1[0];
              if (r30) { block = 707; continue; }
              r31 = H.globalValue("String");
              r30 = r29[11];
              r31 = Reflect.apply(r31, r25, [r30]);
              block = 716; continue;
            case 707:
              handler = 1638;
              r29 = r29[11];
              r31 = r29.message;
            case 716:
              handler = 1638;
              r29 = r1[0];
              r30 = r1[1];
              r29[7] = r31;
              r31 = r30[0];
              r30 = r31.remove;
              r29 = r29[1];
              r31 = Reflect.apply(r30, r31, [r29]);
              r30 = r31.catch;
              r29 = make38964(r25);
              r30 = Reflect.apply(r30, r31, [r29]);
              r1[4] = r12;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r29 = {value: null, done: false};
              r29.value = r30;
              return r29;
            case 789:
              handler = 1638;
              throw r28;
            case 791:
              handler = 1638;
              if (r3 === r5) { block = 1251; continue; }
              if (r3 === r4) { block = 1232; continue; }
              r28 = r1[0];
              r29 = r1[1];
              r30 = r29[9];
              r28[3] = r30;
              r32 = r29[14];
              r30 = r29.p;
              r31 = r30[5];
              r31 = r32 * r31;
              r28[4] = r31;
              r30 = r30[27];
              r29 = r29[2];
              r29 = Reflect.apply(r30, r25, [r29]);
              r28[5] = r29;
              r28[6] = r13;
              r28[7] = r15;
              r28[8] = r27;
              r29 = r28[8];
              r28 = r28[5];
              r28 = r28.length;
              if (r29 < r28) { block = 1026; continue; }
            case 890:
              handler = 1638;
              r28 = r1[0];
              r31 = r28[6];
              r29 = r1[1];
              r30 = r29.p;
              if (r31) { block = 981; continue; }
              r32 = r30[4];
              r31 = r29[2];
              r43 = r31.path;
              r41 = r29[14];
              r31 = r28[5];
              r39 = r31.length;
              r37 = r28[7];
              r31 = H.globalValue("HermesInternal");
              r31 = r31.concat;
              r44 = r15;
              r42 = r16;
              r40 = r17;
              r38 = r18;
              r42 = Reflect.apply(r31, r44, [r43, r42, r41, r40, r39, r38, r37]);
              r33 = void 0;
              r44 = void 0;
              r43 = r14;
              r31 = Reflect.construct(r32, [r43, r42]);
              throw r31;
            case 981:
              handler = 1638;
              r30 = r30[37];
              r29 = r29[0];
              r28 = r28[1];
              r29 = Reflect.apply(r30, r25, [r29, r28]);
              r1[4] = r19;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1026:
              handler = 1638;
              r29 = r1[0];
              r28 = r1[1];
              r28 = r28[5];
              r30 = r28.index;
              r28 = r29[8];
              r30 = r30 + r28;
              r28 = r29[5];
              r28 = r28.length;
              r28 = r30 % r28;
              r29[9] = r28;
              r28 = r1[0];
              r29 = r1[1];
              r1[3] = r5;
              r32 = r29[0];
              r31 = r32.download;
              r30 = {url: null, headers: null, destPath: null, method: "GET", idleTimeoutMs: 15000, totalTimeoutMs: 1800000, maxAttempts: 1, maxBytes: null, rangeResume: false, keepPartialOnError: true};
              r34 = r28[5];
              r33 = r28[9];
              r33 = r34[r33];
              r30.url = r33;
              r33 = {Range: null};
              r36 = r28[4];
              r35 = r28[4];
              r34 = r28[0];
              r34 = r35 + r34;
              r35 = H.globalValue("HermesInternal");
              r35 = r35.concat;
              r34 = r34 - r5;
              r34 = Reflect.apply(r35, r21, [r36, r22, r34]);
              r33.Range = r34;
              r30.headers = r33;
              r33 = r28[1];
              r30.destPath = r33;
              r33 = r28[0];
              r30.maxBytes = r33;
              r29 = r29[3];
              r29 = r29.signal;
              r28 = make38963(r28);
              r29 = Reflect.apply(r31, r32, [r30, r28, r29]);
              r1[4] = r20;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1232:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1251:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1260:
              handler = 1638;
              if (r3 === r5) { block = 1414; continue; }
              if (r3 === r4) { block = 1395; continue; }
              r28 = r1[0];
              r28[2] = r0;
              r30 = r28[2];
              r29 = r28[0];
              if (r30 === r29) { block = 1359; continue; }
              r29 = r1[1];
              r30 = r29[0];
              r29 = r30.remove;
              r28 = r28[1];
              r30 = Reflect.apply(r29, r30, [r28]);
              r29 = r30.catch;
              r28 = make38962(r25);
              r29 = Reflect.apply(r29, r30, [r28]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1359:
              handler = 1638;
              r28 = r1[1];
              r29 = r28[4];
              r28 = r28[9];
              r28 = Reflect.apply(r29, r25, [r28]);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: 1, done: true};
              return r28;
            case 1395:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1414:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1423:
              handler = 1638;
              if (r3 === r5) { block = 1629; continue; }
              if (r3 === r4) { block = 1610; continue; }
              r1[1] = r26;
              r28 = H.scope(r26);
              r1[0] = r28;
              r28[0] = r25;
              r28[1] = r25;
              r28[2] = r25;
              r28[3] = r25;
              r28[4] = r25;
              r28[5] = r25;
              r28[6] = r25;
              r28[7] = r25;
              r28[8] = r25;
              r28[9] = r25;
              r28[10] = r25;
              r31 = r24[10];
              r29 = r26[2];
              r30 = r29.size;
              r29 = r26[14];
              r29 = Reflect.apply(r31, r25, [r30, r29]);
              r28[0] = r29;
              r32 = r24[34];
              r31 = r26[1];
              r29 = r26[2];
              r30 = r29.path;
              r29 = r26[14];
              r30 = Reflect.apply(r32, r25, [r31, r30, r29]);
              r28[1] = r30;
              r29 = r26[12];
              r28 = r29.push;
              r28 = Reflect.apply(r28, r29, [r30]);
              r29 = r24[37];
              r28 = r26[0];
              r29 = Reflect.apply(r29, r25, [r28, r30]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r28 = {value: null, done: false};
              r28.value = r29;
              return r28;
            case 1610:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r28 = {value: null, done: true};
              r28.value = r0;
              return r28;
            case 1629:
              handler = 1638;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 1638:
              handler = -1;
              r28 = caught;
              r6 = r28;
              r1[2] = r28;
              r28 = r1[3];
              if (r27 === r28) { block = 1664; continue; }
              r1[4] = r7;
              block = 119; continue;
            case 1664:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 1673:
              handler = -1;
              if (r3 === r5) { block = 1705; continue; }
              if (r3 === r4) { block = 1693; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1693:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1705:
              handler = -1;
              throw r0;
            case 1707:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r43 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r43);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38960
  function make38960(env) {
    return H.capture(function fn38960(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env.p;
      r1 = arg1;
      r4[8] = r1;
      r1 = r4[11];
      r2 = env;
      r2 = r2[0];
      r5 = r2.path;
      if (!(typeof r1 === "function")) {
        r8 = "Trying to call a non-function";
        r1 = H.invalid(r8);
      }
      r3 = r4[1];
      r2 = r3.onProgress;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {name: null, version: null, file: null, receivedBytes: null, totalBytes: null};
        r6 = r4[0];
        r7 = r6.name;
        r1.name = r7;
        r6 = r6.version;
        r1.version = r6;
        r1.file = r5;
        r6 = r4[7];
        r5 = r4[8];
        r5 = r6 + r5;
        r1.receivedBytes = r5;
        r4 = r4[4];
        r1.totalBytes = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F38961
  function make38961(env) {
    return H.capture(function fn38961() {
      return void 0;
    }, env);
  }

  // F38962
  function make38962(env) {
    return H.capture(function fn38962() {
      return void 0;
    }, env);
  }

  // F38963
  function make38963(env) {
    return H.capture(function fn38963(arg1) {
      const get_p = env.p;
      const value = get_p[4];
      const value2 = env[3];
      const global_Math = H.globalValue("Math");
      const get_min = global_Math.min;
      const value3 = env[0];
      const value4 = Reflect.apply(get_min, global_Math, [arg1, value3]);
      const value5 = value2 + value4;
      return value(value5);
    }, env);
  }

  // F38964
  function make38964(env) {
    return H.capture(function fn38964() {
      return void 0;
    }, env);
  }

  // F38965
  function make38965(env) {
    return H.capture(function fn38965() {
      return void 0;
    }, env);
  }

  return make1879(void 0);
};
