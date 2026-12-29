// Metro 2711 · isCodeFile
module.exports = function(H) {
  // F2712
  function make2712(env) {
    return H.capture(function module2711(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isCodeFile = make18009(scope);
      scope[6] = fn_isCodeFile;
      const fn_codeLanguageOf = make18010(void 0);
      scope[7] = fn_codeLanguageOf;
      scope[8] = make18011(void 0);
      scope[9] = make18012(void 0);
      scope[10] = make18013(scope);
      scope[11] = make18014(scope);
      scope[12] = make18015(scope);
      scope[13] = make18016(scope);
      scope[14] = make18017(scope);
      scope[15] = make18018(void 0);
      scope[16] = make18020(scope);
      scope[17] = make18021(scope);
      scope[18] = make18022(scope);
      scope[19] = make18023(scope);
      scope[20] = make18025(scope);
      scope[21] = make18027(scope);
      scope[22] = make18029(scope);
      scope[23] = make18032(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.canSharePanelFile = make18030(scope);
      exports.codeLanguageOf = fn_codeLanguageOf;
      exports.extensionOf = make18008(void 0);
      exports.isCodeFile = fn_isCodeFile;
      exports.openPanelFile = make18024(scope);
      exports.panelCanOpen = make18019(scope);
      exports.panelPreviewMode = make18033(void 0);
      exports.previewPanelFile = make18026(scope);
      exports.savePanelFile = make18028(scope);
      exports.sharePanelFile = make18031(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = make18034(scope);
      const global_Set = H.globalValue("Set");
      const value5 = ["txt", "text", "log", "md", "markdown", "rst", "adoc", "csv", "tsv", "ini", "conf", "cfg", "env", "properties", "lock", "plist", "patch", "diff", "tex", "json", "jsonc", "json5", "yaml", "yml", "toml", "xml", "svg", "gradle", "pro", "html", "htm", "xhtml", "css", "scss", "less", "vue", "svelte", "astro", "js", "jsx", "mjs", "cjs", "ts", "tsx", "mts", "cts", "py", "rb", "php", "go", "rs", "java", "kt", "kts", "swift", "m", "mm", "c", "h", "cc", "cpp", "hpp", "cs", "scala", "lua", "pl", "r", "dart", "ex", "exs", "erl", "hs", "clj", "zig", "sql", "sh", "bash", "zsh", "fish", "ps1", "bat", "cmd", "make", "mk", "cmake", "dockerfile", "gitignore"];
      const value6 = Reflect.construct(global_Set, [value5]);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[4] = value7;
      const global_Set2 = H.globalValue("Set");
      const value8 = ["dockerfile", "makefile", "cmakelists.txt", "procfile", "gemfile", "rakefile", ".gitignore", ".gitattributes", ".dockerignore", ".npmrc", ".nvmrc", ".editorconfig", ".env", ".env.local", ".env.example"];
      const value9 = Reflect.construct(global_Set2, [value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[5] = value10;
      return void 0;
    }, env);
  }

  // F18008 · extensionOf
  function make18008(env) {
    return H.capture(function extensionOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r3 = r4.lastIndexOf;
      r2 = ".";
      r2 = Reflect.apply(r3, r4, [r2]);
      r0 = 0;
      if (!(r2 <= r0)) {
        r3 = r4.length;
        r0 = 1;
        r1 = r3 - r0;
        if (!(r2 === r1)) {
          r3 = r4.slice;
          r2 = r2 + r0;
          r3 = Reflect.apply(r3, r4, [r2]);
          r2 = r3.toLowerCase;
          r2 = Reflect.apply(r2, r3, []);
          return r2;
        }
      }
      r2 = "";
      return r2;
    }, env);
  }

  // F18009 · isCodeFile
  function make18009(env) {
    return H.capture(function isCodeFile(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r4 = r6.lastIndexOf;
            r3 = ".";
            r3 = Reflect.apply(r4, r6, [r3]);
            r0 = 0;
            r2 = r3 <= r0;
            r4 = "";
            r7 = r4;
            if (r2) { block = 78; continue; }
            r5 = r6.length;
            r0 = 1;
            r1 = r5 - r0;
            r7 = r4;
            if (r3 === r1) { block = 78; continue; }
            r5 = r6.slice;
            r3 = r3 + r0;
            r5 = Reflect.apply(r5, r6, [r3]);
            r3 = r5.toLowerCase;
            r7 = Reflect.apply(r3, r5, []);
          case 78:
            r3 = env;
            if (r7 === r4) { block = 102; continue; }
            r5 = r3[4];
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (r4) { block = 127; continue; }
          case 102:
            r5 = r3[5];
            r4 = r5.has;
            r3 = r6.toLowerCase;
            r3 = Reflect.apply(r3, r6, []);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
          case 127:
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  // F18010 · codeLanguageOf
  function make18010(env) {
    return H.capture(function codeLanguageOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r4 = r6.lastIndexOf;
      r3 = ".";
      r5 = Reflect.apply(r4, r6, [r3]);
      r0 = 0;
      r2 = r5 <= r0;
      r4 = "";
      r3 = r4;
      if (!(r2)) {
        r7 = r6.length;
        r0 = 1;
        r1 = r7 - r0;
        r3 = r4;
        if (!(r5 === r1)) {
          r7 = r6.slice;
          r5 = r5 + r0;
          r7 = Reflect.apply(r7, r6, [r5]);
          r5 = r7.toLowerCase;
          r3 = Reflect.apply(r5, r7, []);
        }
      }
      if (!(!(r3 === r4))) {
        r5 = r6.toLowerCase;
        r6 = Reflect.apply(r5, r6, []);
        r5 = "dockerfile";
        if (!(!(r6 === r5))) {
          r4 = r5;
        }
        return r4;
      }
      return r3;
    }, env);
  }

  // F18011 · presentationOf
  function make18011(env) {
    return H.capture(function presentationOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r6 = r2.modified;
      r1 = null;
      if (!(!(r6 == r1))) {
        r6 = 0;
      }
      r5 = r2.size;
      if (!(!(r5 == r1))) {
        r5 = 0;
      }
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = ":";
      r2 = "panel:";
      r2 = Reflect.apply(r4, r2, [r6, r3, r5]);
      return r2;
    }, env);
  }

  // F18012 · identityOf
  function make18012(env) {
    return H.capture(function identityOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.sessionId;
      if (!(r2)) {
        r4 = r1.deviceId;
        r0 = null;
        if (!(!(r4 == r0))) {
          r4 = "";
        }
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r3 = r2.concat;
        r2 = "device:";
        r2 = Reflect.apply(r3, r2, [r4]);
        return r2;
      }
      r3 = r1.sessionId;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "session:";
      r1 = Reflect.apply(r2, r1, [r3]);
      return r1;
    }, env);
  }

  // F18013 · fetchPanelSource
  function make18013(env) {
    return H.capture(function fetchPanelSource(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F18014 · _fetchPanelSource
  function make18014(env) {
    return H.capture(function _fetchPanelSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28570(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F18015 · fetchPanelPreview
  function make18015(env) {
    return H.capture(function fetchPanelPreview(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F18016 · _fetchPanelPreview
  function make18016(env) {
    return H.capture(function _fetchPanelPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28571(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F18017 · assetFetcherFor
  function make18017(env) {
    return H.capture(function assetFetcherFor(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const scope2 = H.scope(scope);
      const value = env[2];
      const get_default = value.default;
      const value2 = make34866(scope2);
      const value3 = get_default(value2);
      scope2[0] = value3;
      return make34867(scope2);
    }, env);
  }

  // F18018 · openableKind
  function make18018(env) {
    return H.capture(function openableKind(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r2 = "archive";
      r0 = r3 !== r2;
      if (r0) {
        r2 = "other";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F18019 · panelCanOpen
  function make18019(env) {
    return H.capture(function panelCanOpen(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r10 = r4.name;
            r6 = r10.lastIndexOf;
            r5 = ".";
            r5 = Reflect.apply(r6, r10, [r5]);
            r0 = 0;
            r2 = r5 <= r0;
            r6 = "";
            r8 = r6;
            if (r2) { block = 83; continue; }
            r7 = r10.length;
            r0 = 1;
            r1 = r7 - r0;
            r8 = r6;
            if (r5 === r1) { block = 83; continue; }
            r7 = r10.slice;
            r5 = r5 + r0;
            r7 = Reflect.apply(r7, r10, [r5]);
            r5 = r7.toLowerCase;
            r8 = Reflect.apply(r5, r7, []);
          case 83:
            r5 = env;
            if (r8 === r6) { block = 109; continue; }
            r7 = r5[4];
            r6 = r7.has;
            r7 = Reflect.apply(r6, r7, [r8]);
            r6 = true;
            if (r7) { block = 132; continue; }
          case 109:
            r9 = r5[5];
            r8 = r9.has;
            r7 = r10.toLowerCase;
            r7 = Reflect.apply(r7, r10, []);
            r6 = Reflect.apply(r8, r9, [r7]);
          case 132:
            if (r6) { block = 191; continue; }
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[6];
            r2 = void 0;
            r5 = Reflect.apply(r6, r2, [r5]);
            r5 = r5.deliverableKindOf;
            r4 = r4.name;
            r5 = Reflect.apply(r5, r2, [r4]);
            r4 = "archive";
            r2 = r5 !== r4;
            if (!r2) { block = 189; continue; }
            r4 = "other";
            r2 = r5 !== r4;
          case 189:
            return r2;
          case 191:
            r2 = true;
            return r2;
        }
      }
    }, env);
  }

  // F18020 · openCodeViewer
  function make18020(env) {
    return H.capture(function openCodeViewer(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F18021 · _openCodeViewer
  function make18021(env) {
    return H.capture(function _openCodeViewer() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28572(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F18022 · openAsDocument
  function make18022(env) {
    return H.capture(function openAsDocument(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[19];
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

  // F18023 · _openAsDocument
  function make18023(env) {
    return H.capture(function _openAsDocument() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28573(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[19] = r2;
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

  // F18024 · openPanelFile
  function make18024(env) {
    return H.capture(function openPanelFile(arg1, arg2) {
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

  // F18025 · _openPanelFile
  function make18025(env) {
    return H.capture(function _openPanelFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28574(r4);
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

  // F18026 · previewPanelFile
  function make18026(env) {
    return H.capture(function previewPanelFile(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[21];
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

  // F18027 · _previewPanelFile
  function make18027(env) {
    return H.capture(function _previewPanelFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28575(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[21] = r2;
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

  // F18028 · savePanelFile
  function make18028(env) {
    return H.capture(function savePanelFile(arg1, arg2) {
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

  // F18029 · _savePanelFile
  function make18029(env) {
    return H.capture(function _savePanelFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28576(r4);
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

  // F18030 · canSharePanelFile
  function make18030(env) {
    return H.capture(function canSharePanelFile() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_canShareFileToOtherApp = value4.canShareFileToOtherApp;
      return get_canShareFileToOtherApp();
    }, env);
  }

  // F18031 · sharePanelFile
  function make18031(env) {
    return H.capture(function sharePanelFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[23];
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

  // F18032 · _sharePanelFile
  function make18032(env) {
    return H.capture(function _sharePanelFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28577(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[23] = r2;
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

  // F18033 · panelPreviewMode
  function make18033(env) {
    return H.capture(function panelPreviewMode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = arg1;
      r4 = r6.lastIndexOf;
      r3 = ".";
      r3 = Reflect.apply(r4, r6, [r3]);
      r0 = 0;
      r2 = r3 <= r0;
      r5 = "";
      r4 = r5;
      if (!(r2)) {
        r7 = r6.length;
        r0 = 1;
        r1 = r7 - r0;
        r4 = r5;
        if (!(r3 === r1)) {
          r5 = r6.slice;
          r3 = r3 + r0;
          r5 = Reflect.apply(r5, r6, [r3]);
          r3 = r5.toLowerCase;
          r4 = Reflect.apply(r3, r5, []);
        }
      }
      r3 = "md";
      if (!(r4 === r3)) {
        r3 = "markdown";
        if (!(r4 === r3)) {
          r3 = "html";
          if (!(r4 === r3)) {
            r3 = "htm";
            if (!(r4 === r3)) {
              r3 = "xhtml";
              if (!(r4 === r3)) {
                r3 = "svg";
                if (!(r4 === r3)) {
                  r2 = null;
                  return r2;
                }
              }
            }
          }
          r3 = "web";
          return r3;
        }
      }
      r3 = "code";
      return r3;
    }, env);
  }

  // F18034 · sourcePanelText
  function make18034(env) {
    return H.capture(function sourcePanelText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[3];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[4];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F28570
  function make28570(env) {
    return H.capture(function fn28570(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = arguments[4];
      scope[4] = value;
      scope[7] = 0;
      scope[8] = 0;
      const value2 = H.generator(make34864(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F28571
  function make28571(env) {
    return H.capture(function fn28571(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = 0;
      return H.generator(make34865(scope));
    }, env);
  }

  // F28572
  function make28572(env) {
    return H.capture(function fn28572(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[6] = 0;
      scope[7] = 0;
      return H.generator(make34868(scope));
    }, env);
  }

  // F28573
  function make28573(env) {
    return H.capture(function fn28573(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make34869(scope));
    }, env);
  }

  // F28574
  function make28574(env) {
    return H.capture(function fn28574(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      scope[6] = 0;
      scope[7] = 0;
      const value3 = H.generator(make34870(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F28575
  function make28575(env) {
    return H.capture(function fn28575(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      scope[10] = 0;
      scope[11] = 0;
      const value2 = H.generator(make34871(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F28576
  function make28576(env) {
    return H.capture(function fn28576(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      scope[5] = 0;
      scope[6] = 0;
      const value2 = H.generator(make34872(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F28577
  function make28577(env) {
    return H.capture(function fn28577(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make34873(scope));
    }, env);
  }

  // F34864 · ?anon_0_
  function make34864(env) {
    return H.capture(function fn34864(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 478; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 441; continue; }
              handler = 430;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 299; continue; }
              r5 = 1;
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 271; continue; }
              r5 = r1[5];
              r9 = r1[6];
              r8 = r9[0];
              r7 = r9[1];
              r10 = r7[5];
              r15 = void 0;
              r10 = Reflect.apply(r8, r15, [r10]);
              r14 = r10.fetchDeliverableFile;
              r10 = r5[0];
              r13 = r10.api;
              r11 = r9[9];
              r10 = r5[0];
              r24 = Reflect.apply(r11, r15, [r10]);
              r11 = {presentation: null, path: null, name: null, kind: null};
              r16 = r9[8];
              r10 = r5[1];
              r10 = Reflect.apply(r16, r15, [r10]);
              r11.presentation = r10;
              r10 = r5[1];
              r10 = r10.path;
              r11.path = r10;
              r10 = r5[1];
              r10 = r10.name;
              r11.name = r10;
              r10 = r5[2];
              r11.kind = r10;
              r22 = r5[3];
              r21 = r9[3];
              r7 = r7[5];
              r7 = Reflect.apply(r8, r15, [r7]);
              r8 = r7.hostFileRoute;
              r7 = r5[0];
              r7 = r7.sessionId;
              r19 = Reflect.apply(r8, r15, [r7]);
              r17 = r5[4];
              r20 = make37762(r15);
              r26 = void 0;
              r25 = r13;
              r23 = r11;
              r18 = void 0;
              r7 = Reflect.apply(r14, r26, [r25, r24, r23, r22, r21, r20, r19, r18, r17]);
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 271:
              handler = 430;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 290:
              handler = 430;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 299:
              handler = 430;
              r5 = 1;
              if (r3 === r5) { block = 421; continue; }
              if (r3 === r4) { block = 402; continue; }
              r7 = env.p;
              r1[6] = r7;
              r8 = H.scope(null);
              r1[5] = r8;
              r9 = void 0;
              r8[4] = r9;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              r8[1] = r7;
              r7 = r1[2];
              r8[2] = r7;
              r7 = r1[3];
              r8[3] = r7;
              r7 = r1[4];
              if (!(r7 === r9)) { block = 375; continue; }
              r7 = false;
            case 375:
              handler = 430;
              r8[4] = r7;
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 402:
              handler = 430;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 421:
              handler = 430;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 430:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 441:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 464; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 464:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 476:
              handler = -1;
              throw r0;
            case 478:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34865 · ?anon_0_
  function make34865(env) {
    return H.capture(function fn34865(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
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
              if (r0 === r4) { block = 307; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 270; continue; }
              handler = 259;
              r2 = r4;
              r1[4] = r4;
              r5 = 1;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 231; continue; }
              r8 = env.p;
              r5 = r1[0];
              r17 = r1[1];
              r16 = r1[2];
              r22 = r1[3];
              r15 = r8[0];
              r7 = r8[1];
              r9 = r7[5];
              r13 = void 0;
              r9 = Reflect.apply(r15, r13, [r9]);
              r12 = r9.fetchDeliverablePreview;
              r11 = r5.api;
              r9 = r8[9];
              r24 = Reflect.apply(r9, r13, [r5]);
              r9 = {presentation: null, path: null, name: null, kind: null};
              r18 = r8[8];
              r18 = Reflect.apply(r18, r13, [r17]);
              r9.presentation = r18;
              r18 = r17.path;
              r9.path = r18;
              r17 = r17.name;
              r9.name = r17;
              r9.kind = r16;
              r21 = r8[3];
              r7 = r7[5];
              r7 = Reflect.apply(r15, r13, [r7]);
              r7 = r7.hostFileRoute;
              r5 = r5.sessionId;
              r19 = Reflect.apply(r7, r13, [r5]);
              r20 = make37763(r13);
              r26 = void 0;
              r25 = r11;
              r23 = r9;
              r7 = Reflect.apply(r12, r26, [r25, r24, r23, r22, r21, r20, r19]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 231:
              handler = 259;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 250:
              handler = 259;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 259:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 270:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 293; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 293:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 305:
              handler = -1;
              throw r0;
            case 307:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r25 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r25);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34866
  function make34866(env) {
    return H.capture(function fn34866(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg3;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37764(scope));
    }, env);
  }

  // F34867
  function make34867(env) {
    return H.capture(function fn34867(arg1, arg2, arg3) {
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

  // F34868 · ?anon_0_
  function make34868(env) {
    return H.capture(function fn34868(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 616; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 579; continue; }
              handler = 568;
              r2 = r4;
              r1[7] = r4;
              r5 = r1[6];
              r7 = 0;
              if (r7 === r5) { block = 412; continue; }
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 384; continue; }
              r5 = r1[4];
              r5[4] = r0;
              r5 = r5[4];
              r5 = r5.length;
              if (r5 === r7) { block = 340; continue; }
              r9 = r1[4];
              r10 = r1[5];
              r7 = r10[0];
              r5 = r10[1];
              r5 = r5[7];
              r8 = void 0;
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.utf8Text;
              r5 = r9[4];
              r5 = Reflect.apply(r7, r8, [r5]);
              r9[5] = r5;
              r7 = r10[0];
              r5 = r10[1];
              r5 = r5[8];
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.openFileViewer;
              r5 = {type: "code", title: null, text: null, lang: null, truncated: null, compare: null};
              r11 = r9[1];
              r5.title = r11;
              r11 = r9[5];
              r11 = r11.text;
              r5.text = r11;
              r11 = r10[7];
              r10 = r9[1];
              r10 = Reflect.apply(r11, r8, [r10]);
              r5.lang = r10;
              r9 = r9[5];
              r9 = r9.truncated;
              if (r9) { block = 267; continue; }
              r10 = r1[4];
              r10 = r10[3];
              r10 = r10.preview;
              r11 = null;
              r12 = r10 == r11;
              r11 = void 0;
              if (r12) { block = 261; continue; }
              r11 = r10.truncated;
            case 261:
              handler = 568;
              r10 = true;
              r9 = r11 === r10;
            case 267:
              handler = 568;
              r10 = r1[4];
              r5.truncated = r9;
              r9 = {api: null, path: null};
              r11 = r10[0];
              r11 = r11.api;
              r9.api = r11;
              r10 = r10[2];
              r9.path = r10;
              r5.compare = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {type: "opened"};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 340:
              handler = 568;
              r5 = r1[5];
              r7 = globalThis;
              r8 = H.globalValue("Error");
              r9 = r5[3];
              r7 = "svc.file.noBytes";
              r5 = void 0;
              r13 = Reflect.apply(r9, r5, [r7]);
              r7 = void 0;
              r14 = r7;
              r5 = Reflect.construct(r8, [r13]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 384:
              handler = 568;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 403:
              handler = 568;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 412:
              handler = 568;
              r5 = 1;
              if (r3 === r5) { block = 559; continue; }
              if (r3 === r4) { block = 540; continue; }
              r7 = env.p;
              r1[5] = r7;
              r10 = H.scope(null);
              r1[4] = r10;
              r8 = r1[0];
              r10[0] = r8;
              r8 = r1[1];
              r10[1] = r8;
              r8 = r1[2];
              r10[2] = r8;
              r9 = r1[3];
              r10[3] = r9;
              r8 = void 0;
              r10[4] = r8;
              r10[5] = r8;
              r10 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r7 = Reflect.apply(r10, r8, [r7]);
              r7 = r7.readDeliverableBytes;
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 540:
              handler = 568;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 559:
              handler = 568;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 568:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 579:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 614; continue; }
              if (r3 === r4) { block = 602; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 602:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 614:
              handler = -1;
              throw r0;
            case 616:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F34869 · ?anon_0_
  function make34869(env) {
    return H.capture(function fn34869(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 535; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 498; continue; }
              handler = 487;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 282; continue; }
              r5 = 1;
              if (r3 === r5) { block = 273; continue; }
              if (r3 === r4) { block = 254; continue; }
              r5 = r1[4];
              r5[2] = r0;
              r5 = r5[2];
              r7 = r5.type;
              r5 = "image";
              if (r7 === r5) { block = 195; continue; }
              r5 = r1[4];
              r5 = r5[2];
              r7 = r5.type;
              r5 = "unsupported";
              if (r7 === r5) { block = 151; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {type: "opened"};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 151:
              handler = 487;
              r5 = r1[4];
              r7 = globalThis;
              r8 = H.globalValue("Error");
              r9 = r5[1];
              r7 = "svc.file.cannotOpen";
              r5 = void 0;
              r20 = Reflect.apply(r9, r5, [r7]);
              r7 = void 0;
              r21 = r7;
              r5 = Reflect.construct(r8, [r20]);
              r5 = H.isObject(r5) ? r5 : r7;
              throw r5;
            case 195:
              handler = 487;
              r5 = r1[4];
              r7 = {type: "image", uri: null, title: null};
              r8 = r5[2];
              r8 = r8.uri;
              r7.uri = r8;
              r5 = r5[0];
              r5 = r5.name;
              r7.title = r5;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 254:
              handler = 487;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 273:
              handler = 487;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 282:
              handler = 487;
              r5 = 1;
              if (r3 === r5) { block = 478; continue; }
              if (r3 === r4) { block = 459; continue; }
              r8 = env.p;
              r9 = H.scope(null);
              r1[4] = r9;
              r7 = r1[0];
              r15 = r1[1];
              r9[0] = r15;
              r19 = r1[2];
              r12 = r1[3];
              r9[1] = r12;
              r11 = void 0;
              r9[2] = r11;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.openDeliverableFile;
              r9 = {name: null, kind: "text", path: null, presentation: null};
              r14 = r15.name;
              r9.name = r14;
              r14 = r15.path;
              r9.path = r14;
              r14 = r8[8];
              r14 = Reflect.apply(r14, r11, [r15]);
              r9.presentation = r14;
              r8 = r8[14];
              r17 = Reflect.apply(r8, r11, [r7]);
              r16 = r7.api;
              r21 = void 0;
              r20 = r9;
              r18 = r12;
              r7 = Reflect.apply(r10, r21, [r20, r19, r18, r17, r16]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 459:
              handler = 487;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 478:
              handler = 487;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 487:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 498:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 533; continue; }
              if (r3 === r4) { block = 521; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 521:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 533:
              handler = -1;
              throw r0;
            case 535:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F34870 · ?anon_0_
  function make34870(env) {
    return H.capture(function fn34870(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1771; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1734; continue; }
              handler = 1723;
              r2 = r4;
              r1[7] = r4;
              r8 = r1[6];
              r5 = 0;
              if (r5 === r8) { block = 1546; continue; }
              r7 = 1;
              if (r7 === r8) { block = 447; continue; }
              if (r4 === r8) { block = 398; continue; }
              if (r6 === r8) { block = 349; continue; }
              r5 = 4;
              if (r5 === r8) { block = 313; continue; }
              if (r3 === r7) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r5 = r1[4];
              r5[11] = r0;
              r5 = r5[11];
              r8 = r5.type;
              r5 = "image";
              if (r8 === r5) { block = 226; continue; }
              r5 = r1[4];
              r5 = r5[11];
              r8 = r5.type;
              r5 = "unsupported";
              if (r8 === r5) { block = 182; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r8 = {type: "opened"};
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 182:
              handler = 1723;
              r5 = r1[4];
              r8 = globalThis;
              r9 = H.globalValue("Error");
              r10 = r5[3];
              r8 = "svc.file.cannotOpen";
              r5 = void 0;
              r22 = Reflect.apply(r10, r5, [r8]);
              r8 = void 0;
              r23 = r8;
              r5 = Reflect.construct(r9, [r22]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            case 226:
              handler = 1723;
              r5 = r1[4];
              r8 = {type: "image", uri: null, title: null};
              r9 = r5[11];
              r9 = r9.uri;
              r8.uri = r9;
              r5 = r5[1];
              r5 = r5.name;
              r8.title = r5;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 285:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 304:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 313:
              handler = 1723;
              if (r3 === r7) { block = 340; continue; }
              if (!(r3 === r4)) { block = 357; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 340:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 349:
              handler = 1723;
              if (r3 === r7) { block = 389; continue; }
              if (r3 === r4) { block = 370; continue; }
            case 357:
              handler = 1723;
              r9 = r1[4];
              r9[9] = r0;
              block = 1095; continue;
            case 370:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 389:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 398:
              handler = 1723;
              if (r3 === r7) { block = 438; continue; }
              if (r3 === r4) { block = 419; continue; }
              r5 = r1[4];
              r5[9] = r0;
              block = 1075; continue;
            case 419:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 438:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 447:
              handler = 1723;
              if (r3 === r7) { block = 1537; continue; }
              if (r3 === r4) { block = 1518; continue; }
              r5 = r1[4];
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r14 = void 0;
              r8 = Reflect.apply(r10, r14, [r8]);
              r10 = r8.deliverableKindOf;
              r8 = r5[1];
              r8 = r8.name;
              r8 = Reflect.apply(r10, r14, [r8]);
              r5[4] = r8;
              r11 = new RegExp("\\.(md|markdown)$", "iu");
              r10 = r11.test;
              r8 = r5[1];
              r8 = r8.name;
              r8 = Reflect.apply(r10, r11, [r8]);
              r5[5] = r8;
              r5 = r5[5];
              r8 = !r5;
              if (r5) { block = 607; continue; }
              r5 = r1[4];
              r10 = r1[5];
              r10 = r10[6];
              r5 = r5[1];
              r5 = r5.name;
              r5 = Reflect.apply(r10, r14, [r5]);
              if (r5) { block = 604; continue; }
              r10 = r1[4];
              r11 = r10[4];
              r10 = "text";
              r5 = r11 === r10;
            case 604:
              handler = 1723;
              r8 = r5;
            case 607:
              handler = 1723;
              r5 = r1[4];
              r5[6] = r8;
              r8 = r5[6];
              if (r8) { block = 684; continue; }
              r8 = r1[5];
              r8 = r8[15];
              r5 = r5[4];
              r5 = Reflect.apply(r8, r14, [r5]);
              if (r5) { block = 684; continue; }
              r5 = r1[4];
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r8 = r5[3];
              r5 = "svc.file.cannotOpen";
              r22 = Reflect.apply(r8, r14, [r5]);
              r8 = void 0;
              r23 = r8;
              r5 = Reflect.construct(r10, [r22]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            case 684:
              handler = 1723;
              r5 = r1[4];
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r14, [r8]);
              r13 = r8.deliverableTooLargeError;
              r22 = r5[4];
              r8 = r5[1];
              r21 = r8.size;
              r20 = r5[3];
              r19 = "open";
              r23 = void 0;
              r8 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r5[7] = r8;
              r8 = r5[7];
              r5 = r1[4];
              if (r8) { block = 1512; continue; }
              r8 = r1[5];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[9];
              r8 = Reflect.apply(r10, r14, [r8]);
              r11 = r8.deliverableOpenPlanOf;
              r10 = r5[4];
              r8 = r5[1];
              r8 = r8.size;
              r8 = Reflect.apply(r11, r14, [r10, r8]);
              r5[8] = r8;
              r8 = null;
              r5[9] = r8;
              r8 = r5[6];
              if (r8) { block = 1075; continue; }
              r8 = r1[4];
              r8 = r8[8];
              r10 = r8.mode;
              r8 = "pdf-range";
              if (!(r10 === r8)) { block = 1075; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r10 = r16[0];
              r8 = r16[1];
              r8 = r8[5];
              r8 = Reflect.apply(r10, r14, [r8]);
              r13 = r8.openPdfRangePreview;
              r8 = r15[0];
              r12 = r8.api;
              r10 = r16[9];
              r8 = r15[0];
              r21 = Reflect.apply(r10, r14, [r8]);
              r10 = {presentation: null, path: null, name: null, kind: null};
              r17 = r16[8];
              r8 = r15[1];
              r8 = Reflect.apply(r17, r14, [r8]);
              r10.presentation = r8;
              r8 = r15[1];
              r8 = r8.path;
              r10.path = r8;
              r8 = r15[1];
              r8 = r8.name;
              r10.name = r8;
              r8 = r15[4];
              r10.kind = r8;
              r8 = {text: null, onProgress: null, route: null};
              r17 = r15[3];
              r8.text = r17;
              r17 = r15[2];
              r8.onProgress = r17;
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r14, [r16]);
              r16 = r16.hostFileRoute;
              r15 = r15[0];
              r15 = r15.sessionId;
              r15 = Reflect.apply(r16, r14, [r15]);
              r8.route = r15;
              r23 = void 0;
              r22 = r12;
              r20 = r10;
              r19 = r8;
              r10 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r1[6] = r4;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r10;
              return r8;
            case 1075:
              handler = 1723;
              r8 = r1[4];
              r11 = r8[9];
              r10 = null;
              r9 = r8;
              if (r11 === r10) { block = 1352; continue; }
            case 1095:
              handler = 1723;
              r10 = r9[5];
              if (r10) { block = 1303; continue; }
              r10 = make37766(r9);
              r9[10] = r10;
              r10 = r9[6];
              if (r10) { block = 1259; continue; }
              r10 = r1[5];
              r12 = r10[0];
              r11 = r10[1];
              r11 = r11[5];
              r14 = void 0;
              r11 = Reflect.apply(r12, r14, [r11]);
              r13 = r11.openDeliverableFile;
              r12 = {name: null, kind: null, path: null, presentation: null};
              r11 = r9[1];
              r11 = r11.name;
              r12.name = r11;
              r11 = r9[4];
              r12.kind = r11;
              r11 = r9[1];
              r11 = r11.path;
              r12.path = r11;
              r11 = r10[8];
              r10 = r9[1];
              r10 = Reflect.apply(r11, r14, [r10]);
              r12.presentation = r10;
              r11 = r9[9];
              r10 = r9[3];
              r11 = Reflect.apply(r13, r14, [r12, r11, r10]);
              r10 = 5;
              r1[6] = r10;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 1259:
              handler = 1723;
              r13 = r9[10];
              r10 = r9[1];
              r12 = r10.name;
              r11 = r9[9];
              r10 = void 0;
              r11 = Reflect.apply(r13, r10, [r12, r11]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r11;
              return r10;
            case 1303:
              handler = 1723;
              r10 = r1[5];
              r14 = r10[18];
              r22 = r9[0];
              r21 = r9[1];
              r20 = r9[9];
              r19 = r9[3];
              r23 = void 0;
              r10 = Reflect.apply(r14, r23, [r22, r21, r20, r19]);
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r9 = {value: null, done: true};
              r9.value = r10;
              return r9;
            case 1352:
              handler = 1723;
              r9 = r8[6];
              if (r9) { block = 1448; continue; }
              r8 = r8[8];
              r8 = r8.rangeBytes;
              r14 = void 0;
              if (!(r8 === r14)) { block = 1448; continue; }
              r8 = r1[4];
              r9 = r1[5];
              r13 = r9[10];
              r22 = r8[0];
              r21 = r8[1];
              r20 = r8[4];
              r19 = r8[2];
              r15 = r8[4];
              r8 = "image";
              r18 = r15 === r8;
              r23 = void 0;
              r9 = Reflect.apply(r13, r23, [r22, r21, r20, r19, r18]);
              r1[6] = r6;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 1448:
              handler = 1723;
              r8 = r1[4];
              r9 = r1[5];
              r13 = r9[12];
              r22 = r8[0];
              r21 = r8[1];
              r20 = r8[4];
              r19 = r8[2];
              r23 = void 0;
              r8 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r9 = 4;
              r1[6] = r9;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1512:
              handler = 1723;
              r5 = r5[7];
              throw r5;
            case 1518:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1537:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1546:
              handler = 1723;
              r5 = 1;
              if (r3 === r5) { block = 1714; continue; }
              if (r3 === r4) { block = 1695; continue; }
              r10 = env.p;
              r1[5] = r10;
              r8 = H.scope(r10);
              r1[4] = r8;
              r7 = void 0;
              r8[2] = r7;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 1620; continue; }
              r9 = make37765(r7);
            case 1620:
              handler = 1723;
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 1636; continue; }
              r9 = r10[3];
            case 1636:
              handler = 1723;
              r8[3] = r9;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1695:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1714:
              handler = 1723;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 1723:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 1734:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1769; continue; }
              if (r3 === r4) { block = 1757; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1757:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1769:
              handler = -1;
              throw r0;
            case 1771:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34871 · ?anon_0_
  function make34871(env) {
    return H.capture(function fn34871(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1262; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1225; continue; }
              handler = 1214;
              r2 = r4;
              r1[11] = r4;
              r8 = r1[10];
              r5 = 0;
              if (r5 === r8) { block = 1058; continue; }
              r7 = 1;
              if (r7 === r8) { block = 569; continue; }
              if (r4 === r8) { block = 481; continue; }
              if (r6 === r8) { block = 426; continue; }
              r5 = 4;
              if (r5 === r8) { block = 217; continue; }
              if (r3 === r7) { block = 208; continue; }
              if (r3 === r4) { block = 189; continue; }
              r5 = r1[7];
              r5[10] = r0;
              r5 = r5[10];
              r8 = r5.type;
              r5 = "unsupported";
              if (r8 === r5) { block = 145; continue; }
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 145:
              handler = 1214;
              r5 = r1[7];
              r8 = globalThis;
              r9 = H.globalValue("Error");
              r10 = r5[3];
              r8 = "svc.file.cannotOpen";
              r5 = void 0;
              r19 = Reflect.apply(r10, r5, [r8]);
              r8 = void 0;
              r20 = r8;
              r5 = Reflect.construct(r9, [r19]);
              r5 = H.isObject(r5) ? r5 : r8;
              throw r5;
            case 189:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 208:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 217:
              handler = 1214;
              if (r3 === r7) { block = 417; continue; }
              if (r3 === r4) { block = 398; continue; }
              r5 = r1[7];
              r8 = r1[6];
              r5[9] = r0;
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r9.openDeliverableFile;
              r11 = {name: null, kind: null, path: null, presentation: null};
              r9 = r5[1];
              r9 = r9.name;
              r11.name = r9;
              r9 = r5[7];
              r11.kind = r9;
              r9 = r5[1];
              r9 = r9.path;
              r11.path = r9;
              r10 = r8[8];
              r9 = r5[1];
              r9 = Reflect.apply(r10, r13, [r9]);
              r11.presentation = r9;
              r18 = r5[9];
              r17 = r5[3];
              r14 = r8[14];
              r8 = r5[0];
              r16 = Reflect.apply(r14, r13, [r8]);
              r5 = r5[0];
              r15 = r5.api;
              r20 = void 0;
              r19 = r11;
              r8 = Reflect.apply(r12, r20, [r19, r18, r17, r16, r15]);
              r5 = 5;
              r1[10] = r5;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 398:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 417:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 426:
              handler = 1214;
              if (r3 === r7) { block = 472; continue; }
              if (r3 === r4) { block = 453; continue; }
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 453:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 472:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 481:
              handler = 1214;
              if (r3 === r7) { block = 560; continue; }
              if (r3 === r4) { block = 541; continue; }
              r17 = r1[4];
              r18 = r1[5];
              r19 = r1[9];
              r8 = r1[8];
              r20 = void 0;
              r16 = r0;
              r8 = Reflect.apply(r8, r20, [r19, r18, r17, r16]);
              r1[10] = r6;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 541:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 560:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 569:
              handler = 1214;
              if (r3 === r7) { block = 1049; continue; }
              if (r3 === r4) { block = 1030; continue; }
              r5 = r1[7];
              r9 = r5[2];
              r8 = "code";
              if (r9 === r8) { block = 812; continue; }
              r8 = r1[6];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r14 = void 0;
              r8 = Reflect.apply(r9, r14, [r8]);
              r9 = r8.deliverableKindOf;
              r8 = r5[1];
              r8 = r8.name;
              r8 = Reflect.apply(r9, r14, [r8]);
              r5[6] = r8;
              r9 = r5[6];
              r10 = "web";
              r8 = "svg";
              if (!(r9 === r8)) { block = 668; continue; }
              r10 = r8;
            case 668:
              handler = 1214;
              r8 = r1[7];
              r9 = r1[6];
              r8[7] = r10;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[5];
              r9 = Reflect.apply(r10, r14, [r9]);
              r13 = r9.deliverableTooLargeError;
              r19 = r8[7];
              r9 = r8[1];
              r18 = r9.size;
              r17 = r8[3];
              r16 = "open";
              r20 = void 0;
              r9 = Reflect.apply(r13, r20, [r19, r18, r17, r16]);
              r8[8] = r9;
              r9 = r8[8];
              r8 = r1[7];
              if (r9) { block = 806; continue; }
              r9 = r1[6];
              r13 = r9[10];
              r19 = r8[0];
              r18 = r8[1];
              r17 = r8[7];
              r16 = make37768(r14);
              r20 = void 0;
              r10 = Reflect.apply(r13, r20, [r19, r18, r17, r16]);
              r9 = 4;
              r1[10] = r9;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 806:
              handler = 1214;
              r8 = r8[8];
              throw r8;
            case 812:
              handler = 1214;
              r8 = r1[6];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r10 = r9.deliverableKindOf;
              r9 = r5[1];
              r9 = r9.name;
              r9 = Reflect.apply(r10, r13, [r9]);
              r5[4] = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r8 = Reflect.apply(r9, r13, [r8]);
              r12 = r8.deliverableTooLargeError;
              r19 = r5[4];
              r8 = r5[1];
              r18 = r8.size;
              r17 = r5[3];
              r16 = "open";
              r20 = void 0;
              r8 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
              r5[5] = r8;
              r8 = r5[5];
              r5 = r1[7];
              if (r8) { block = 1024; continue; }
              r8 = r1[6];
              r9 = r8[16];
              r1[8] = r9;
              r9 = r5[0];
              r1[9] = r9;
              r9 = r5[1];
              r9 = r9.name;
              r1[5] = r9;
              r9 = r5[1];
              r9 = r9.path;
              r1[4] = r9;
              r12 = r8[12];
              r19 = r5[0];
              r18 = r5[1];
              r17 = r5[4];
              r16 = make37767(r13);
              r20 = void 0;
              r8 = Reflect.apply(r12, r20, [r19, r18, r17, r16]);
              r1[10] = r4;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1024:
              handler = 1214;
              r5 = r5[5];
              throw r5;
            case 1030:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1049:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 1058:
              handler = 1214;
              r5 = 1;
              if (r3 === r5) { block = 1205; continue; }
              if (r3 === r4) { block = 1186; continue; }
              r10 = env.p;
              r1[6] = r10;
              r8 = H.scope(null);
              r1[7] = r8;
              r7 = void 0;
              r8[3] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 1131; continue; }
              r9 = r10[3];
            case 1131:
              handler = 1214;
              r8[3] = r9;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r1[10] = r5;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1186:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1205:
              handler = 1214;
              r2 = r6;
              r1[11] = r6;
              throw r0;
            case 1214:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[11] = r6;
              throw r5;
            case 1225:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1260; continue; }
              if (r3 === r4) { block = 1248; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1248:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1260:
              handler = -1;
              throw r0;
            case 1262:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34872 · ?anon_0_
  function make34872(env) {
    return H.capture(function fn34872(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 618; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 581; continue; }
              handler = 570;
              r2 = r4;
              r1[6] = r4;
              r5 = r1[5];
              r7 = 0;
              if (r7 === r5) { block = 445; continue; }
              r7 = 1;
              if (r7 === r5) { block = 195; continue; }
              if (r3 === r7) { block = 186; continue; }
              if (r3 === r4) { block = 167; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r5[4] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[5];
              r11 = void 0;
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.saveDeliverableFile;
              r9 = {name: null};
              r8 = r5[1];
              r8 = r8.name;
              r9.name = r8;
              r8 = r5[4];
              r5 = r5[2];
              r8 = Reflect.apply(r10, r11, [r9, r8, r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r8;
              return r5;
            case 167:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 186:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 195:
              handler = 570;
              if (r3 === r7) { block = 436; continue; }
              if (r3 === r4) { block = 417; continue; }
              r5 = r1[3];
              r8 = r1[4];
              r10 = r8[0];
              r9 = r8[1];
              r9 = r9[5];
              r13 = void 0;
              r9 = Reflect.apply(r10, r13, [r9]);
              r12 = r9.deliverableTooLargeError;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r13, [r8]);
              r9 = r8.deliverableKindOf;
              r8 = r5[1];
              r8 = r8.name;
              r17 = Reflect.apply(r9, r13, [r8]);
              r8 = r5[1];
              r16 = r8.size;
              r15 = r5[2];
              r14 = "save";
              r18 = void 0;
              r8 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
              r5[3] = r8;
              r8 = r5[3];
              r5 = r1[3];
              if (r8) { block = 411; continue; }
              r8 = r1[4];
              r12 = r8[10];
              r11 = r5[0];
              r16 = r5[1];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r13, [r8]);
              r9 = r8.deliverableKindOf;
              r8 = r5[1];
              r8 = r8.name;
              r15 = Reflect.apply(r9, r13, [r8]);
              r14 = make37769(r13);
              r18 = void 0;
              r17 = r11;
              r8 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
              r1[5] = r4;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 411:
              handler = 570;
              r5 = r5[3];
              throw r5;
            case 417:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 436:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 445:
              handler = 570;
              r5 = 1;
              if (r3 === r5) { block = 561; continue; }
              if (r3 === r4) { block = 542; continue; }
              r10 = env.p;
              r1[4] = r10;
              r8 = H.scope(null);
              r1[3] = r8;
              r7 = void 0;
              r8[2] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              if (!(r9 === r7)) { block = 507; continue; }
              r9 = r10[3];
            case 507:
              handler = 570;
              r8[2] = r9;
              r8[3] = r7;
              r8[4] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 542:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 561:
              handler = 570;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 570:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 581:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 616; continue; }
              if (r3 === r4) { block = 604; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 604:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 616:
              handler = -1;
              throw r0;
            case 618:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F34873 · ?anon_0_
  function make34873(env) {
    return H.capture(function fn34873(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 534; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 497; continue; }
              handler = 486;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 245; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 121:
              handler = 486;
              if (r3 === r5) { block = 236; continue; }
              if (r3 === r4) { block = 217; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[1] = r0;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.shareFileToOtherApp;
              r8 = r7[1];
              r8 = r8.uri;
              r7 = r7[0];
              r7 = r7.name;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 217:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 236:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 245:
              handler = 486;
              r7 = 1;
              if (r3 === r7) { block = 477; continue; }
              if (r3 === r4) { block = 458; continue; }
              r8 = env.p;
              r1[3] = r8;
              r5 = H.scope(null);
              r1[2] = r5;
              r13 = r1[0];
              r12 = r1[1];
              r5[0] = r12;
              r11 = void 0;
              r5[1] = r11;
              r9 = r8[0];
              r5 = r8[1];
              r5 = r5[5];
              r5 = Reflect.apply(r9, r11, [r5]);
              r15 = r5.deliverableTooLargeError;
              r9 = r8[0];
              r5 = r8[1];
              r5 = r5[6];
              r5 = Reflect.apply(r9, r11, [r5]);
              r9 = r5.deliverableKindOf;
              r5 = r12.name;
              r19 = Reflect.apply(r9, r11, [r5]);
              r18 = r12.size;
              r17 = r8[3];
              r16 = "share";
              r20 = void 0;
              r5 = Reflect.apply(r15, r20, [r19, r18, r17, r16]);
              if (r5) { block = 456; continue; }
              r10 = r8[10];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r8 = Reflect.apply(r9, r11, [r8]);
              r9 = r8.deliverableKindOf;
              r8 = r12.name;
              r17 = Reflect.apply(r9, r11, [r8]);
              r16 = make37770(r11);
              r20 = void 0;
              r19 = r13;
              r18 = r12;
              r8 = Reflect.apply(r10, r20, [r19, r18, r17, r16]);
              r1[4] = r7;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 456:
              handler = 486;
              throw r5;
            case 458:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 477:
              handler = 486;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 486:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 497:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 532; continue; }
              if (r3 === r4) { block = 520; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 520:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 532:
              handler = -1;
              throw r0;
            case 534:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37762
  function make37762(env) {
    return H.capture(function fn37762() {
      return void 0;
    }, env);
  }

  // F37763
  function make37763(env) {
    return H.capture(function fn37763() {
      return void 0;
    }, env);
  }

  // F37764 · ?anon_0_
  function make37764(env) {
    return H.capture(function fn37764(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 370; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 333; continue; }
              handler = 322;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.bytes;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 322;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 322;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 131:
              handler = 322;
              r5 = 1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 294; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[2] = r8;
              r21 = r1[0];
              r17 = r1[1];
              r13 = void 0;
              r8[0] = r13;
              r9 = r7.p.p;
              r16 = r9[0];
              r8 = r9[1];
              r10 = r8[5];
              r10 = Reflect.apply(r16, r13, [r10]);
              r12 = r10.downloadDeliverableFile;
              r7 = r7.p;
              r7 = r7[0];
              r11 = r7.api;
              r10 = r9[9];
              r22 = Reflect.apply(r10, r13, [r7]);
              r19 = r9[3];
              r8 = r8[5];
              r8 = Reflect.apply(r16, r13, [r8]);
              r8 = r8.hostFileRoute;
              r7 = r7.sessionId;
              r18 = Reflect.apply(r8, r13, [r7]);
              r20 = make38691(r13);
              r24 = void 0;
              r23 = r11;
              r7 = Reflect.apply(r12, r24, [r23, r22, r21, r20, r19, r18, r17]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 294:
              handler = 322;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 313:
              handler = 322;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 322:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 333:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 368; continue; }
              if (r3 === r4) { block = 356; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 356:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 368:
              handler = -1;
              throw r0;
            case 370:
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

  // F37765 · onProgress
  function make37765(env) {
    return H.capture(function onProgress() {
      return void 0;
    }, env);
  }

  // F37766 · openAsCode
  function make37766(env) {
    return H.capture(function openAsCode(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[16];
      const value2 = env[0];
      const value3 = env[1];
      const get_path = value3.path;
      return value(value2, arg1, get_path, arg2);
    }, env);
  }

  // F37767
  function make37767(env) {
    return H.capture(function fn37767() {
      return void 0;
    }, env);
  }

  // F37768
  function make37768(env) {
    return H.capture(function fn37768() {
      return void 0;
    }, env);
  }

  // F37769
  function make37769(env) {
    return H.capture(function fn37769() {
      return void 0;
    }, env);
  }

  // F37770
  function make37770(env) {
    return H.capture(function fn37770() {
      return void 0;
    }, env);
  }

  // F38691
  function make38691(env) {
    return H.capture(function fn38691() {
      return void 0;
    }, env);
  }

  return make2712(void 0);
};
