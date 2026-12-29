// Metro 2129 · imageMimeFromName
module.exports = function(H) {
  // F2130
  function make2130(env) {
    return H.capture(function module2129(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_imageMimeFromName = make14986(scope);
      scope[5] = fn_imageMimeFromName;
      const fn_isSupportedTextFile = make14988(scope);
      scope[7] = fn_isSupportedTextFile;
      const fn_attachmentText = make14989(scope);
      scope[8] = fn_attachmentText;
      scope[9] = make14991(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachmentText = fn_attachmentText;
      exports.buildUserContentParts = make14990(scope);
      exports.imageMimeFromName = fn_imageMimeFromName;
      exports.isSupportedTextFile = fn_isSupportedTextFile;
      exports.videoMimeFromName = make14987(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", heic: "image/heic", heif: "image/heif"};
      scope[3] = value5;
      const global_Set = H.globalValue("Set");
      const value6 = ["txt", "text", "md", "markdown", "json", "jsonl", "csv", "tsv", "log", "yaml", "yml", "toml", "ini", "conf", "js", "jsx", "ts", "tsx", "mjs", "cjs", "py", "rs", "go", "java", "kt", "swift", "c", "h", "cpp", "hpp", "cs", "rb", "php", "sh", "bash", "zsh", "sql", "html", "htm", "css", "scss", "xml", "svg", "vue", "svelte"];
      const value7 = Reflect.construct(global_Set, [value6]);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      const value9 = {mp4: "video/mp4", m4v: "video/x-m4v", mov: "video/quicktime", webm: "video/webm", avi: "video/x-msvideo", "3gp": "video/3gpp"};
      scope[6] = value9;
      return void 0;
    }, env);
  }

  // F14986 · imageMimeFromName
  function make14986(env) {
    return H.capture(function imageMimeFromName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r3 = r2[3];
      r4 = r5.slice;
      r6 = r5.lastIndexOf;
      r2 = ".";
      r2 = Reflect.apply(r6, r5, [r2]);
      r0 = 1;
      r2 = r2 + r0;
      r4 = Reflect.apply(r4, r5, [r2]);
      r2 = r4.toLowerCase;
      r2 = Reflect.apply(r2, r4, []);
      r2 = r3[r2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = "image/jpeg";
      }
      return r2;
    }, env);
  }

  // F14987 · videoMimeFromName
  function make14987(env) {
    return H.capture(function videoMimeFromName(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r2 = env;
      r3 = r2[6];
      r4 = r5.slice;
      r6 = r5.lastIndexOf;
      r2 = ".";
      r2 = Reflect.apply(r6, r5, [r2]);
      r0 = 1;
      r2 = r2 + r0;
      r4 = Reflect.apply(r4, r5, [r2]);
      r2 = r4.toLowerCase;
      r2 = Reflect.apply(r2, r4, []);
      r2 = r3[r2];
      r1 = null;
      if (!(!(r2 == r1))) {
        r2 = "video/mp4";
      }
      return r2;
    }, env);
  }

  // F14988 · isSupportedTextFile
  function make14988(env) {
    return H.capture(function isSupportedTextFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = r2.toLowerCase;
      r4 = Reflect.apply(r1, r2, []);
      r1 = env;
      r3 = r1[4];
      r2 = r3.has;
      r5 = r4.slice;
      r6 = r4.lastIndexOf;
      r1 = ".";
      r1 = Reflect.apply(r6, r4, [r1]);
      r0 = 1;
      r1 = r1 + r0;
      r1 = Reflect.apply(r5, r4, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r3 = new RegExp("^(dockerfile|makefile|gemfile|\\.gitignore|\\.env(?:\\.[\\w-]+)?)$", "");
        r2 = r3.test;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F14989 · attachmentText
  function make14989(env) {
    return H.capture(function attachmentText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r3 = r4.toLowerCase;
      r6 = Reflect.apply(r3, r4, []);
      r5 = r2[4];
      r4 = r5.has;
      r7 = r6.slice;
      r8 = r6.lastIndexOf;
      r3 = ".";
      r3 = Reflect.apply(r8, r6, [r3]);
      r0 = 1;
      r3 = r3 + r0;
      r3 = Reflect.apply(r7, r6, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      if (!(r3)) {
        r5 = new RegExp("^(dockerfile|makefile|gemfile|\\.gitignore|\\.env(?:\\.[\\w-]+)?)$", "");
        r4 = r5.test;
        r3 = Reflect.apply(r4, r5, [r6]);
      }
      if (!(r3)) {
        r3 = globalThis;
        r5 = H.globalValue("Error");
        r4 = void 0;
        r10 = "attachment-unsupported";
        r11 = r4;
        r3 = Reflect.construct(r5, [r10]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r4 = arg2;
      r5 = r2[0];
      r2 = r2[1];
      r3 = r2[2];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r3 = r3.strFromU8;
      r2 = r2[3];
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = r2.base64ToBytes;
      r2 = Reflect.apply(r2, r1, [r4]);
      r5 = Reflect.apply(r3, r1, [r2]);
      r4 = r5.replace;
      r3 = "";
      r2 = new RegExp("^\\uFEFF", "");
      r2 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r2.includes;
      r3 = "\u0000";
      r3 = Reflect.apply(r4, r2, [r3]);
      if (!(r3)) {
        r4 = r2.includes;
        r3 = "�";
        r3 = Reflect.apply(r4, r2, [r3]);
        if (!(r3)) {
          return r2;
        }
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r10 = "attachment-unsupported";
      r11 = r3;
      r2 = Reflect.construct(r4, [r10]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F14990 · buildUserContentParts
  function make14990(env) {
    return H.capture(function buildUserContentParts(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F14991 · _buildUserContentParts
  function make14991(env) {
    return H.capture(function _buildUserContentParts() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make25623(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F25623
  function make25623(env) {
    return H.capture(function fn25623(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make33276(scope));
    }, env);
  }

  // F33276 · ?anon_0_
  function make33276(env) {
    return H.capture(function fn33276(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, step;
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
              if (r0 === r4) { block = 1183; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r5 = 1;
              r22 = 0;
              r21 = "\n\n";
              r20 = void 0;
              r19 = globalThis;
              r18 = "missing path";
              r17 = "attachment-unsupported";
              r16 = env.p;
              r15 = "attachment-read";
              r14 = ";base64,";
              r13 = "data:";
              r12 = "]";
              r11 = "\n[/";
              r10 = "]\n";
              r9 = "[";
              r8 = "image";
              if (r23 === r7) { block = 1149; continue; }
            case 113:
              handler = 1101;
              r2 = r4;
              r1[10] = r4;
              r23 = r1[9];
              if (r22 === r23) { block = 496; continue; }
              if (r5 === r23) { block = 476; continue; }
              if (r4 === r23) { block = 446; continue; }
              if (r3 === r5) { block = 437; continue; }
              if (r3 === r4) { block = 407; continue; }
              r23 = r1[5];
              r23[4] = r0;
              r1[8] = r5;
              r23 = r23[3];
              r23 = r23.kind;
              if (r23 === r8) { block = 279; continue; }
              r23 = r1[5];
              r26 = r1[6];
              r25 = r23[2];
              r24 = r25.push;
              r27 = r23[3];
              r28 = r27.name;
              r29 = r26[8];
              r26 = r23[3];
              r27 = r26.name;
              r26 = r23[4];
              r33 = Reflect.apply(r29, r20, [r27, r26]);
              r23 = r23[3];
              r31 = r23.name;
              r23 = H.globalValue("HermesInternal");
              r23 = r23.concat;
              r36 = r9;
              r35 = r28;
              r34 = r10;
              r32 = r11;
              r30 = r12;
              r23 = Reflect.apply(r23, r36, [r35, r34, r33, r32, r31, r30]);
              r23 = Reflect.apply(r24, r25, [r23]);
              block = 398; continue;
            case 279:
              handler = 1101;
              r27 = r1[5];
              r23 = r27[4];
              if (r23) { block = 316; continue; }
              r23 = H.globalValue("Error");
              r24 = void 0;
              r36 = r24;
              r35 = r15;
              r23 = Reflect.construct(r23, [r35]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 316:
              handler = 1101;
              r28 = r1[6];
              r25 = r27[1];
              r24 = r25.push;
              r23 = {type: "image_url", image_url: null};
              r26 = {url: null};
              r29 = r28[5];
              r28 = r27[3];
              r28 = r28.name;
              r29 = Reflect.apply(r29, r20, [r28]);
              r28 = r27[4];
              r27 = H.globalValue("HermesInternal");
              r27 = r27.concat;
              r27 = Reflect.apply(r27, r13, [r29, r14, r28]);
              r26.url = r27;
              r23.image_url = r26;
              r23 = Reflect.apply(r24, r25, [r23]);
            case 398:
              handler = 1101;
              r1[8] = r22;
              block = 604; continue;
            case 407:
              handler = 1101;
              r1[8] = r22;
              r23 = r1[3];
              H.close(r23, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 437:
              handler = 1101;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 446:
              handler = 1101;
              r1[8] = r5;
              r23 = H.globalValue("Error");
              r24 = void 0;
              r36 = r24;
              r35 = r15;
              r23 = Reflect.construct(r23, [r35]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 476:
              handler = 1101;
              r23 = r1[7];
              r6 = r23;
              r1[8] = r22;
              r24 = r1[3];
              H.close(r24, true);
              throw r23;
            case 496:
              handler = 1101;
              if (r3 === r5) { block = 1092; continue; }
              if (r3 === r4) { block = 1073; continue; }
              r1[6] = r16;
              r25 = H.scope(null);
              r1[5] = r25;
              r26 = r1[0];
              r23 = r1[1];
              r24 = r1[2];
              r25[0] = r24;
              r25[3] = r20;
              r25[4] = r20;
              r27 = {type: "text", text: null};
              r27.text = r26;
              r24 = [];
              r24[0] = r27;
              r25[1] = r24;
              r24 = [];
              r24[0] = r26;
              r25[2] = r24;
              r1[4] = r23;
              r24 = r23;
              r23 = H.begin(r24);
              r1[4] = r24;
              r1[3] = r23;
            case 604:
              handler = 1101;
              r24 = r1[4];
              r23 = r1[3];
              step = H.next(r23); if (step) { r24 = step.value; } else { r23 = r24 = void 0; };
              r1[3] = r23;
              if (r23 === r20) { block = 1010; continue; }
              r23 = r1[5];
              r1[8] = r5;
              r23[3] = r24;
              r23 = r23[3];
              r24 = r23.kind;
              r23 = "video";
              if (r24 === r23) { block = 945; continue; }
              r23 = r1[5];
              r23 = r23[3];
              r24 = r23.kind;
              r23 = "file";
              if (!(r24 === r23)) { block = 735; continue; }
              r23 = r1[5];
              r24 = r1[6];
              r24 = r24[7];
              r23 = r23[3];
              r23 = r23.name;
              r23 = Reflect.apply(r24, r20, [r23]);
              if (r23) { block = 735; continue; }
              r23 = H.globalValue("Error");
              r24 = void 0;
              r36 = r24;
              r35 = r17;
              r23 = Reflect.construct(r23, [r35]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 735:
              handler = 1101;
              r23 = r1[5];
              r23 = r23[3];
              r23 = r23.kind;
              if (!(r23 === r8)) { block = 846; continue; }
              r23 = r1[5];
              r23 = r23[3];
              r23 = r23.path;
              if (r23) { block = 846; continue; }
              r23 = r1[5];
              r23 = r23[3];
              r23 = r23.remoteUrl;
              if (!r23) { block = 846; continue; }
              r27 = r1[5];
              r25 = r27[1];
              r24 = r25.push;
              r23 = {type: "image_url", image_url: null};
              r26 = {url: null};
              r27 = r27[3];
              r27 = r27.remoteUrl;
              r26.url = r27;
              r23.image_url = r26;
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[8] = r22;
              block = 604; continue;
            case 846:
              handler = 1101;
              r23 = r1[5];
              r23[4] = r20;
              r1[8] = r4;
              r23 = r23[3];
              r23 = r23.path;
              if (r23) { block = 896; continue; }
              r23 = H.globalValue("Error");
              r24 = void 0;
              r36 = r24;
              r35 = r18;
              r23 = Reflect.construct(r23, [r35]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 896:
              handler = 1101;
              r23 = r1[5];
              r24 = r23[0];
              r23 = r23[3];
              r23 = r23.path;
              r24 = Reflect.apply(r24, r20, [r23]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 945:
              handler = 1101;
              r23 = r1[5];
              r25 = r23[2];
              r24 = r25.push;
              r23 = r23[3];
              r28 = r23.name;
              r23 = H.globalValue("HermesInternal");
              r27 = r23.concat;
              r26 = "]（本机视频文件，内容未随消息发送给模型）";
              r23 = "[视频附件：";
              r23 = Reflect.apply(r27, r23, [r28, r26]);
              r23 = Reflect.apply(r24, r25, [r23]);
              r1[8] = r22;
              block = 604; continue;
            case 1010:
              handler = 1101;
              r23 = r1[5];
              r25 = r23[1];
              r24 = {type: "text", text: null};
              r27 = r23[2];
              r26 = r27.join;
              r26 = Reflect.apply(r26, r27, [r21]);
              r24.text = r26;
              r25[r22] = r24;
              r24 = r23[1];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r24;
              return r23;
            case 1073:
              handler = 1101;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1092:
              handler = 1101;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1101:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[7] = r23;
              r23 = r1[8];
              if (r22 === r23) { block = 1140; continue; }
              if (r5 === r23) { block = 1131; continue; }
              r1[9] = r4;
              block = 113; continue;
            case 1131:
              handler = -1;
              r1[9] = r5;
              block = 113; continue;
            case 1140:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1149:
              handler = -1;
              if (r3 === r5) { block = 1181; continue; }
              if (r3 === r4) { block = 1169; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1169:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1181:
              handler = -1;
              throw r0;
            case 1183:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r35 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r35);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2130(void 0);
};
