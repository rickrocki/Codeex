// Metro 1548 · capturePreviewSource
module.exports = function(H) {
  // F1549
  function make1549(env) {
    return H.capture(function module1548(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[16] = make11232(scope);
      scope[17] = make11233(scope);
      scope[18] = make11234(scope);
      const fn_capturePreviewSource = make11235(scope);
      scope[23] = fn_capturePreviewSource;
      const fn_getPreviewSource = make11236(scope);
      scope[24] = fn_getPreviewSource;
      scope[25] = make11238(scope);
      scope[27] = make11244(scope);
      scope[28] = make11245(scope);
      const fn_previewUrls = make11246(scope);
      scope[29] = fn_previewUrls;
      scope[30] = make11247(scope);
      scope[31] = make11249(scope);
      scope[32] = make11250(void 0);
      scope[33] = make11252(void 0);
      scope[34] = make11253(scope);
      scope[35] = make11255(scope);
      scope[36] = make11257(scope);
      scope[37] = make11259(scope);
      scope[38] = make11260(scope);
      scope[39] = make11261(scope);
      scope[40] = make11263(scope);
      const fn_stopPreview = make11266(scope);
      scope[41] = fn_stopPreview;
      scope[42] = make11267(scope);
      scope[43] = make11269(scope);
      scope[44] = make11270(scope);
      scope[45] = make11272(scope);
      scope[46] = make11273(void 0);
      scope[50] = make11276(scope);
      scope[51] = make11277(void 0);
      scope[52] = make11278(void 0);
      scope[53] = make11279(scope);
      const fn_parsePreviewTarget = make11280(scope);
      scope[54] = fn_parsePreviewTarget;
      scope[56] = make11282(scope);
      const fn_previewPortOfUrl = make11285(scope);
      scope[57] = fn_previewPortOfUrl;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_PREVIEW_PORTS = void 0;
      exports.adoptPageAddress = make11287(scope);
      exports.capturePreviewSource = fn_capturePreviewSource;
      exports.clearHostWebAssetCache = make11268(scope);
      exports.closePreviewPort = make11262(scope);
      exports.configurePreviewRoutes = make11241(scope);
      exports.configurePreviewSource = make11240(scope);
      exports.getPreviewSnapshot = make11242(scope);
      exports.getPreviewSource = fn_getPreviewSource;
      exports.hidePreview = make11265(scope);
      exports.isHostWebForSession = make11239(scope);
      exports.isPreviewForSource = make11237(scope);
      exports.isPreviewSupported = make11231(scope);
      exports.isPreviewUrl = make11281(scope);
      exports.mountPreviewPort = make11256(scope);
      exports.openExternalUrl = make11284(scope);
      exports.openHostWeb = make11258(scope);
      exports.openPreview = make11254(scope);
      exports.originalPreviewUrl = make11286(scope);
      exports.parseBrowserAddress = make11283(scope);
      exports.parsePreviewTarget = fn_parsePreviewTarget;
      exports.planPreviewPorts = make11251(scope);
      exports.previewPortOfUrl = fn_previewPortOfUrl;
      exports.previewShimTable = make11274(scope);
      exports.previewUrls = fn_previewUrls;
      exports.primaryPreviewTarget = make11275(scope);
      exports.probePreview = make11248(scope);
      exports.showPreview = make11264(scope);
      exports.sourcePreviewText = void 0;
      exports.stopPreview = fn_stopPreview;
      exports.subscribePreview = make11243(scope);
      exports.syncPreview = make11271(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      exports.MAX_PREVIEW_PORTS = 4;
      scope[4] = 4;
      const fn_previewNative = make11230(scope);
      const value6 = fn_previewNative();
      scope[5] = value6;
      const fn_sourcePreviewText = make11288(scope);
      scope[6] = fn_sourcePreviewText;
      exports.sourcePreviewText = fn_sourcePreviewText;
      const value7 = {kind: "preview", visible: false, phase: "closed", port: 0, ports: null, url: null, message: null};
      const value8 = [];
      value7.ports = value8;
      scope[7] = value7;
      scope[8] = value7;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[9] = value10;
      const global_Map = H.globalValue("Map");
      const value11 = Reflect.construct(global_Map, []);
      const value12 = H.isObject(value11) ? value11 : void 0;
      scope[10] = value12;
      scope[11] = 0;
      scope[12] = 0;
      scope[13] = 0;
      scope[14] = 0;
      scope[15] = null;
      scope[19] = null;
      scope[20] = null;
      scope[21] = null;
      scope[22] = null;
      scope[26] = null;
      const global_Set2 = H.globalValue("Set");
      const value13 = ["localhost", "127.0.0.1", "::1", "0.0.0.0", "::"];
      const value14 = Reflect.construct(global_Set2, [value13]);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[47] = value15;
      const value16 = ["localhost", "test", "local", "internal", "lan", "home.arpa"];
      scope[48] = value16;
      const value17 = new RegExp("^(?:([a-z][a-z0-9+.-]*):\\/\\/)?(\\[[^\\]]+\\]|[^/:?#\\s]+)(?::(\\d{1,5}))?(\\/[^\\s]*)?$", "i");
      scope[49] = value17;
      const value18 = new RegExp("^(?:([a-z][a-z0-9+.-]*):\\/\\/)?(\\[[^\\]]+\\]|[^/:?#\\s]+)(?::(\\d{1,5}))?(\\/[^\\s]*)?$", "i");
      scope[55] = value18;
      return void 0;
    }, env);
  }

  // F11230 · previewNative
  function make11230(env) {
    return H.capture(function previewNative() {
      var r0;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 22;
              r0 = env;
              r0 = r0[3];
              r0 = r0.NativeModules;
              r0 = r0.DSHPreview;
              handler = -1;
              return r0;
            case 22:
              handler = -1;
              r0 = caught;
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

  // F11231 · isPreviewSupported
  function make11231(env) {
    return H.capture(function isPreviewSupported() {
      const value = env[5];
      const value2 = !value;
      return !value2;
    }, env);
  }

  // F11232 · beginRequest
  function make11232(env) {
    return H.capture(function beginRequest() {
      const value = env[13];
      const value2 = value + 1;
      env[13] = value2;
      const value3 = {gen: null, seq: null};
      const value4 = env[11];
      value3.gen = value4;
      const value5 = env[12];
      const value6 = H.inc(value5);
      env[12] = value6;
      value3.seq = value6;
      return value3;
    }, env);
  }

  // F11233 · endRequest
  function make11233(env) {
    return H.capture(function endRequest() {
      const value = env[13];
      const value2 = value - 1;
      env[13] = value2;
      return void 0;
    }, env);
  }

  // F11234 · isCurrent
  function make11234(env) {
    return H.capture(function isCurrent(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = env;
      r2 = arg1;
      r4 = r2.gen;
      r0 = r3[11];
      r0 = r4 === r0;
      if (r0) {
        r2 = r2.seq;
        r1 = r3[12];
        r0 = r2 === r1;
      }
      return r0;
    }, env);
  }

  // F11235 · capturePreviewSource
  function make11235(env) {
    return H.capture(function capturePreviewSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r0 = null;
      if (!(!(r2 == r0))) {
        r3 = env;
        r2 = make23062(r3);
      }
      r1[1] = r2;
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r1[2] = r2;
      if (!(r2)) {
        r2 = make23063(r0);
        return r2;
      }
      r1 = make23064(r1);
      return r1;
    }, env);
  }

  // F11236 · getPreviewSource
  function make11236(env) {
    return H.capture(function getPreviewSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = env;
      r1 = r2[20];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[21];
      }
      if (!(!(r1 == r0))) {
        r3 = H.scope(env);
        r2 = make23062(r2);
        r3[1] = r2;
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, []);
        r3[2] = r2;
        if (!(r2)) {
          r2 = make23063(r0);
        } else {
          r2 = make23064(r3);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F11237 · isPreviewForSource
  function make11237(env) {
    return H.capture(function isPreviewForSource(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r0 = void 0;
      r2 = arg1;
      r2 = Reflect.apply(r2, r0, []);
      r0 = !r2;
      r0 = !r0;
      if (r0) {
        r3 = env;
        r3 = r3[22];
        r2 = r2.instanceId;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F11238 · previewSession
  function make11238(env) {
    return H.capture(function previewSession() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[21];
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = Reflect.apply(r4, r0, []);
      }
      if (!(!(r3 == r1))) {
        r3 = null;
      }
      return r3;
    }, env);
  }

  // F11239 · isHostWebForSession
  function make11239(env) {
    return H.capture(function isHostWebForSession(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = env;
      r3 = H.scope(null);
      r5 = arg2;
      r3[0] = r5;
      r4 = r6[8];
      r7 = r4.kind;
      r4 = "webapp";
      if (!(!(r7 === r4))) {
        r4 = r6[8];
        r7 = r4.phase;
        r4 = "ready";
        if (!(!(r7 === r4))) {
          r4 = arg1;
          r7 = r6[22];
          r4 = r4.instanceId;
          if (!(!(r7 === r4))) {
            if (!(r5)) {
              r0 = true;
              return r0;
            }
            r4 = r6[8];
            r7 = r4.ports;
            r4 = r7.find;
            r3 = make23065(r3);
            r3 = Reflect.apply(r4, r7, [r3]);
            r0 = !r3;
            r0 = !r0;
            if (r0) {
              r4 = r6[8];
              r9 = r4.url;
              r1 = null;
              r2 = r9 == r1;
              r1 = void 0;
              r4 = void 0;
              if (!(r2)) {
                r8 = r9.split;
                r7 = "#";
                r7 = Reflect.apply(r8, r9, [r7]);
                r4 = r7[0];
              }
              r7 = r6[0];
              r6 = r6[1];
              r6 = r6[6];
              r6 = Reflect.apply(r7, r1, [r6]);
              r6 = r6.hostWebPath;
              r5 = r5.token;
              r8 = Reflect.apply(r6, r1, [r5]);
              r7 = r3.listenPort;
              r3 = r8.startsWith;
              r5 = "/";
              r3 = Reflect.apply(r3, r8, [r5]);
              r6 = r8;
              if (!(r3)) {
                r3 = globalThis;
                r3 = H.globalValue("HermesInternal");
                r3 = r3.concat;
                r6 = Reflect.apply(r3, r5, [r8]);
              }
              r3 = globalThis;
              r3 = H.globalValue("HermesInternal");
              r5 = r3.concat;
              r3 = "http://localhost:";
              r3 = Reflect.apply(r5, r3, [r7, r6]);
              r0 = r4 === r3;
            }
            return r0;
          }
        }
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F11240 · configurePreviewSource
  function make11240(env) {
    return H.capture(function configurePreviewSource(arg1) {
      env[19] = arg1;
      return void 0;
    }, env);
  }

  // F11241 · configurePreviewRoutes
  function make11241(env) {
    return H.capture(function configurePreviewRoutes(arg1) {
      env[26] = arg1;
      return void 0;
    }, env);
  }

  // F11242 · getPreviewSnapshot
  function make11242(env) {
    return H.capture(function getPreviewSnapshot() {
      return env[8];
    }, env);
  }

  // F11243 · subscribePreview
  function make11243(env) {
    return H.capture(function subscribePreview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[9];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make23066(scope);
    }, env);
  }

  // F11244 · publish
  function make11244(env) {
    return H.capture(function publish(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r3[8] = r0;
              r0 = r3[9];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 54; continue; }
              handler = 47;
              r4 = r3[8];
              r4 = Reflect.apply(r5, r0, [r4]);
              block = 22; continue;
            case 47:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 54:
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

  // F11245 · publishSettled
  function make11245(env) {
    return H.capture(function publishSettled(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r2 = arg1;
      r3 = r2.gen;
      r0 = r4[11];
      r0 = r3 === r0;
      if (r0) {
        r2 = r2.seq;
        r1 = r4[12];
        r0 = r2 === r1;
      }
      if (!(r0)) {
        r0 = void 0;
        return r0;
      }
      r6 = arg2;
      r3 = r4[27];
      r2 = {};
      r7 = r2;
      r5 = H.spread(r7, r6);
      r4 = r4[8];
      r4 = r4.visible;
      H.own(r2, "visible", r4);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F11246 · previewUrls
  function make11246(env) {
    return H.capture(function previewUrls(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r2 = env;
            r2 = r2[26];
            r5 = null;
            if (!r2) { block = 22; continue; }
            r1 = void 0;
            r5 = Reflect.apply(r2, r1, [r3]);
          case 22:
            if (!r5) { block = 39; continue; }
            r2 = r5.length;
            r0 = 0;
            if (r2 > r0) { block = 675; continue; }
          case 39:
            r4 = r3.lanBaseUrl;
            r13 = "";
            r16 = r13;
            if (!(typeof r4 === "string")) { block = 94; continue; }
            r2 = r4.trim;
            r6 = Reflect.apply(r2, r4, []);
            r4 = r6.replace;
            r2 = new RegExp("\\/+$", "");
            r16 = Reflect.apply(r4, r6, [r2, r13]);
          case 94:
            r4 = r3.lanManualBaseUrl;
            r12 = r13;
            if (!(typeof r4 === "string")) { block = 145; continue; }
            r2 = r4.trim;
            r6 = Reflect.apply(r2, r4, []);
            r4 = r6.replace;
            r2 = new RegExp("\\/+$", "");
            r12 = Reflect.apply(r4, r6, [r2, r13]);
          case 145:
            r2 = H.scope(null);
            r2[0] = r12;
            r6 = r3.ipv6BaseUrl;
            r10 = r13;
            if (!(typeof r6 === "string")) { block = 206; continue; }
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.replace;
            r4 = new RegExp("\\/+$", "");
            r10 = Reflect.apply(r6, r7, [r4, r13]);
          case 206:
            r6 = r3.relayBaseUrl;
            r9 = r13;
            if (!(typeof r6 === "string")) { block = 257; continue; }
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.replace;
            r4 = new RegExp("\\/+$", "");
            r9 = Reflect.apply(r6, r7, [r4, r13]);
          case 257:
            r6 = r3.baseUrl;
            r14 = r13;
            if (!(typeof r6 === "string")) { block = 307; continue; }
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.replace;
            r4 = new RegExp("\\/+$", "");
            r14 = Reflect.apply(r6, r7, [r4, r13]);
          case 307:
            r6 = r3.tunnelBaseUrl;
            r8 = r13;
            if (!(typeof r6 === "string")) { block = 358; continue; }
            r4 = r6.trim;
            r7 = Reflect.apply(r4, r6, []);
            r6 = r7.replace;
            r4 = new RegExp("\\/+$", "");
            r8 = Reflect.apply(r6, r7, [r4, r13]);
          case 358:
            r7 = r3.p2pBaseUrl;
            r6 = r13;
            if (!(typeof r7 === "string")) { block = 409; continue; }
            r4 = r7.trim;
            r11 = Reflect.apply(r4, r7, []);
            r7 = r11.replace;
            r4 = new RegExp("\\/+$", "");
            r6 = Reflect.apply(r7, r11, [r4, r13]);
          case 409:
            r4 = {url: null, channel: "lan"};
            r4.url = r16;
            r7 = [];
            r7[0] = r4;
            r4 = {url: null, channel: "lan"};
            r4.url = r12;
            r7[1] = r4;
            r4 = {url: null, channel: null};
            r4.url = r14;
            r15 = "lan";
            r11 = r15;
            if (r14 === r16) { block = 499; continue; }
            r11 = r15;
            if (r14 === r12) { block = 499; continue; }
            r12 = "ipv6";
            if (r14 === r10) { block = 496; continue; }
            if (!(r14 === r9)) { block = 493; continue; }
            r13 = "relay";
          case 493:
            r12 = r13;
          case 496:
            r11 = r12;
          case 499:
            r4.channel = r11;
            r7[2] = r4;
            r4 = {url: null, channel: "ipv6"};
            r4.url = r10;
            r7[3] = r4;
            r4 = {url: null, channel: "relay"};
            r4.url = r9;
            r7[4] = r4;
            r4 = {url: null, channel: "tunnel"};
            r4.url = r8;
            r7[5] = r4;
            r4 = {url: null, channel: "p2p"};
            r4.url = r6;
            r7[6] = r4;
            r2[1] = r7;
            r3 = r3.channelMode;
            r2[2] = r3;
            r3 = make31969(r2);
            r2[3] = r3;
            r3 = globalThis;
            r3 = H.globalValue("Set");
            r6 = r7.map;
            r1 = void 0;
            r4 = make31970(r1);
            r6 = Reflect.apply(r6, r7, [r4]);
            r4 = r6.filter;
            r2 = make31971(r2);
            r21 = Reflect.apply(r4, r6, [r2]);
            r4 = void 0;
            r22 = r4;
            r3 = Reflect.construct(r3, [r21]);
            r2 = [];
            r19 = 0;
            r20 = H.isObject(r3) ? r3 : r4;
            r21 = r2;
            r0 = H.append(r21, r20, r19);
            r4 = r2;
            block = 707; continue;
          case 675:
            r1 = void 0;
            r3 = make23067(r1);
            r2 = r5.map;
            r5 = Reflect.apply(r2, r5, [r3]);
            r3 = r5.filter;
            r2 = make23068(r1);
            r4 = Reflect.apply(r3, r5, [r2]);
          case 707:
            r2 = arg2;
            r10 = r2.port;
            r3 = globalThis;
            r6 = H.globalValue("encodeURIComponent");
            r5 = r2.host;
            r1 = void 0;
            r19 = Reflect.apply(r6, r1, [r5]);
            r17 = r2.scheme;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r18 = "&scheme=";
            r20 = "&host=";
            r22 = "port=";
            r21 = r10;
            r5 = Reflect.apply(r7, r22, [r21, r20, r19, r18, r17]);
            r6 = r2.mode;
            r3 = "";
            r2 = "webapp";
            if (!(r6 === r2)) { block = 803; continue; }
            r3 = "&mode=webapp";
          case 803:
            r2 = H.scope(env);
            r3 = r5 + r3;
            r2[0] = r3;
            r3 = r4.map;
            r2 = make23069(r2);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
        }
      }
    }, env);
  }

  // F11247 · describeFailure
  function make11247(env) {
    return H.capture(function describeFailure(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r3 = env;
        r4 = r3[6];
      }
      r6 = arg1;
      r2 = null;
      r1 = r6 == r2;
      r3 = void 0;
      if (!(r1)) {
        r3 = r6.code;
      }
      r8 = "";
      r5 = r8;
      if (!(!(typeof r3 === "string"))) {
        r5 = r6.code;
      }
      r3 = globalThis;
      r7 = H.globalValue("Error");
      r1 = r6 instanceof r7;
      if (!(r1)) {
        r7 = H.globalValue("String");
        r3 = r6;
        if (!(!(r3 == r2))) {
          r3 = r8;
        }
        r3 = Reflect.apply(r7, r0, [r3]);
      } else {
        r3 = r6.message;
      }
      if (!(r5)) {
        r5 = r3;
      }
      r6 = new RegExp("preview_bad_port", "");
      r3 = r6.test;
      r3 = Reflect.apply(r3, r6, [r5]);
      r6 = r5;
      if (!(r3)) {
        r5 = new RegExp("preview_no_target", "");
        r3 = r5.test;
        r3 = Reflect.apply(r3, r5, [r6]);
        if (!(r3)) {
          r5 = new RegExp("preview_start_failed", "");
          r3 = r5.test;
          r3 = Reflect.apply(r3, r5, [r6]);
          if (!(r3)) {
            r3 = "misc.preview.startFailedGeneric";
            r3 = Reflect.apply(r4, r0, [r3]);
            return r3;
          }
          r3 = "misc.preview.startFailed";
          r3 = Reflect.apply(r4, r0, [r3]);
          return r3;
        }
        r3 = "misc.preview.noTarget";
        r3 = Reflect.apply(r4, r0, [r3]);
        return r3;
      }
      r3 = "misc.preview.badPort";
      r3 = Reflect.apply(r4, r0, [r3]);
      return r3;
    }, env);
  }

  // F11248 · probePreview
  function make11248(env) {
    return H.capture(function probePreview() {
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

  // F11249 · _probePreview
  function make11249(env) {
    return H.capture(function _probePreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23073(r4);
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

  // F11250 · urlFor
  function make11250(env) {
    return H.capture(function urlFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg2;
      r0 = arg1;
      r3 = r0.listenPort;
      r0 = r4.startsWith;
      r1 = "/";
      r0 = Reflect.apply(r0, r4, [r1]);
      r2 = r4;
      if (!(r0)) {
        r0 = globalThis;
        r0 = H.globalValue("HermesInternal");
        r0 = r0.concat;
        r2 = Reflect.apply(r0, r1, [r4]);
      }
      r0 = globalThis;
      r0 = H.globalValue("HermesInternal");
      r1 = r0.concat;
      r0 = "http://localhost:";
      r0 = Reflect.apply(r1, r0, [r3, r2]);
      return r0;
    }, env);
  }

  // F11251 · planPreviewPorts
  function make11251(env) {
    return H.capture(function planPreviewPorts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arguments[2];
            r1 = void 0;
            if (!(r9 === r1)) { block = 16; continue; }
            r3 = env;
            r9 = r3[4];
          case 16:
            r5 = arg1;
            r3 = arg2;
            r4 = r5.includes;
            r4 = Reflect.apply(r4, r5, [r3]);
            if (r4) { block = 160; continue; }
            r6 = [];
            r11 = 0;
            r13 = r6;
            r12 = r5;
            r0 = H.append(r13, r12, r11);
            H.own(r6, r0, r3, true);
            r4 = [];
            r7 = r6.length;
            r8 = globalThis;
            r10 = H.globalValue("Math");
            r3 = r10.max;
            r0 = 1;
            r3 = Reflect.apply(r3, r10, [r0, r9]);
            if (!(r7 > r3)) { block = 144; continue; }
          case 94:
            r3 = r6.shift;
            r7 = Reflect.apply(r3, r6, []);
            if (r7 === r1) { block = 118; continue; }
            r3 = r4.push;
            r3 = Reflect.apply(r3, r4, [r7]);
          case 118:
            r7 = r6.length;
            r10 = H.globalValue("Math");
            r3 = r10.max;
            r3 = Reflect.apply(r3, r10, [r0, r9]);
            if (r7 > r3) { block = 94; continue; }
          case 144:
            r3 = {ports: null, dropped: null};
            r3.ports = r6;
            r3.dropped = r4;
            return r3;
          case 160:
            r3 = {ports: null, dropped: null};
            r4 = [];
            r11 = 0;
            r13 = r4;
            r12 = r5;
            r0 = H.append(r13, r12, r11);
            r3.ports = r4;
            r4 = [];
            r3.dropped = r4;
            return r3;
        }
      }
    }, env);
  }

  // F11252 · normalizePorts
  function make11252(env) {
    return H.capture(function normalizePorts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r0 = r1.ports;
              r0 = Reflect.apply(r2, r3, [r0]);
              if (r0) { block = 36; continue; }
              r0 = [];
              block = 42; continue;
            case 36:
              handler = -1;
              r0 = r1.ports;
            case 42:
              handler = -1;
              r2 = H.scope(env);
              r1 = arg2;
              r2[0] = r0;
              r0 = [];
              r2[1] = r0;
              r4 = make23074(r2);
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 73:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r6 = r2;
              if (r6 === r1) { block = 106; continue; }
              handler = 99;
              r5 = Reflect.apply(r4, r1, [r5]);
              if (r5) { block = 97; continue; }
              block = 73; continue;
            case 97:
              handler = 99;
              block = 73; continue;
            case 99:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 106:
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

  // F11253 · planTargets
  function make11253(env) {
    return H.capture(function planTargets(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = H.scope(null);
            r7 = arg1;
            r3[0] = r7;
            r4 = arg2;
            r3[1] = r4;
            r6 = r7.map;
            r2 = void 0;
            r5 = make23075(r2);
            r7 = Reflect.apply(r6, r7, [r5]);
            r4 = r4.port;
            r5 = env;
            r1 = r5[4];
            r5 = r7.includes;
            r5 = Reflect.apply(r5, r7, [r4]);
            if (r5) { block = 187; continue; }
            r6 = [];
            r11 = 0;
            r13 = r6;
            r12 = r7;
            r0 = H.append(r13, r12, r11);
            H.own(r6, r0, r4, true);
            r5 = [];
            r8 = r6.length;
            r9 = globalThis;
            r10 = H.globalValue("Math");
            r4 = r10.max;
            r0 = 1;
            r4 = Reflect.apply(r4, r10, [r0, r1]);
            if (!(r8 > r4)) { block = 171; continue; }
          case 121:
            r4 = r6.shift;
            r8 = Reflect.apply(r4, r6, []);
            if (r8 === r2) { block = 145; continue; }
            r4 = r5.push;
            r4 = Reflect.apply(r4, r5, [r8]);
          case 145:
            r8 = r6.length;
            r10 = H.globalValue("Math");
            r4 = r10.max;
            r4 = Reflect.apply(r4, r10, [r0, r1]);
            if (r8 > r4) { block = 121; continue; }
          case 171:
            r4 = {ports: null, dropped: null};
            r4.ports = r6;
            r4.dropped = r5;
            block = 224; continue;
          case 187:
            r5 = {ports: null, dropped: null};
            r6 = [];
            r11 = 0;
            r13 = r6;
            r12 = r7;
            r0 = H.append(r13, r12, r11);
            r5.ports = r6;
            r6 = [];
            r5.dropped = r6;
            r4 = r5;
          case 224:
            r5 = r4.ports;
            r4 = r5.map;
            r3 = make23076(r3);
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F11254 · openPreview
  function make11254(env) {
    return H.capture(function openPreview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[35];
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

  // F11255 · _openPreview
  function make11255(env) {
    return H.capture(function _openPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23077(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[35] = r2;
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

  // F11256 · mountPreviewPort
  function make11256(env) {
    return H.capture(function mountPreviewPort(arg1) {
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

  // F11257 · _mountPreviewPort
  function make11257(env) {
    return H.capture(function _mountPreviewPort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23078(r4);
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

  // F11258 · openHostWeb
  function make11258(env) {
    return H.capture(function openHostWeb(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[37];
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

  // F11259 · _openHostWeb
  function make11259(env) {
    return H.capture(function _openHostWeb() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23079(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[37] = r2;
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

  // F11260 · applyTarget
  function make11260(env) {
    return H.capture(function applyTarget(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[39];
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

  // F11261 · _applyTarget
  function make11261(env) {
    return H.capture(function _applyTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23080(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[39] = r2;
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

  // F11262 · closePreviewPort
  function make11262(env) {
    return H.capture(function closePreviewPort(arg1) {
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

  // F11263 · _closePreviewPort
  function make11263(env) {
    return H.capture(function _closePreviewPort() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23081(r4);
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

  // F11264 · showPreview
  function make11264(env) {
    return H.capture(function showPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = r4[8];
      r2 = r2.visible;
      if (!(r2)) {
        r3 = r4[27];
        r2 = {};
        r5 = r4[8];
        r6 = r2;
        r4 = H.spread(r6, r5);
        r0 = true;
        H.own(r2, "visible", r0);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F11265 · hidePreview
  function make11265(env) {
    return H.capture(function hidePreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = r4[8];
      r2 = r2.visible;
      if (!(r2)) {
        r0 = void 0;
        return r0;
      }
      r3 = r4[27];
      r2 = {};
      r5 = r4[8];
      r6 = r2;
      r4 = H.spread(r6, r5);
      r0 = false;
      H.own(r2, "visible", r0);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F11266 · stopPreview
  function make11266(env) {
    return H.capture(function stopPreview() {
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

  // F11267 · _stopPreview
  function make11267(env) {
    return H.capture(function _stopPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23082(r4);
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

  // F11268 · clearHostWebAssetCache
  function make11268(env) {
    return H.capture(function clearHostWebAssetCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[43];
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

  // F11269 · _clearHostWebAssetCache
  function make11269(env) {
    return H.capture(function _clearHostWebAssetCache() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23083(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[43] = r2;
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

  // F11270 · resetPreview
  function make11270(env) {
    return H.capture(function resetPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r6 = env;
      r3 = r6[15];
      if (!(r3)) {
        r5 = H.scope(env);
        r1 = r6[11];
        r0 = 1;
        r0 = r1 + r0;
        r6[11] = r0;
        r7 = r6[10];
        r4 = r7.clear;
        r4 = Reflect.apply(r4, r7, []);
        r1 = null;
        r6[20] = r1;
        r6[21] = r1;
        r6[22] = r1;
        r7 = r6[27];
        r4 = r6[7];
        r1 = void 0;
        r2 = Reflect.apply(r7, r1, [r4]);
        r4 = r6[2];
        r7 = r4.default;
        r4 = make23084(r5);
        r4 = Reflect.apply(r7, r1, [r4]);
        r4 = Reflect.apply(r4, r1, []);
        r5[0] = r4;
        r6[15] = r4;
        r6 = r4.then;
        r5 = make23085(r5);
        r5 = Reflect.apply(r6, r4, [r5]);
        return r4;
      }
      return r3;
    }, env);
  }

  // F11271 · syncPreview
  function make11271(env) {
    return H.capture(function syncPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[45];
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

  // F11272 · _syncPreview
  function make11272(env) {
    return H.capture(function _syncPreview() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23086(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[45] = r2;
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

  // F11273 · pathOf
  function make11273(env) {
    return H.capture(function pathOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      if (!(r3)) {
        r1 = "/";
        return r1;
      }
      r2 = new RegExp("^https?:\\/\\/[^/]+(\\/.*)?$", "i");
      r1 = r2.exec;
      r2 = Reflect.apply(r1, r2, [r3]);
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r2[1];
      }
      if (!(r1)) {
        r1 = "/";
      }
      return r1;
    }, env);
  }

  // F11274 · previewShimTable
  function make11274(env) {
    return H.capture(function previewShimTable() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[8];
      r4 = r2.phase;
      r2 = "ready";
      if (!(!(r4 === r2))) {
        r2 = r3[8];
        r2 = r2.ports;
        r2 = r2.length;
        r0 = 0;
        if (!(r2 === r0)) {
          r2 = {primary: null, ports: null};
          r4 = r3[8];
          r4 = r4.port;
          r2.primary = r4;
          r3 = r3[8];
          r5 = r3.ports;
          r4 = r5.map;
          r1 = void 0;
          r3 = make23087(r1);
          r3 = Reflect.apply(r4, r5, [r3]);
          r2.ports = r3;
          return r2;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F11275 · primaryPreviewTarget
  function make11275(env) {
    return H.capture(function primaryPreviewTarget() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r1 = r2[8];
      r4 = r1.ports;
      r3 = r4.find;
      r1 = make23088(r2);
      r3 = Reflect.apply(r3, r4, [r1]);
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r1 = {scheme: null, host: null, port: null, path: null};
      r4 = r3.scheme;
      r1.scheme = r4;
      r4 = r3.host;
      r1.host = r4;
      r3 = r3.port;
      r1.port = r3;
      r2 = r2[8];
      r6 = r2.url;
      r4 = "/";
      r2 = r4;
      if (r6) {
        r5 = new RegExp("^https?:\\/\\/[^/]+(\\/.*)?$", "i");
        r3 = r5.exec;
        r5 = Reflect.apply(r3, r5, [r6]);
        r0 = null;
        r0 = r5 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r5[1];
        }
        if (!(r3)) {
          r3 = r4;
        }
        r2 = r3;
      }
      r1.path = r2;
      return r1;
    }, env);
  }

  // F11276 · isLoopbackHost
  function make11276(env) {
    return H.capture(function isLoopbackHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      r1 = r2.toLowerCase;
      r3 = Reflect.apply(r1, r2, []);
      r1 = env;
      r2 = r1[47];
      r1 = r2.has;
      r1 = Reflect.apply(r1, r2, [r3]);
      if (!(r1)) {
        r2 = new RegExp("^127\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r3]);
        return r1;
      }
      r0 = true;
      return r0;
    }, env);
  }

  // F11277 · isLocalIpv4
  function make11277(env) {
    return H.capture(function isLocalIpv4(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.split;
            r3 = ".";
            r5 = Reflect.apply(r4, r5, [r3]);
            r3 = r5.length;
            r0 = 4;
            if (!(r3 === r0)) { block = 221; continue; }
            r4 = r5.map;
            r1 = void 0;
            r3 = make23089(r1);
            r3 = Reflect.apply(r4, r5, [r3]);
            r5 = r3.some;
            r4 = make23090(r1);
            r4 = Reflect.apply(r5, r3, [r4]);
            if (r4) { block = 217; continue; }
            r4 = r3[0];
            r0 = 10;
            if (r4 === r0) { block = 213; continue; }
            r4 = r3[0];
            r0 = 172;
            if (!(r4 === r0)) { block = 119; continue; }
            r4 = r3[1];
            r0 = 16;
            if (!(r4 >= r0)) { block = 119; continue; }
            r4 = r3[1];
            r0 = 31;
            if (r4 <= r0) { block = 209; continue; }
          case 119:
            r4 = r3[0];
            r0 = 192;
            if (!(r4 === r0)) { block = 141; continue; }
            r4 = r3[1];
            r0 = 168;
            if (r4 === r0) { block = 205; continue; }
          case 141:
            r4 = r3[0];
            r0 = 100;
            if (!(r4 === r0)) { block = 174; continue; }
            r4 = r3[1];
            r0 = 64;
            if (!(r4 >= r0)) { block = 174; continue; }
            r4 = r3[1];
            r0 = 127;
            if (r4 <= r0) { block = 201; continue; }
          case 174:
            r4 = r3[0];
            r0 = 169;
            r1 = r4 === r0;
            if (!r1) { block = 199; continue; }
            r3 = r3[1];
            r0 = 254;
            r1 = r3 === r0;
          case 199:
            return r1;
          case 201:
            r1 = true;
            return r1;
          case 205:
            r1 = true;
            return r1;
          case 209:
            r1 = true;
            return r1;
          case 213:
            r1 = true;
            return r1;
          case 217:
            r1 = false;
            return r1;
          case 221:
            r1 = false;
            return r1;
        }
      }
    }, env);
  }

  // F11278 · isLocalIpv6
  function make11278(env) {
    return H.capture(function isLocalIpv6(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arg1;
      r3 = r5.includes;
      r4 = ":";
      r3 = Reflect.apply(r3, r5, [r4]);
      if (!(r3)) {
        r2 = false;
        return r2;
      }
      r3 = r5.split;
      r3 = Reflect.apply(r3, r5, [r4]);
      r4 = r3[0];
      r3 = r4.toLowerCase;
      r5 = Reflect.apply(r3, r4, []);
      r4 = new RegExp("^[0-9a-f]{1,4}$", "");
      r3 = r4.test;
      r3 = Reflect.apply(r3, r4, [r5]);
      if (!(r3)) {
        r2 = false;
        return r2;
      }
      r3 = globalThis;
      r4 = H.globalValue("Number");
      r3 = r4.parseInt;
      r0 = 16;
      r3 = Reflect.apply(r3, r4, [r5, r0]);
      r0 = 65024;
      r1 = r3 & r0;
      r0 = 64512;
      if (!(r1 === r0)) {
        r0 = 65472;
        r1 = r3 & r0;
        r0 = 65152;
        r2 = r1 === r0;
        return r2;
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F11279 · isLocalDomainHost
  function make11279(env) {
    return H.capture(function isLocalDomainHost(arg1) {
      const scope = H.scope(null);
      const get_toLowerCase = arg1.toLowerCase;
      const value = Reflect.apply(get_toLowerCase, arg1, []);
      scope[0] = value;
      const value2 = env[48];
      const get_some = value2.some;
      const value3 = make23091(scope);
      return Reflect.apply(get_some, value2, [value3]);
    }, env);
  }

  // F11280 · parsePreviewTarget
  function make11280(env) {
    return H.capture(function parsePreviewTarget(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = arg1;
            r2 = r3[49];
            r1 = r2.exec;
            r0 = r4.trim;
            r0 = Reflect.apply(r0, r4, []);
            r0 = Reflect.apply(r1, r2, [r0]);
            if (r0) { block = 36; continue; }
            r1 = null;
            return r1;
          case 36:
            r5 = r0;
            r1 = H.begin(r5);
            r0 = r5;
            step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
            r0 = r1;
            r7 = void 0;
            r4 = r0 === r7;
            r0 = void 0;
            if (r4) { block = 91; continue; }
            r2 = r5;
            step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
            r2 = r1;
            r2 = r2 === r7;
            r0 = void 0;
            r4 = r2;
            if (r2) { block = 91; continue; }
            r0 = r6;
            r4 = r2;
          case 91:
            r9 = void 0;
            if (r4) { block = 124; continue; }
            r2 = r5;
            step = H.next(r1); if (step) { r6 = step.value; } else { r1 = r6 = void 0; };
            r2 = r1;
            r2 = r2 === r7;
            r9 = void 0;
            r4 = r2;
            if (r2) { block = 124; continue; }
            r9 = r6;
            r4 = r2;
          case 124:
            r6 = void 0;
            if (r4) { block = 157; continue; }
            r2 = r5;
            step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
            r2 = r1;
            r2 = r2 === r7;
            r6 = void 0;
            r4 = r2;
            if (r2) { block = 157; continue; }
            r6 = r8;
            r4 = r2;
          case 157:
            r2 = void 0;
            if (r4) { block = 187; continue; }
            step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
            r5 = r1;
            r5 = r5 === r7;
            r2 = void 0;
            r4 = r5;
            if (r5) { block = 187; continue; }
            r2 = r8;
            r4 = r5;
          case 187:
            if (r4) { block = 196; continue; }
            r4 = r1;
            H.close(r4, false);
          case 196:
            if (!r0) { block = 230; continue; }
            r5 = new RegExp("^https?$", "i");
            r4 = r5.test;
            r4 = Reflect.apply(r4, r5, [r0]);
            if (r4) { block = 230; continue; }
            r4 = null;
            return r4;
          case 230:
            r5 = r9.replace;
            r8 = "";
            r4 = new RegExp("^\\[|\\]$", "g");
            r5 = Reflect.apply(r5, r9, [r4, r8]);
            r4 = r5.toLowerCase;
            r4 = Reflect.apply(r4, r5, []);
            r5 = r3[50];
            r9 = Reflect.apply(r5, r7, [r4]);
            r5 = r3[53];
            r5 = Reflect.apply(r5, r7, [r4]);
            if (r9) { block = 323; continue; }
            if (r5) { block = 323; continue; }
            if (!r6) { block = 319; continue; }
            r5 = r3[51];
            r5 = Reflect.apply(r5, r7, [r4]);
            if (r5) { block = 323; continue; }
            r3 = r3[52];
            r3 = Reflect.apply(r3, r7, [r4]);
            if (r3) { block = 323; continue; }
          case 319:
            r3 = null;
            return r3;
          case 323:
            if (r0) { block = 333; continue; }
            if (r6) { block = 333; continue; }
            r3 = null;
            return r3;
          case 333:
            r5 = new RegExp("^https$", "i");
            r3 = r5.test;
            if (r0) { block = 358; continue; }
            r0 = r8;
          case 358:
            r0 = Reflect.apply(r3, r5, [r0]);
            r5 = "http";
            if (!r0) { block = 378; continue; }
            r5 = "https";
          case 378:
            if (r6) { block = 402; continue; }
            r3 = 80;
            r0 = "https";
            if (!(r5 === r0)) { block = 400; continue; }
            r3 = 443;
          case 400:
            block = 415; continue;
          case 402:
            r0 = globalThis;
            r0 = H.globalValue("Number");
            r3 = Reflect.apply(r0, r7, [r6]);
          case 415:
            r0 = globalThis;
            r6 = H.globalValue("Number");
            r0 = r6.isSafeInteger;
            r0 = Reflect.apply(r0, r6, [r3]);
            if (!r0) { block = 488; continue; }
            r0 = 0;
            if (r3 <= r0) { block = 488; continue; }
            r0 = 65535;
            if (r3 > r0) { block = 488; continue; }
            r0 = {scheme: null, host: null, port: null, path: null};
            r0.scheme = r5;
            r0.host = r4;
            r0.port = r3;
            if (r2) { block = 482; continue; }
            r2 = "/";
          case 482:
            r0.path = r2;
            return r0;
          case 488:
            r0 = null;
            return r0;
            r0 = caught;
            H.close(r1, true);
            throw r0;
        }
      }
    }, env);
  }

  // F11281 · isPreviewUrl
  function make11281(env) {
    return H.capture(function isPreviewUrl(arg1) {
      const value = env[54];
      const value2 = value(arg1);
      return value2 != null;
    }, env);
  }

  // F11282 · looksLikeWebHost
  function make11282(env) {
    return H.capture(function looksLikeWebHost(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r1 = r3.toLowerCase;
      r5 = Reflect.apply(r1, r3, []);
      r1 = env;
      r2 = r1[47];
      r1 = r2.has;
      r2 = Reflect.apply(r1, r2, [r5]);
      r0 = true;
      r1 = true;
      if (!(r2)) {
        r4 = new RegExp("^127\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "");
        r2 = r4.test;
        r1 = Reflect.apply(r2, r4, [r5]);
      }
      if (!(r1)) {
        r2 = new RegExp("^\\d{1,3}(?:\\.\\d{1,3}){3}$", "");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r3]);
        if (!(r1)) {
          r2 = r3.includes;
          r1 = ":";
          r1 = Reflect.apply(r2, r3, [r1]);
          if (!(r1)) {
            r2 = r3.includes;
            r1 = ".";
            r1 = Reflect.apply(r2, r3, [r1]);
            return r1;
          }
          return r0;
        }
        return r0;
      }
      return r0;
    }, env);
  }

  // F11283 · parseBrowserAddress
  function make11283(env) {
    return H.capture(function parseBrowserAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step, caught;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r0 = r1.trim;
            r3 = Reflect.apply(r0, r1, []);
            if (r3) { block = 19; continue; }
            r0 = null;
            return r0;
          case 19:
            r4 = env;
            r0 = r4[54];
            r8 = void 0;
            r1 = Reflect.apply(r0, r8, [r3]);
            if (r1) { block = 542; continue; }
            r2 = r4[55];
            r0 = r2.exec;
            r0 = Reflect.apply(r0, r2, [r3]);
            if (r0) { block = 60; continue; }
            r2 = null;
            return r2;
          case 60:
            r5 = r0;
            r2 = H.begin(r5);
            r0 = r5;
            step = H.next(r2); if (step) { r0 = step.value; } else { r2 = r0 = void 0; };
            r0 = r2;
            r0 = r0 === r8;
            r7 = void 0;
            if (r0) { block = 113; continue; }
            r3 = r5;
            step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
            r3 = r2;
            r3 = r3 === r8;
            r7 = void 0;
            r0 = r3;
            if (r3) { block = 113; continue; }
            r7 = r6;
            r0 = r3;
          case 113:
            r3 = void 0;
            if (r0) { block = 146; continue; }
            r6 = r5;
            step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
            r6 = r2;
            r6 = r6 === r8;
            r3 = void 0;
            r0 = r6;
            if (r6) { block = 146; continue; }
            r3 = r9;
            r0 = r6;
          case 146:
            r12 = void 0;
            if (r0) { block = 179; continue; }
            r6 = r5;
            step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
            r6 = r2;
            r6 = r6 === r8;
            r12 = void 0;
            r0 = r6;
            if (r6) { block = 179; continue; }
            r12 = r9;
            r0 = r6;
          case 179:
            r10 = void 0;
            if (r0) { block = 209; continue; }
            step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
            r5 = r2;
            r5 = r5 === r8;
            r10 = void 0;
            r0 = r5;
            if (r5) { block = 209; continue; }
            r10 = r6;
            r0 = r5;
          case 209:
            if (r0) { block = 218; continue; }
            r0 = r2;
            H.close(r0, false);
          case 218:
            if (!r7) { block = 252; continue; }
            r5 = new RegExp("^https?$", "i");
            r0 = r5.test;
            r0 = Reflect.apply(r0, r5, [r7]);
            if (r0) { block = 252; continue; }
            r0 = null;
            return r0;
          case 252:
            r5 = r3.replace;
            r9 = "";
            r0 = new RegExp("^\\[|\\]$", "g");
            r5 = Reflect.apply(r5, r3, [r0, r9]);
            r0 = r5.toLowerCase;
            r6 = Reflect.apply(r0, r5, []);
            if (r7) { block = 309; continue; }
            r0 = r4[56];
            r0 = Reflect.apply(r0, r8, [r6]);
            if (r0) { block = 309; continue; }
            r0 = null;
            return r0;
          case 309:
            r0 = null;
            r5 = null;
            if (!r12) { block = 329; continue; }
            r11 = globalThis;
            r11 = H.globalValue("Number");
            r5 = Reflect.apply(r11, r8, [r12]);
          case 329:
            if (r5 === r0) { block = 380; continue; }
            r11 = globalThis;
            r12 = H.globalValue("Number");
            r11 = r12.isSafeInteger;
            r11 = Reflect.apply(r11, r12, [r5]);
            if (!r11) { block = 533; continue; }
            r11 = 0;
            if (r5 <= r11) { block = 533; continue; }
            r11 = 65535;
            if (r5 > r11) { block = 533; continue; }
          case 380:
            if (r7) { block = 412; continue; }
            if (r5) { block = 404; continue; }
            r4 = r4[50];
            r4 = Reflect.apply(r4, r8, [r6]);
            r8 = "https";
            if (!r4) { block = 410; continue; }
          case 404:
            r8 = "http";
          case 410:
            block = 421; continue;
          case 412:
            r4 = r7.toLowerCase;
            r8 = Reflect.apply(r4, r7, []);
          case 421:
            r7 = r3.startsWith;
            r4 = "[";
            r4 = Reflect.apply(r7, r3, [r4]);
            r7 = r6;
            if (!r4) { block = 444; continue; }
            r7 = r3;
          case 444:
            r6 = r9;
            if (!r5) { block = 472; continue; }
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r4 = r3.concat;
            r3 = ":";
            r6 = Reflect.apply(r4, r3, [r5]);
          case 472:
            if (r10) { block = 479; continue; }
            r10 = "/";
          case 479:
            r3 = {kind: "external", url: null};
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r5 = r4.concat;
            r16 = "://";
            r18 = r9;
            r17 = r8;
            r15 = r7;
            r14 = r6;
            r13 = r10;
            r4 = Reflect.apply(r5, r18, [r17, r16, r15, r14, r13]);
            r3.url = r4;
            return r3;
          case 533:
            return r0;
            r0 = caught;
            H.close(r2, true);
            throw r0;
          case 542:
            r0 = {kind: "preview", target: null};
            r0.target = r1;
            return r0;
        }
      }
    }, env);
  }

  // F11284 · openExternalUrl
  function make11284(env) {
    return H.capture(function openExternalUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r4 = arguments[1];
      r3 = void 0;
      if (!(!(r4 === r3))) {
        r6 = H.scope(env);
        r5 = make23062(r7);
        r6[1] = r5;
        r5 = Reflect.apply(r5, r3, []);
        r6[2] = r5;
        if (!(r5)) {
          r5 = make23063(r3);
        } else {
          r5 = make23064(r6);
        }
        r4 = r5;
      }
      r6 = arg1;
      r2 = r7[14];
      r0 = 1;
      r1 = r2 + r0;
      r7[14] = r1;
      r2 = r7[12];
      r0 = r2 + r0;
      r7[12] = r0;
      r7[20] = r4;
      r5 = r7[27];
      r4 = {};
      r8 = r7[8];
      r9 = r4;
      r7 = H.spread(r9, r8);
      r7 = "preview";
      H.own(r4, "kind", r7);
      r2 = true;
      H.own(r4, "visible", r2);
      H.own(r4, "externalUrl", r6);
      r2 = null;
      H.own(r4, "message", r2);
      r2 = Reflect.apply(r5, r3, [r4]);
      return r3;
    }, env);
  }

  // F11285 · previewPortOfUrl
  function make11285(env) {
    return H.capture(function previewPortOfUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      if (!(!(typeof r4 === "string"))) {
        r3 = new RegExp("^https?:\\/\\/([^/?#]+)(?:[/?#]|$)", "i");
        r2 = r3.exec;
        r1 = r4.trim;
        r1 = Reflect.apply(r1, r4, []);
        r1 = Reflect.apply(r2, r3, [r1]);
        if (!(r1)) {
          r0 = null;
          return r0;
        }
        r2 = r1[1];
        r3 = new RegExp("^([^:]+):(\\d+)$", "");
        r1 = r3.exec;
        r1 = Reflect.apply(r1, r3, [r2]);
        r4 = r2;
        if (r1) {
          r4 = r1[1];
        }
        r2 = env;
        r3 = r4.toLowerCase;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.toLowerCase;
        r6 = Reflect.apply(r3, r4, []);
        r4 = r2[47];
        r3 = r4.has;
        r4 = Reflect.apply(r3, r4, [r6]);
        r3 = true;
        if (!(r4)) {
          r5 = new RegExp("^127\\.\\d{1,3}\\.\\d{1,3}\\.\\d{1,3}$", "");
          r4 = r5.test;
          r3 = Reflect.apply(r4, r5, [r6]);
        }
        if (!(r3)) {
          r0 = null;
          return r0;
        }
        r3 = 80;
        if (r1) {
          r4 = globalThis;
          r4 = H.globalValue("Number");
          r1 = r1[2];
          r0 = void 0;
          r3 = Reflect.apply(r4, r0, [r1]);
        }
        r1 = H.scope(null);
        r1[0] = r3;
        r2 = r2[8];
        r3 = r2.ports;
        r2 = r3.find;
        r1 = make23092(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        r0 = null;
        if (!(!(r1 == r0))) {
          r1 = null;
        }
        return r1;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F11286 · originalPreviewUrl
  function make11286(env) {
    return H.capture(function originalPreviewUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = arg1;
      if (!(!(typeof r1 === "string"))) {
        r2 = env;
        r3 = r1.trim;
        r5 = Reflect.apply(r3, r1, []);
        r2 = r2[57];
        r0 = void 0;
        r2 = Reflect.apply(r2, r0, [r5]);
        if (!(r2)) {
          return r5;
        }
        r4 = new RegExp("^https?:\\/\\/[^/?#]+([/?#].*)?$", "");
        r3 = r4.exec;
        r3 = Reflect.apply(r3, r4, [r5]);
        r9 = "";
        r8 = r9;
        if (r3) {
          r3 = r3[1];
          r0 = null;
          if (!(!(r3 == r0))) {
            r3 = r9;
          }
          r8 = r3;
        }
        r15 = r2.scheme;
        r13 = r2.host;
        r11 = r2.port;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r12 = ":";
        r14 = "://";
        r16 = r9;
        r10 = r8;
        r2 = Reflect.apply(r4, r16, [r15, r14, r13, r12, r11, r10]);
        return r2;
      }
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F11287 · adoptPageAddress
  function make11287(env) {
    return H.capture(function adoptPageAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg1;
      if (!(!(typeof r7 === "string"))) {
        r4 = new RegExp("^https?:", "i");
        r3 = r4.test;
        r3 = Reflect.apply(r3, r4, [r7]);
        if (r3) {
          r6 = env;
          r3 = r6[57];
          r1 = void 0;
          r5 = Reflect.apply(r3, r1, [r7]);
          if (!(r5)) {
            r3 = globalThis;
            r4 = H.globalValue("Boolean");
            r3 = r6[8];
            r3 = r3.externalUrl;
            r3 = Reflect.apply(r4, r1, [r3]);
            if (!(r3)) {
              r4 = r6[8];
              r4 = r4.port;
              r0 = 0;
              r3 = r4 > r0;
            }
            if (!(r3)) {
              return r1;
            }
            r3 = r6[8];
            r3 = r3.externalUrl;
            if (!(r3 === r7)) {
              r4 = r6[27];
              r3 = {};
              r9 = r6[8];
              r10 = r3;
              r8 = H.spread(r10, r9);
              H.own(r3, "externalUrl", r7);
              r2 = Reflect.apply(r4, r1, [r3]);
              return r1;
            }
            return r1;
          }
          r3 = r6[8];
          r3 = r3.externalUrl;
          if (!(r3)) {
            r3 = r6[8];
            r4 = r3.port;
            r3 = r5.port;
            if (!(!(r4 === r3))) {
              return r1;
            }
          }
          r4 = r6[27];
          r3 = {};
          r9 = r6[8];
          r10 = r3;
          r6 = H.spread(r10, r9);
          r2 = null;
          H.own(r3, "externalUrl", r2);
          r5 = r5.port;
          H.own(r3, "port", r5);
          r2 = Reflect.apply(r4, r1, [r3]);
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F11288 · sourcePreviewText
  function make11288(env) {
    return H.capture(function sourcePreviewText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[4];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[5];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23062
  function make23062(env) {
    return H.capture(function fn23062() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = env;
      r4 = r3[19];
      r1 = null;
      r2 = r4 == r1;
      r0 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = Reflect.apply(r4, r0, []);
      }
      if (!(!(r3 == r1))) {
        r3 = null;
      }
      return r3;
    }, env);
  }

  // F23063
  function make23063(env) {
    return H.capture(function fn23063() {
      return null;
    }, env);
  }

  // F23064
  function make23064(env) {
    return H.capture(function fn23064() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = r5[1];
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, []);
      r3 = null;
      r1 = r2 == r3;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.instanceId;
      }
      r4 = r5[2];
      r6 = r4.instanceId;
      if (!(r7 === r6)) {
        r5 = r5[0];
        r3 = null;
        if (!(r5)) {
          r3 = r4;
        }
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F23065
  function make23065(env) {
    return H.capture(function fn23065(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r4 = r3.mode;
      r2 = "webapp";
      r0 = r4 === r2;
      if (r0) {
        r2 = env;
        r3 = r3.port;
        r2 = r2[0];
        r2 = r2.port;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F23066
  function make23066(env) {
    return H.capture(function fn23066() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F23067 · norm
  function make23067(env) {
    return H.capture(function norm(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      r4 = "";
      r0 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r3 = Reflect.apply(r1, r2, []);
        r2 = r3.replace;
        r1 = new RegExp("\\/+$", "");
        r0 = Reflect.apply(r2, r3, [r1, r4]);
      }
      return r0;
    }, env);
  }

  // F23068
  function make23068(env) {
    return H.capture(function fn23068(arg1) {
      const get_length = arg1.length;
      return get_length > 0;
    }, env);
  }

  // F23069
  function make23069(env) {
    return H.capture(function fn23069(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r4 = arg1;
      r2 = new RegExp("^https:", "i");
      r1 = r2.test;
      r1 = Reflect.apply(r1, r2, [r4]);
      r8 = "ws:";
      if (r1) {
        r8 = "wss:";
      }
      r1 = env;
      r3 = r4.replace;
      r7 = "";
      r2 = new RegExp("^https?:", "i");
      r13 = Reflect.apply(r3, r4, [r2, r7]);
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r4 = r2[7];
      r0 = void 0;
      r4 = Reflect.apply(r3, r0, [r4]);
      r12 = r4.API_BASE;
      r2 = r2[7];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.PATH;
      r11 = r2.preview;
      r9 = r1[0];
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r10 = "?";
      r15 = r7;
      r14 = r8;
      r1 = Reflect.apply(r2, r15, [r14, r13, r12, r11, r10, r9]);
      return r1;
    }, env);
  }

  // F23070
  function make23070(env) {
    return H.capture(function fn23070(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F23071
  function make23071(env) {
    return H.capture(function fn23071(arg1) {
      const value = env[1];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F23072
  function make23072(env) {
    return H.capture(function fn23072(arg1) {
      const value = env[2];
      return arg1 !== value;
    }, env);
  }

  // F23073
  function make23073(env) {
    return H.capture(function fn23073() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[4] = 0;
      const value2 = H.generator(make31972(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23074 · _loop
  function make23074(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = H.scope(null);
            r7 = arg1;
            r3[0] = r7;
            r5 = r2[0];
            r4 = r5.find;
            r3 = make31973(r3);
            r5 = Reflect.apply(r4, r5, [r3]);
            if (r5) { block = 43; continue; }
            r0 = 1;
            return r0;
          case 43:
            r3 = r5.listenPort;
            if (!(typeof r3 === "number")) { block = 69; continue; }
            r3 = r5.listenPort;
            r0 = 0;
            if (r3 > r0) { block = 76; continue; }
          case 69:
            r8 = r7.port;
            block = 82; continue;
          case 76:
            r8 = r5.listenPort;
          case 82:
            r4 = r2[1];
            r3 = r4.push;
            r2 = {port: null, listenPort: null, degraded: null, host: null, scheme: null};
            r6 = r7.port;
            r2.port = r6;
            r2.listenPort = r8;
            r5 = r5.degraded;
            r1 = null;
            if (!(r5 == r1)) { block = 135; continue; }
            r6 = r7.port;
            r5 = r8 !== r6;
          case 135:
            r2.degraded = r5;
            r5 = r7.host;
            r2.host = r5;
            r5 = r7.scheme;
            r2.scheme = r5;
            r5 = r7.mode;
            if (r5) { block = 171; continue; }
            r5 = {};
            block = 189; continue;
          case 171:
            r6 = {mode: null};
            r7 = r7.mode;
            r6.mode = r7;
            r5 = r6;
          case 189:
            r10 = r2;
            r9 = r5;
            r5 = H.spread(r10, r9);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F23075
  function make23075(env) {
    return H.capture(function fn23075(arg1) {
      return arg1.port;
    }, env);
  }

  // F23076
  function make23076(env) {
    return H.capture(function fn23076(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = H.scope(null);
      r2 = arg1;
      r1[0] = r2;
      r4 = r3[1];
      r5 = r4.port;
      if (!(r2 === r5)) {
        r5 = r3[0];
        r3 = r5.find;
        r1 = make31974(r1);
        r6 = Reflect.apply(r3, r5, [r1]);
        r1 = {port: null, host: null, scheme: null};
        r1.port = r2;
        if (!(r6)) {
          r3 = r4.host;
        } else {
          r3 = r6.host;
        }
        r1.host = r3;
        if (!(r6)) {
          r3 = r4.scheme;
        } else {
          r3 = r6.scheme;
        }
        r1.scheme = r3;
        r0 = null;
        r0 = r6 == r0;
        r3 = void 0;
        if (!(r0)) {
          r3 = r6.mode;
        }
        if (!(r3)) {
          r3 = {};
        } else {
          r5 = {mode: null};
          r6 = r6.mode;
          r5.mode = r6;
          r3 = r5;
        }
        r8 = r1;
        r7 = r3;
        r3 = H.spread(r8, r7);
        return r1;
      }
      r1 = {port: null, host: null, scheme: null};
      r1.port = r2;
      r2 = r4.host;
      r1.host = r2;
      r2 = r4.scheme;
      r1.scheme = r2;
      r2 = r4.mode;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {mode: null};
        r4 = r4.mode;
        r3.mode = r4;
        r2 = r3;
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F23077
  function make23077(env) {
    return H.capture(function fn23077(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make31975(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23078
  function make23078(env) {
    return H.capture(function fn23078(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[6] = 0;
      scope[7] = 0;
      const value3 = H.generator(make31976(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23079
  function make23079(env) {
    return H.capture(function fn23079(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      const value2 = arguments[2];
      scope[2] = value2;
      scope[5] = 0;
      scope[6] = 0;
      const value3 = H.generator(make31977(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F23080
  function make23080(env) {
    return H.capture(function fn23080(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31978(scope));
    }, env);
  }

  // F23081
  function make23081(env) {
    return H.capture(function fn23081(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      const value2 = H.generator(make31979(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23082
  function make23082(env) {
    return H.capture(function fn23082() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31980(scope));
    }, env);
  }

  // F23083
  function make23083(env) {
    return H.capture(function fn23083() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[3] = 0;
      return H.generator(make31981(scope));
    }, env);
  }

  // F23084
  function make23084(env) {
    return H.capture(function fn23084() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[3] = 0;
      return H.generator(make31982(scope));
    }, env);
  }

  // F23085
  function make23085(env) {
    return H.capture(function fn23085() {
      var r0, r1, r2, r3;
      r1 = env.p;
      r3 = r1[15];
      r2 = env;
      r2 = r2[0];
      if (!(!(r3 === r2))) {
        r0 = null;
        r1[15] = r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F23086
  function make23086(env) {
    return H.capture(function fn23086() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      const value2 = H.generator(make31983(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F23087
  function make23087(env) {
    return H.capture(function fn23087(arg1) {
      const get_port = arg1.port;
      const get_listenPort = arg1.listenPort;
      const get_host = arg1.host;
      const get_scheme = arg1.scheme;
      const value = {port: null, listenPort: null, host: null, scheme: null};
      value.port = get_port;
      value.listenPort = get_listenPort;
      value.host = get_host;
      value.scheme = get_scheme;
      return value;
    }, env);
  }

  // F23088
  function make23088(env) {
    return H.capture(function fn23088(arg1) {
      const get_port = arg1.port;
      const value = env[8];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F23089
  function make23089(env) {
    return H.capture(function fn23089(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = new RegExp("^\\d{1,3}$", "");
      r1 = r2.test;
      r2 = Reflect.apply(r1, r2, [r3]);
      r1 = -1;
      if (r2) {
        r2 = globalThis;
        r2 = H.globalValue("Number");
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F23090
  function make23090(env) {
    return H.capture(function fn23090(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = 0;
      r1 = r3 < r0;
      if (!(r1)) {
        r0 = 255;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  // F23091
  function make23091(env) {
    return H.capture(function fn23091(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r0 = env;
      r3 = r0[0];
      r0 = r3 === r5;
      if (!(r0)) {
        r2 = r3.endsWith;
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r4 = r1.concat;
        r1 = ".";
        r1 = Reflect.apply(r4, r1, [r5]);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F23092
  function make23092(env) {
    return H.capture(function fn23092(arg1) {
      const get_listenPort = arg1.listenPort;
      const value = env[0];
      return get_listenPort === value;
    }, env);
  }

  // F31969 · allowed
  function make31969(env) {
    return H.capture(function allowed(arg1, arg2) {
    }, env);
  }

  // F31970
  function make31970(env) {
    return H.capture(function fn31970(arg1) {
      return arg1.url;
    }, env);
  }

  // F31971
  function make31971(env) {
    return H.capture(function fn31971(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r8 = arg1;
      r5 = r8.length;
      r0 = 0;
      r3 = r5 > r0;
      if (r3) {
        r7 = env;
        r9 = arg2;
        r5 = r7[3];
        r6 = r7[1];
        r6 = r6[r9];
        r6 = r6.channel;
        if (!(typeof r5 === "function")) {
          r13 = "Trying to call a non-function";
          r5 = H.invalid(r13);
        }
        r12 = r7[2];
        r5 = "lan";
        if (!(r12 === r5)) {
          r9 = "direct";
          if (!(r12 === r9)) {
            r9 = "wan";
            if (!(r12 === r9)) {
              r9 = "ipv6";
              if (!(r12 === r9)) {
                r10 = "tunnel";
                if (!(r12 === r10)) {
                  r11 = "p2p";
                  r1 = true;
                  if (!(!(r12 === r11))) {
                    r1 = r6 === r11;
                  }
                } else {
                  r1 = r6 === r10;
                }
              } else {
                r1 = r6 === r9;
              }
            } else {
              r9 = "relay";
              r1 = r6 === r9;
            }
          } else {
            r2 = r6 === r5;
            if (r2) {
              r9 = r8.length;
              r2 = r9 > r0;
            }
            if (r2) {
              r7 = r7[0];
              r2 = r8 === r7;
            }
            r1 = r2;
          }
        } else {
          r1 = r6 === r5;
        }
        r3 = r1;
      }
      return r3;
    }, env);
  }

  // F31972 · ?anon_0_
  function make31972(env) {
    return H.capture(function fn31972() {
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
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 829; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = 4000;
              r14 = env.p;
              r13 = globalThis;
              r12 = "/";
              r11 = "";
              r10 = 4;
              r9 = null;
              r8 = 500;
              if (r18 === r7) { block = 795; continue; }
            case 76:
              handler = 747;
              r2 = r4;
              r1[6] = r4;
              r18 = r1[5];
              if (r17 === r18) { block = 635; continue; }
              if (r5 === r18) { block = 311; continue; }
              if (r4 === r18) { block = 279; continue; }
              if (r7 === r18) { block = 237; continue; }
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 186; continue; }
              r18 = r1[1];
              r18[5] = r0;
              r18 = r18[5];
              r18 = r18.status;
              r19 = r18 < r8;
              r1[4] = r17;
              r18 = r1[1];
              r20 = H.globalValue("clearTimeout");
              r18 = r18[4];
              r18 = Reflect.apply(r20, r16, [r18]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r19;
              return r18;
            case 186:
              handler = 747;
              r1[4] = r17;
              r18 = r1[1];
              r19 = H.globalValue("clearTimeout");
              r18 = r18[4];
              r18 = Reflect.apply(r19, r16, [r18]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 228:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 237:
              handler = 747;
              r1[4] = r17;
              r18 = r1[1];
              r19 = H.globalValue("clearTimeout");
              r18 = r18[4];
              r18 = Reflect.apply(r19, r16, [r18]);
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: false, done: true};
              return r18;
            case 279:
              handler = 747;
              r19 = r1[1];
              r18 = r1[3];
              r6 = r18;
              r1[4] = r17;
              r20 = H.globalValue("clearTimeout");
              r19 = r19[4];
              r19 = Reflect.apply(r20, r16, [r19]);
              throw r18;
            case 311:
              handler = 747;
              if (r3 === r5) { block = 626; continue; }
              if (r3 === r4) { block = 607; continue; }
              r18 = r1[1];
              r19 = r1[2];
              r19 = r19[8];
              r19 = r19.url;
              r18[1] = r19;
              r18 = r18[1];
              if (!r18) { block = 592; continue; }
              r18 = r1[2];
              r18 = r18[8];
              r18 = r18.externalUrl;
              if (r18) { block = 592; continue; }
              r18 = r1[1];
              r20 = new RegExp("^https?:\\/\\/[^/]+", "i");
              r19 = r20.exec;
              r18 = r18[1];
              r19 = Reflect.apply(r19, r20, [r18]);
              r20 = r19 == r9;
              r18 = void 0;
              if (r20) { block = 421; continue; }
              r18 = r19[0];
            case 421:
              handler = 747;
              r19 = r1[1];
              r19[2] = r18;
              r18 = r19[2];
              if (r18) { block = 451; continue; }
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: true, done: true};
              return r18;
            case 451:
              handler = 747;
              r18 = H.globalValue("AbortController");
              r20 = void 0;
              r24 = r20;
              r18 = Reflect.construct(r18, []);
              r18 = H.isObject(r18) ? r18 : r20;
              r19[3] = r18;
              r21 = H.globalValue("setTimeout");
              r20 = r19[0];
              r18 = make36677(r19);
              r18 = Reflect.apply(r21, r16, [r18, r20]);
              r19[4] = r18;
              r21 = r1[1];
              r1[4] = r4;
              r20 = H.globalValue("fetch");
              r19 = r21[2];
              r18 = H.globalValue("HermesInternal");
              r18 = r18.concat;
              r19 = Reflect.apply(r18, r11, [r19, r12]);
              r18 = {method: "HEAD", cache: "no-store", signal: null};
              r21 = r21[3];
              r21 = r21.signal;
              r18.signal = r21;
              r19 = Reflect.apply(r20, r16, [r19, r18]);
              r1[5] = r10;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 592:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: true, done: true};
              return r18;
            case 607:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 626:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 635:
              handler = 747;
              if (r3 === r5) { block = 738; continue; }
              if (r3 === r4) { block = 719; continue; }
              r1[2] = r14;
              r18 = H.scope(null);
              r1[1] = r18;
              r18[0] = r16;
              r19 = r1[0];
              if (!(r19 === r16)) { block = 672; continue; }
              r19 = r15;
            case 672:
              handler = 747;
              r18[0] = r19;
              r18[1] = r16;
              r18[2] = r16;
              r18[3] = r16;
              r18[4] = r16;
              r18[5] = r16;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r18 = {value: void 0, done: false};
              return r18;
            case 719:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 738:
              handler = 747;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 747:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[3] = r18;
              r18 = r1[4];
              if (r17 === r18) { block = 786; continue; }
              if (r5 === r18) { block = 777; continue; }
              r1[5] = r7;
              block = 76; continue;
            case 777:
              handler = -1;
              r1[5] = r4;
              block = 76; continue;
            case 786:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 795:
              handler = -1;
              if (r3 === r5) { block = 827; continue; }
              if (r3 === r4) { block = 815; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 815:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 827:
              handler = -1;
              throw r0;
            case 829:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31973
  function make31973(env) {
    return H.capture(function fn31973(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3;
      if (r1) {
        r2 = env;
        r3 = r3.port;
        r2 = r2[0];
        r2 = r2.port;
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  // F31974
  function make31974(env) {
    return H.capture(function fn31974(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      return get_port === value;
    }, env);
  }

  // F31975 · ?anon_0_
  function make31975(env) {
    return H.capture(function fn31975(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 405; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 368; continue; }
              handler = 357;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 224; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 121:
              handler = 357;
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r12 = r8[38];
              r16 = r7[0];
              r14 = r7[1];
              r13 = r7[2];
              r17 = void 0;
              r15 = {switchPage: true};
              r7 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 196:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 215:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 224:
              handler = 357;
              r5 = 1;
              if (r3 === r5) { block = 348; continue; }
              if (r3 === r4) { block = 329; continue; }
              r9 = env.p;
              r1[4] = r9;
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = void 0;
              r8[1] = r10;
              r8[2] = r10;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r10)) { block = 282; continue; }
              r7 = r9[6];
            case 282:
              handler = 357;
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r10)) { block = 302; continue; }
              r9 = r9[23];
              r7 = Reflect.apply(r9, r10, []);
            case 302:
              handler = 357;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 329:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 348:
              handler = 357;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 357:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 368:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 403; continue; }
              if (r3 === r4) { block = 391; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 391:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 403:
              handler = -1;
              throw r0;
            case 405:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31976 · ?anon_0_
  function make31976(env) {
    return H.capture(function fn31976(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 430; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 393; continue; }
              handler = 382;
              r2 = r4;
              r1[7] = r4;
              r7 = r1[6];
              r5 = 0;
              if (r5 === r7) { block = 224; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 121:
              handler = 382;
              if (r3 === r5) { block = 215; continue; }
              if (r3 === r4) { block = 196; continue; }
              r7 = r1[4];
              r8 = r1[5];
              r12 = r8[38];
              r16 = r7[0];
              r14 = r7[1];
              r13 = r7[2];
              r17 = void 0;
              r15 = {switchPage: false};
              r7 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 196:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 215:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 224:
              handler = 382;
              r5 = 1;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 354; continue; }
              r9 = env.p;
              r1[5] = r9;
              r8 = H.scope(null);
              r1[4] = r8;
              r10 = void 0;
              r8[1] = r10;
              r8[2] = r10;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r10)) { block = 285; continue; }
              r7 = r9[6];
            case 285:
              handler = 382;
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r10)) { block = 327; continue; }
              r12 = r9[21];
              r1[3] = r12;
              r11 = null;
              if (!(r12 == r11)) { block = 323; continue; }
              r9 = r9[24];
              r9 = Reflect.apply(r9, r10, []);
              r1[3] = r9;
            case 323:
              handler = 382;
              r7 = r1[3];
            case 327:
              handler = 382;
              r8[2] = r7;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 354:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 373:
              handler = 382;
              r2 = r6;
              r1[7] = r6;
              throw r0;
            case 382:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[7] = r6;
              throw r5;
            case 393:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 416; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 416:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 428:
              handler = -1;
              throw r0;
            case 430:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F31977 · ?anon_0_
  function make31977(env) {
    return H.capture(function fn31977(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 477; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 440; continue; }
              handler = 429;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 296; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 121:
              handler = 429;
              if (r3 === r5) { block = 287; continue; }
              if (r3 === r4) { block = 268; continue; }
              r7 = r1[3];
              r8 = r1[4];
              r12 = r8[38];
              r11 = {scheme: "http", host: "127.0.0.1", port: null, path: null, mode: "webapp"};
              r9 = r7[0];
              r9 = r9.port;
              r11.port = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[6];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.hostWebPath;
              r8 = r7[0];
              r8 = r8.token;
              r8 = Reflect.apply(r9, r10, [r8]);
              r11.path = r8;
              r14 = r7[1];
              r13 = r7[2];
              r15 = {switchPage: true};
              r17 = void 0;
              r16 = r11;
              r7 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 268:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 287:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 296:
              handler = 429;
              r5 = 1;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 401; continue; }
              r9 = env.p;
              r1[4] = r9;
              r8 = H.scope(null);
              r1[3] = r8;
              r10 = void 0;
              r8[1] = r10;
              r8[2] = r10;
              r7 = r1[0];
              r8[0] = r7;
              r7 = r1[1];
              if (!(r7 === r10)) { block = 354; continue; }
              r7 = r9[6];
            case 354:
              handler = 429;
              r8[1] = r7;
              r7 = r1[2];
              if (!(r7 === r10)) { block = 374; continue; }
              r9 = r9[23];
              r7 = Reflect.apply(r9, r10, []);
            case 374:
              handler = 429;
              r8[2] = r7;
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 401:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 420:
              handler = 429;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 429:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 440:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 463; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 463:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 475:
              handler = -1;
              throw r0;
            case 477:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F31978 · ?anon_0_
  function make31978(env) {
    return H.capture(function fn31978(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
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
              if (r0 === r4) { block = 2898; continue; }
              r0 = arg2;
              r3 = arg1;
              r27 = r2;
              r7 = 3;
              r26 = 4;
              r5 = 1;
              r25 = 0;
              r24 = void 0;
              r23 = true;
              r22 = "ready";
              r21 = null;
              r20 = "misc.preview.noAddress";
              r19 = 5;
              r18 = "starting";
              r17 = "misc.preview.noDevice";
              r16 = "error";
              r15 = "misc.preview.unsupported";
              r14 = "webapp";
              r13 = "preview";
              r12 = env.p;
              r11 = 6;
              r10 = " / ";
              r9 = "misc.preview.portMissing";
              r8 = "misc.preview.portFailed";
              if (r27 === r7) { block = 2864; continue; }
            case 110:
              handler = 2816;
              r2 = r4;
              r1[9] = r4;
              r27 = r1[8];
              if (r25 === r27) { block = 1502; continue; }
              if (r5 === r27) { block = 1463; continue; }
              if (r4 === r27) { block = 1424; continue; }
              if (r7 === r27) { block = 1399; continue; }
              if (r26 === r27) { block = 1151; continue; }
              if (r19 === r27) { block = 935; continue; }
              if (r3 === r5) { block = 926; continue; }
              if (r3 === r4) { block = 891; continue; }
              r27 = r1[4];
              r28 = r1[5];
              r27[15] = r0;
              r30 = r28[33];
              r29 = r27[15];
              r28 = r27[12];
              r28 = Reflect.apply(r30, r24, [r29, r28]);
              r27[16] = r28;
              r30 = r27[16];
              r29 = r30.find;
              r28 = make36682(r27);
              r28 = Reflect.apply(r29, r30, [r28]);
              r27[17] = r28;
              r27 = r27[17];
              r30 = r1[4];
              if (r27) { block = 595; continue; }
              r29 = r30[16];
              r28 = r29.find;
              r27 = make36683(r30);
              r27 = Reflect.apply(r28, r29, [r27]);
              r30[18] = r27;
              r27 = r30[18];
              r28 = null;
              if (!r27) { block = 320; continue; }
              r27 = r1[4];
              r32 = r1[5];
              r31 = r32[32];
              r29 = r27[18];
              r32 = r32[46];
              r27 = r27[6];
              r27 = r27.url;
              r27 = Reflect.apply(r32, r24, [r27]);
              r28 = Reflect.apply(r31, r24, [r29, r27]);
            case 320:
              handler = 2816;
              r31 = r1[4];
              r27 = r1[5];
              r31[19] = r28;
              r29 = r27[28];
              r28 = r31[14];
              r27 = {};
              r36 = r31[6];
              r37 = r27;
              r32 = H.spread(r37, r36);
              r32 = r31[7];
              H.own(r27, "kind", r32);
              r31 = r31[19];
              r32 = r22;
              if (r31) { block = 409; continue; }
              r31 = r1[4];
              r31 = r31[1];
              r33 = r31.switchPage;
              r31 = r16;
              if (r33) { block = 406; continue; }
              r33 = r1[4];
              r33 = r33[6];
              r31 = r33.phase;
            case 406:
              handler = 2816;
              r32 = r31;
            case 409:
              handler = 2816;
              r31 = r1[4];
              H.own(r27, "phase", r32);
              r32 = r31[18];
              r31 = r1[4];
              if (r32) { block = 441; continue; }
              r32 = r31[6];
              r32 = r32.port;
              block = 450; continue;
            case 441:
              handler = 2816;
              r31 = r31[18];
              r32 = r31.port;
            case 450:
              handler = 2816;
              r31 = r1[4];
              H.own(r27, "port", r32);
              r32 = r31[16];
              H.own(r27, "ports", r32);
              r32 = r31[19];
              H.own(r27, "url", r32);
              r31 = r31[1];
              r32 = r31.switchPage;
              r31 = null;
              if (r32) { block = 509; continue; }
              r32 = r1[4];
              r32 = r32[6];
              r31 = r32.externalUrl;
            case 509:
              handler = 2816;
              r33 = r1[4];
              H.own(r27, "externalUrl", r31);
              r32 = r33[2];
              r31 = {port: null};
              r33 = r33[0];
              r33 = r33.port;
              r31.port = r33;
              r31 = Reflect.apply(r32, r24, [r8, r31]);
              H.own(r27, "message", r31);
              r27 = Reflect.apply(r29, r24, [r28, r27]);
              r1[7] = r25;
              r27 = r1[5];
              r27 = r27[17];
              r27 = Reflect.apply(r27, r24, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 595:
              handler = 2816;
              r27 = r1[5];
              r31 = r30[12];
              r29 = r31.filter;
              r28 = make36684(r30);
              r28 = Reflect.apply(r29, r31, [r28]);
              r30[20] = r28;
              r29 = r27[28];
              r28 = r30[14];
              r27 = {kind: null, phase: "ready", port: null, ports: null, url: null, externalUrl: null, message: null};
              r31 = r30[7];
              r27.kind = r31;
              r30 = r30[1];
              r31 = r30.switchPage;
              r30 = r1[4];
              if (r31) { block = 676; continue; }
              r31 = r30[6];
              r31 = r31.port;
              block = 685; continue;
            case 676:
              handler = 2816;
              r30 = r30[0];
              r31 = r30.port;
            case 685:
              handler = 2816;
              r30 = r1[4];
              r27.port = r31;
              r31 = r30[16];
              r27.ports = r31;
              r30 = r30[1];
              r31 = r30.switchPage;
              r30 = r1[4];
              if (r31) { block = 729; continue; }
              r31 = r30[6];
              r31 = r31.url;
              block = 756; continue;
            case 729:
              handler = 2816;
              r32 = r1[5];
              r33 = r32[32];
              r32 = r30[17];
              r30 = r30[0];
              r30 = r30.path;
              r31 = Reflect.apply(r33, r24, [r32, r30]);
            case 756:
              handler = 2816;
              r30 = r1[4];
              r27.url = r31;
              r30 = r30[1];
              r30 = r30.switchPage;
              r31 = null;
              if (r30) { block = 793; continue; }
              r30 = r1[4];
              r30 = r30[6];
              r31 = r30.externalUrl;
            case 793:
              handler = 2816;
              r30 = r1[4];
              r27.externalUrl = r31;
              r30 = r30[20];
              r30 = r30.length;
              r31 = r30 > r25;
              r30 = null;
              if (!r31) { block = 872; continue; }
              r33 = r1[4];
              r32 = r33[2];
              r31 = {ports: null};
              r35 = r33[20];
              r34 = r35.map;
              r33 = make36685(r24);
              r34 = Reflect.apply(r34, r35, [r33]);
              r33 = r34.join;
              r33 = Reflect.apply(r33, r34, [r10]);
              r31.ports = r33;
              r30 = Reflect.apply(r32, r24, [r9, r31]);
            case 872:
              handler = 2816;
              r27.message = r30;
              r27 = Reflect.apply(r29, r24, [r28, r27]);
              r1[7] = r5;
              block = 1364; continue;
            case 891:
              handler = 2816;
              r1[7] = r25;
              r27 = r1[5];
              r27 = r27[17];
              r27 = Reflect.apply(r27, r24, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 926:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 935:
              handler = 2816;
              if (r3 === r5) { block = 1142; continue; }
              if (r3 === r4) { block = 1107; continue; }
              r27 = r1[4];
              r28 = r1[5];
              r28 = r28[18];
              r27 = r27[14];
              r27 = Reflect.apply(r28, r24, [r27]);
              if (r27) { block = 1008; continue; }
              r1[7] = r25;
              r27 = r1[5];
              r27 = r27[17];
              r27 = Reflect.apply(r27, r24, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1008:
              handler = 2816;
              r30 = r1[4];
              r31 = r1[5];
              r29 = r31[5];
              r28 = r29.start;
              r27 = {ports: null, headers: null};
              r32 = r30[13];
              r27.ports = r32;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[9];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.authHeaders;
              r30 = r30[5];
              r30 = Reflect.apply(r31, r24, [r30]);
              r27.headers = r30;
              r28 = Reflect.apply(r28, r29, [r27]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 1107:
              handler = 2816;
              r1[7] = r25;
              r27 = r1[5];
              r27 = r27[17];
              r27 = Reflect.apply(r27, r24, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1142:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1151:
              handler = 2816;
              r30 = r1[4];
              r27 = r1[5];
              r28 = r1[6];
              r6 = r28;
              r1[7] = r5;
              r30[21] = r28;
              r29 = r27[28];
              r28 = r30[14];
              r27 = {};
              r36 = r30[6];
              r37 = r27;
              r31 = H.spread(r37, r36);
              r31 = r30[7];
              H.own(r27, "kind", r31);
              r30 = r30[1];
              r30 = r30.switchPage;
              r31 = r16;
              if (r30) { block = 1234; continue; }
              r30 = r1[4];
              r30 = r30[6];
              r31 = r30.phase;
            case 1234:
              handler = 2816;
              r30 = r1[4];
              H.own(r27, "phase", r31);
              r30 = r30[1];
              r31 = r30.switchPage;
              r30 = r1[4];
              if (r31) { block = 1272; continue; }
              r31 = r30[6];
              r31 = r31.port;
              block = 1281; continue;
            case 1272:
              handler = 2816;
              r30 = r30[0];
              r31 = r30.port;
            case 1281:
              handler = 2816;
              r30 = r1[4];
              H.own(r27, "port", r31);
              r30 = r30[1];
              r30 = r30.switchPage;
              r32 = null;
              if (r30) { block = 1320; continue; }
              r30 = r1[4];
              r30 = r30[6];
              r32 = r30.externalUrl;
            case 1320:
              handler = 2816;
              r30 = r1[4];
              r31 = r1[5];
              H.own(r27, "externalUrl", r32);
              r32 = r31[30];
              r31 = r30[21];
              r30 = r30[2];
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              H.own(r27, "message", r30);
              r27 = Reflect.apply(r29, r24, [r28, r27]);
            case 1364:
              handler = 2816;
              r1[7] = r25;
              r27 = r1[5];
              r27 = r27[17];
              r27 = Reflect.apply(r27, r24, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 1399:
              handler = 2816;
              r28 = r1[5];
              r27 = r1[6];
              r6 = r27;
              r1[7] = r25;
              r28 = r28[17];
              r28 = Reflect.apply(r28, r24, []);
              throw r27;
            case 1424:
              handler = 2816;
              if (r3 === r5) { block = 1454; continue; }
              if (!(r3 === r4)) { block = 1707; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1454:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1463:
              handler = 2816;
              if (r3 === r5) { block = 1493; continue; }
              if (!(r3 === r4)) { block = 1707; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 1493:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1502:
              handler = 2816;
              if (r3 === r5) { block = 2807; continue; }
              if (r3 === r4) { block = 2788; continue; }
              r1[5] = r12;
              r27 = H.scope(r12);
              r1[4] = r27;
              r28 = r1[0];
              r27[0] = r28;
              r28 = r1[1];
              r27[1] = r28;
              r28 = r1[2];
              r27[2] = r28;
              r28 = r1[3];
              r27[3] = r28;
              r27[5] = r24;
              r27[6] = r24;
              r27[7] = r24;
              r27[8] = r24;
              r27[9] = r24;
              r27[10] = r24;
              r27[11] = r24;
              r27[12] = r24;
              r27[13] = r24;
              r27[14] = r24;
              r27[15] = r24;
              r27[16] = r24;
              r27[17] = r24;
              r27[18] = r24;
              r27[19] = r24;
              r27[20] = r24;
              r29 = r12[14];
              r29 = H.inc(r29);
              r12[14] = r29;
              r27[4] = r29;
              r29 = r12[12];
              r29 = r29 + r5;
              r12[12] = r29;
              r28 = Reflect.apply(r28, r24, []);
              r27[5] = r28;
              r28 = r27[5];
              if (!r28) { block = 1697; continue; }
              r28 = r12[22];
              if (r28 === r21) { block = 1697; continue; }
              r28 = r12[22];
              r27 = r27[5];
              r27 = r27.instanceId;
              if (!(r28 === r27)) { block = 2753; continue; }
            case 1697:
              handler = 2816;
              r28 = r12[15];
              if (r28) { block = 2726; continue; }
            case 1707:
              handler = 2816;
              r27 = r1[4];
              r29 = r1[5];
              r31 = r27[4];
              r30 = r29[14];
              if (!(r31 === r30)) { block = 2707; continue; }
              r30 = r27[3];
              r30 = Reflect.apply(r30, r24, []);
              r27[5] = r30;
              r29 = r29[8];
              r27[6] = r29;
              r27 = r27[1];
              r29 = r27.switchPage;
              r27 = r1[4];
              if (r29) { block = 1778; continue; }
              r29 = r27[6];
              r30 = r29.kind;
              block = 1800; continue;
            case 1778:
              handler = 2816;
              r27 = r27[0];
              r29 = r27.mode;
              r27 = r13;
              if (!(r29 === r14)) { block = 1797; continue; }
              r27 = r14;
            case 1797:
              handler = 2816;
              r30 = r27;
            case 1800:
              handler = 2816;
              r27 = r1[4];
              r29 = r1[5];
              r27[7] = r30;
              r30 = make36678(r27);
              r27[8] = r30;
              r29 = r29[5];
              r27 = r27[1];
              r27 = r27.switchPage;
              if (r29) { block = 1942; continue; }
              if (!r27) { block = 1923; continue; }
              r31 = r1[4];
              r32 = r1[5];
              r30 = r32[27];
              r29 = {};
              r36 = r32[7];
              r37 = r29;
              r32 = H.spread(r37, r36);
              r32 = r31[7];
              H.own(r29, "kind", r32);
              H.own(r29, "visible", r23);
              H.own(r29, "phase", r16);
              r32 = r31[0];
              r32 = r32.port;
              H.own(r29, "port", r32);
              r31 = r31[2];
              r31 = Reflect.apply(r31, r24, [r15]);
              H.own(r29, "message", r31);
              r29 = Reflect.apply(r30, r24, [r29]);
            case 1923:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 1942:
              handler = 2816;
              if (r27) { block = 1956; continue; }
              r30 = r1[5];
              r27 = r30[20];
              if (r27) { block = 1975; continue; }
            case 1956:
              handler = 2816;
              r29 = r1[4];
              r27 = r1[5];
              r29 = r29[3];
              r27[20] = r29;
              r30 = r27;
            case 1975:
              handler = 2816;
              r27 = r1[4];
              r29 = r27[5];
              if (r29) { block = 2023; continue; }
              r31 = r27[8];
              r29 = r27[2];
              r29 = Reflect.apply(r29, r24, [r17]);
              r29 = Reflect.apply(r31, r24, [r29]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 2023:
              handler = 2816;
              r29 = r27[5];
              r29 = r29.instanceId;
              r30[22] = r29;
              r29 = r27[3];
              r30[21] = r29;
              r29 = r27[6];
              r29 = r29.ports;
              r27[9] = r29;
              r31 = r27[9];
              r30 = r31.find;
              r29 = make36679(r27);
              r29 = Reflect.apply(r30, r31, [r29]);
              r27[10] = r29;
              r27 = r27[10];
              r27 = !r27;
              r29 = !r27;
              if (!r29) { block = 2122; continue; }
              r27 = r1[4];
              r30 = r27[10];
              r30 = r30.host;
              r27 = r27[0];
              r27 = r27.host;
              r29 = r30 === r27;
            case 2122:
              handler = 2816;
              if (!r29) { block = 2153; continue; }
              r27 = r1[4];
              r30 = r27[10];
              r30 = r30.scheme;
              r27 = r27[0];
              r27 = r27.scheme;
              r29 = r30 === r27;
            case 2153:
              handler = 2816;
              if (!r29) { block = 2182; continue; }
              r27 = r1[4];
              r30 = r27[10];
              r30 = r30.mode;
              r27 = r27[0];
              r27 = r27.mode;
              r29 = r30 === r27;
            case 2182:
              handler = 2816;
              r27 = r1[4];
              r27[11] = r29;
              r29 = r27[10];
              if (!r29) { block = 2207; continue; }
              r29 = r27[11];
              if (r29) { block = 2567; continue; }
            case 2207:
              handler = 2816;
              r29 = r1[5];
              r31 = r29[34];
              r30 = r27[9];
              r29 = r27[0];
              r29 = Reflect.apply(r31, r24, [r30, r29]);
              r27[12] = r29;
              r31 = r27[12];
              r30 = r31.map;
              r29 = make36680(r27);
              r29 = Reflect.apply(r30, r31, [r29]);
              r27[13] = r29;
              r31 = r27[13];
              r30 = r31.some;
              r29 = make36681(r24);
              r30 = Reflect.apply(r30, r31, [r29]);
              r29 = r1[4];
              if (r30) { block = 2530; continue; }
              r30 = r29[1];
              r33 = r30.switchPage;
              r32 = r1[4];
              r30 = r1[5];
              r31 = r30[27];
              r30 = {};
              r36 = r32[6];
              r37 = r30;
              r34 = H.spread(r37, r36);
              if (r33) { block = 2336; continue; }
              H.own(r30, "message", r21);
              r33 = Reflect.apply(r31, r24, [r30]);
              block = 2433; continue;
            case 2336:
              handler = 2816;
              r33 = r32[7];
              H.own(r30, "kind", r33);
              H.own(r30, "visible", r23);
              H.own(r30, "phase", r18);
              r33 = r32[0];
              r33 = r33.port;
              H.own(r30, "port", r33);
              r33 = r32[6];
              r34 = r33.port;
              r32 = r32[0];
              r33 = r32.port;
              r32 = null;
              if (!(r34 === r33)) { block = 2410; continue; }
              r33 = r1[4];
              r33 = r33[6];
              r32 = r33.url;
            case 2410:
              handler = 2816;
              H.own(r30, "url", r32);
              H.own(r30, "externalUrl", r21);
              H.own(r30, "message", r21);
              r30 = Reflect.apply(r31, r24, [r30]);
            case 2433:
              handler = 2816;
              r31 = r1[4];
              r30 = r1[5];
              r30 = r30[16];
              r30 = Reflect.apply(r30, r24, []);
              r31[14] = r30;
              r30 = r1[4];
              r31 = r1[5];
              r1[7] = r4;
              r32 = r31[0];
              r31 = r31[1];
              r31 = r31[8];
              r31 = Reflect.apply(r32, r24, [r31]);
              r31 = r31.ensureLocalNetworkForHost;
              r30 = r30[0];
              r30 = r30.host;
              r31 = Reflect.apply(r31, r24, [r30]);
              r1[8] = r19;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r30 = {value: null, done: false};
              r30.value = r31;
              return r30;
            case 2530:
              handler = 2816;
              r30 = r29[8];
              r29 = r29[2];
              r29 = Reflect.apply(r29, r24, [r20]);
              r29 = Reflect.apply(r30, r24, [r29]);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r29 = {value: void 0, done: true};
              return r29;
            case 2567:
              handler = 2816;
              r27 = r27[1];
              r27 = r27.switchPage;
              if (!r27) { block = 2688; continue; }
              r30 = r1[4];
              r31 = r1[5];
              r29 = r31[27];
              r27 = {};
              r36 = r30[6];
              r37 = r27;
              r32 = H.spread(r37, r36);
              r32 = r30[7];
              H.own(r27, "kind", r32);
              H.own(r27, "visible", r23);
              H.own(r27, "phase", r22);
              r32 = r30[0];
              r32 = r32.port;
              H.own(r27, "port", r32);
              r32 = r31[32];
              r31 = r30[10];
              r30 = r30[0];
              r30 = r30.path;
              r30 = Reflect.apply(r32, r24, [r31, r30]);
              H.own(r27, "url", r30);
              H.own(r27, "externalUrl", r21);
              H.own(r27, "message", r21);
              r27 = Reflect.apply(r29, r24, [r27]);
            case 2688:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 2707:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: void 0, done: true};
              return r27;
            case 2726:
              handler = 2816;
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 2753:
              handler = 2816;
              r27 = r12[44];
              r28 = Reflect.apply(r27, r24, []);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r27 = {value: null, done: false};
              r27.value = r28;
              return r27;
            case 2788:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r27 = {value: null, done: true};
              r27.value = r0;
              return r27;
            case 2807:
              handler = 2816;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 2816:
              handler = -1;
              r27 = caught;
              r6 = r27;
              r1[6] = r27;
              r27 = r1[7];
              if (r25 === r27) { block = 2855; continue; }
              if (r5 === r27) { block = 2846; continue; }
              r1[8] = r26;
              block = 110; continue;
            case 2846:
              handler = -1;
              r1[8] = r7;
              block = 110; continue;
            case 2855:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 2864:
              handler = -1;
              if (r3 === r5) { block = 2896; continue; }
              if (r3 === r4) { block = 2884; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2884:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2896:
              handler = -1;
              throw r0;
            case 2898:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r37 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r37);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31979 · ?anon_0_
  function make31979(env) {
    return H.capture(function fn31979(arg1) {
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
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1301; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r16 = r2;
              r7 = 3;
              r15 = 4;
              r5 = 1;
              r14 = 0;
              r13 = void 0;
              r12 = env.p;
              r11 = 5;
              r10 = "misc.preview.portCloseFailed";
              r9 = null;
              r8 = 6;
              if (r16 === r7) { block = 1267; continue; }
            case 64:
              handler = 1219;
              r2 = r4;
              r1[9] = r4;
              r16 = r1[8];
              if (r14 === r16) { block = 1089; continue; }
              if (r5 === r16) { block = 773; continue; }
              if (r4 === r16) { block = 718; continue; }
              if (r7 === r16) { block = 693; continue; }
              if (r15 === r16) { block = 600; continue; }
              if (r11 === r16) { block = 201; continue; }
              if (r3 === r5) { block = 192; continue; }
              if (r3 === r4) { block = 157; continue; }
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[17];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 157:
              handler = 1219;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[17];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 192:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 201:
              handler = 1219;
              if (r3 === r5) { block = 591; continue; }
              if (r3 === r4) { block = 556; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r16[6] = r0;
              r17 = r17[18];
              r16 = r16[4];
              r16 = Reflect.apply(r17, r13, [r16]);
              if (r16) { block = 278; continue; }
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[17];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 278:
              handler = 1219;
              r16 = r1[4];
              r17 = r1[5];
              r19 = r17[33];
              r18 = r16[6];
              r17 = r16[2];
              r17 = Reflect.apply(r19, r13, [r18, r17]);
              r16[7] = r17;
              r18 = r16[7];
              r17 = r18.find;
              r16 = r16.p;
              r16 = make36688(r16);
              r16 = Reflect.apply(r17, r18, [r16]);
              r1[2] = r16;
              if (!(r16 == r9)) { block = 368; continue; }
              r16 = r1[4];
              r17 = r16[7];
              r16 = r16[7];
              r16 = r16.length;
              r16 = r16 - r5;
              r16 = r17[r16];
              r1[2] = r16;
            case 368:
              handler = 1219;
              r20 = r1[4];
              r16 = r1[2];
              r20[8] = r16;
              r16 = r20[8];
              r19 = r1[5];
              if (r16) { block = 426; continue; }
              r16 = r19[41];
              r17 = Reflect.apply(r16, r13, []);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 426:
              handler = 1219;
              r18 = r19[28];
              r17 = r20[4];
              r16 = {kind: null, phase: "ready", port: null, ports: null, url: null, externalUrl: null, message: null};
              r21 = r19[8];
              r21 = r21.kind;
              r16.kind = r21;
              r21 = r20[8];
              r21 = r21.port;
              r16.port = r21;
              r21 = r20[7];
              r16.ports = r21;
              r22 = r19[32];
              r21 = r20[8];
              r23 = r19[46];
              r20 = r19[8];
              r20 = r20.url;
              r20 = Reflect.apply(r23, r13, [r20]);
              r20 = Reflect.apply(r22, r13, [r21, r20]);
              r16.url = r20;
              r19 = r19[8];
              r19 = r19.externalUrl;
              r1[3] = r19;
              if (!(r19 == r9)) { block = 536; continue; }
              r1[3] = r9;
            case 536:
              handler = 1219;
              r19 = r1[3];
              r16.externalUrl = r19;
              r16 = Reflect.apply(r18, r13, [r17, r16]);
              r1[7] = r5;
              block = 658; continue;
            case 556:
              handler = 1219;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[17];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 591:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 600:
              handler = 1219;
              r19 = r1[4];
              r20 = r1[5];
              r6 = r1[6];
              r1[7] = r5;
              r18 = r20[28];
              r17 = r19[4];
              r16 = {};
              r24 = r20[8];
              r25 = r16;
              r20 = H.spread(r25, r24);
              r19 = r19[1];
              r19 = Reflect.apply(r19, r13, [r10]);
              H.own(r16, "message", r19);
              r16 = Reflect.apply(r18, r13, [r17, r16]);
            case 658:
              handler = 1219;
              r1[7] = r14;
              r16 = r1[5];
              r16 = r16[17];
              r16 = Reflect.apply(r16, r13, []);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 693:
              handler = 1219;
              r17 = r1[5];
              r16 = r1[6];
              r6 = r16;
              r1[7] = r14;
              r17 = r17[17];
              r17 = Reflect.apply(r17, r13, []);
              throw r16;
            case 718:
              handler = 1219;
              if (r3 === r5) { block = 764; continue; }
              if (r3 === r4) { block = 745; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 745:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 764:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 773:
              handler = 1219;
              if (r3 === r5) { block = 1080; continue; }
              if (r3 === r4) { block = 1061; continue; }
              r18 = r1[4];
              r16 = r1[5];
              r17 = r16[8];
              r20 = r17.ports;
              r19 = r20.filter;
              r17 = make36686(r18);
              r17 = Reflect.apply(r19, r20, [r17]);
              r18[2] = r17;
              r17 = r16[25];
              r17 = Reflect.apply(r17, r13, []);
              r18[3] = r17;
              r16 = r16[5];
              if (!r16) { block = 1022; continue; }
              r16 = r1[4];
              r17 = r16[3];
              if (!r17) { block = 1022; continue; }
              r16 = r16[2];
              r16 = r16.length;
              if (r16 === r14) { block = 1022; continue; }
              r17 = r1[4];
              r16 = r1[5];
              r16 = r16[16];
              r16 = Reflect.apply(r16, r13, []);
              r17[4] = r16;
              r19 = r17[2];
              r18 = r19.map;
              r16 = make36687(r17);
              r16 = Reflect.apply(r18, r19, [r16]);
              r17[5] = r16;
              r19 = r1[4];
              r20 = r1[5];
              r1[7] = r4;
              r18 = r20[5];
              r17 = r18.start;
              r16 = {ports: null, headers: null};
              r21 = r19[5];
              r16.ports = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[9];
              r20 = Reflect.apply(r21, r13, [r20]);
              r20 = r20.authHeaders;
              r19 = r19[3];
              r19 = Reflect.apply(r20, r13, [r19]);
              r16.headers = r19;
              r17 = Reflect.apply(r17, r18, [r16]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1022:
              handler = 1219;
              r16 = r1[5];
              r16 = r16[41];
              r17 = Reflect.apply(r16, r13, []);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 1061:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1080:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1089:
              handler = 1219;
              if (r3 === r5) { block = 1210; continue; }
              if (r3 === r4) { block = 1191; continue; }
              r1[5] = r12;
              r16 = H.scope(r12);
              r1[4] = r16;
              r16[1] = r13;
              r17 = r1[0];
              r16[0] = r17;
              r17 = r1[1];
              if (!(r17 === r13)) { block = 1136; continue; }
              r17 = r12[6];
            case 1136:
              handler = 1219;
              r16[1] = r17;
              r16[2] = r13;
              r16[3] = r13;
              r16[4] = r13;
              r16[5] = r13;
              r16[6] = r13;
              r16[7] = r13;
              r16[8] = r13;
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r16 = {value: void 0, done: false};
              return r16;
            case 1191:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 1210:
              handler = 1219;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1219:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[6] = r16;
              r16 = r1[7];
              if (r14 === r16) { block = 1258; continue; }
              if (r5 === r16) { block = 1249; continue; }
              r1[8] = r15;
              block = 64; continue;
            case 1249:
              handler = -1;
              r1[8] = r7;
              block = 64; continue;
            case 1258:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1267:
              handler = -1;
              if (r3 === r5) { block = 1299; continue; }
              if (r3 === r4) { block = 1287; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1287:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1299:
              handler = -1;
              throw r0;
            case 1301:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31980 · ?anon_0_
  function make31980(env) {
    return H.capture(function fn31980() {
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
              if (r0 === r4) { block = 253; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 216; continue; }
              handler = 205;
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
              handler = 205;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 205;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 205;
              r5 = 1;
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 177; continue; }
              r7 = env.p;
              r8 = r7[14];
              r8 = r8 + r5;
              r7[14] = r8;
              r8 = r7[44];
              r7 = void 0;
              r7 = Reflect.apply(r8, r7, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 177:
              handler = 205;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 196:
              handler = 205;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 205:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 216:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 251; continue; }
              if (r3 === r4) { block = 239; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 239:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 251:
              handler = -1;
              throw r0;
            case 253:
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

  // F31981 · ?anon_0_
  function make31981(env) {
    return H.capture(function fn31981() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 325; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              if (r10 === r7) { block = 291; continue; }
            case 47:
              handler = 256;
              r2 = r4;
              r1[0] = r4;
              r10 = r1[1];
              if (r9 === r10) { block = 139; continue; }
              if (r5 === r10) { block = 112; continue; }
              if (r3 === r5) { block = 103; continue; }
              if (r3 === r4) { block = 80; continue; }
              r1[3] = r9;
              block = 120; continue;
            case 80:
              handler = 256;
              r1[3] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 103:
              handler = 256;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 112:
              handler = 256;
              r6 = r1[2];
              r1[3] = r9;
            case 120:
              handler = 256;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 139:
              handler = 256;
              if (r3 === r5) { block = 247; continue; }
              if (r3 === r4) { block = 228; continue; }
              r11 = r8[5];
              if (!r11) { block = 209; continue; }
              r10 = r11.clearAssetCache;
              if (!(typeof r10 === "function")) { block = 209; continue; }
              r1[3] = r5;
              r10 = r11.clearAssetCache;
              r11 = Reflect.apply(r10, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 209:
              handler = 256;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 228:
              handler = 256;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 247:
              handler = 256;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 256:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[2] = r10;
              r10 = r1[3];
              if (r9 === r10) { block = 282; continue; }
              r1[1] = r5;
              block = 47; continue;
            case 282:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 291:
              handler = -1;
              if (r3 === r5) { block = 323; continue; }
              if (r3 === r4) { block = 311; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 311:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 323:
              handler = -1;
              throw r0;
            case 325:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F31982 · ?anon_0_
  function make31982(env) {
    return H.capture(function fn31982() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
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
              if (r0 === r4) { block = 315; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r10 = r2;
              r7 = 3;
              r5 = 1;
              r9 = 0;
              r8 = env.p;
              r8 = r8.p;
              if (r10 === r7) { block = 281; continue; }
            case 51:
              handler = 246;
              r2 = r4;
              r1[0] = r4;
              r10 = r1[1];
              if (r9 === r10) { block = 143; continue; }
              if (r5 === r10) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r9;
              block = 124; continue;
            case 84:
              handler = 246;
              r1[3] = r9;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 107:
              handler = 246;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 116:
              handler = 246;
              r6 = r1[2];
              r1[3] = r9;
            case 124:
              handler = 246;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 143:
              handler = 246;
              if (r3 === r5) { block = 237; continue; }
              if (r3 === r4) { block = 218; continue; }
              r11 = r8[5];
              if (r11) { block = 177; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: void 0, done: true};
              return r10;
            case 177:
              handler = 246;
              r1[3] = r5;
              r10 = r11.stop;
              r11 = Reflect.apply(r10, r11, []);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 218:
              handler = 246;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r10 = {value: null, done: true};
              r10.value = r0;
              return r10;
            case 237:
              handler = 246;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 246:
              handler = -1;
              r10 = caught;
              r6 = r10;
              r1[2] = r10;
              r10 = r1[3];
              if (r9 === r10) { block = 272; continue; }
              r1[1] = r5;
              block = 51; continue;
            case 272:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 281:
              handler = -1;
              if (r3 === r5) { block = 313; continue; }
              if (r3 === r4) { block = 301; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 301:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 313:
              handler = -1;
              throw r0;
            case 315:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  // F31983 · ?anon_0_
  function make31983(env) {
    return H.capture(function fn31983() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36;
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
              if (r0 === r4) { block = 1422; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r18 = r2;
              r7 = 3;
              r5 = 1;
              r17 = 0;
              r16 = void 0;
              r15 = env.p;
              r14 = 4;
              r13 = "closed";
              r12 = "misc.preview.portLost";
              r11 = "misc.preview.disconnected";
              r10 = "/";
              r9 = null;
              r8 = "error";
              if (r18 === r7) { block = 1388; continue; }
            case 74:
              handler = 1340;
              r2 = r4;
              r1[7] = r4;
              r18 = r1[6];
              if (r17 === r18) { block = 1222; continue; }
              if (r5 === r18) { block = 1042; continue; }
              if (r4 === r18) { block = 1017; continue; }
              if (r7 === r18) { block = 974; continue; }
              if (r3 === r5) { block = 965; continue; }
              if (r3 === r4) { block = 930; continue; }
              r18 = r1[2];
              r18[2] = r0;
              r18 = r18[2];
              r20 = r18.active;
              r18 = r1[2];
              r19 = r1[3];
              if (r20) { block = 290; continue; }
              r22 = r19[28];
              r21 = r18[1];
              r20 = r19[8];
              r20 = r20.visible;
              if (r20) { block = 189; continue; }
              r20 = r1[3];
              r20 = r20[7];
              block = 249; continue;
            case 189:
              handler = 1340;
              r24 = r1[2];
              r25 = r1[3];
              r23 = {};
              r27 = r25[7];
              r28 = r23;
              r26 = H.spread(r28, r27);
              H.own(r23, "phase", r8);
              r25 = r25[8];
              r25 = r25.port;
              H.own(r23, "port", r25);
              r24 = r24[0];
              r24 = Reflect.apply(r24, r16, [r11]);
              H.own(r23, "message", r24);
              r20 = r23;
            case 249:
              handler = 1340;
              r20 = Reflect.apply(r22, r16, [r21, r20]);
              r1[5] = r17;
              r20 = r1[3];
              r20 = r20[17];
              r20 = Reflect.apply(r20, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 290:
              handler = 1340;
              r21 = r19[33];
              r20 = r18[2];
              r19 = r19[8];
              r19 = r19.ports;
              r19 = Reflect.apply(r21, r16, [r20, r19]);
              r18[3] = r19;
              r21 = r18[3];
              r20 = r21.find;
              r19 = r18.p;
              r19 = make36689(r19);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[4] = r19;
              r18 = r18[4];
              if (r18) { block = 719; continue; }
              r18 = r1[3];
              r18 = r18[8];
              r18 = r18.port;
              if (r18 === r17) { block = 639; continue; }
              r21 = r1[2];
              r22 = r1[3];
              r19 = r21[3];
              r18 = r21[3];
              r18 = r18.length;
              r18 = r18 - r5;
              r18 = r19[r18];
              r21[5] = r18;
              r20 = r22[28];
              r19 = r21[1];
              r18 = {};
              r27 = r22[8];
              r28 = r18;
              r22 = H.spread(r28, r27);
              r22 = r21[3];
              H.own(r18, "ports", r22);
              r22 = r21[5];
              r23 = r22 == r9;
              r21 = void 0;
              if (r23) { block = 457; continue; }
              r21 = r22.port;
            case 457:
              handler = 1340;
              r1[1] = r21;
              if (!(r21 == r9)) { block = 482; continue; }
              r21 = r1[3];
              r21 = r21[8];
              r21 = r21.port;
              r1[1] = r21;
            case 482:
              handler = 1340;
              r21 = r1[2];
              r22 = r1[1];
              H.own(r18, "port", r22);
              r21 = r21[5];
              r22 = null;
              if (!r21) { block = 527; continue; }
              r21 = r1[2];
              r23 = r1[3];
              r23 = r23[32];
              r21 = r21[5];
              r22 = Reflect.apply(r23, r16, [r21, r10]);
            case 527:
              handler = 1340;
              r21 = r1[2];
              H.own(r18, "url", r22);
              r21 = r21[5];
              r22 = r1[2];
              if (r21) { block = 559; continue; }
              r21 = r22[0];
              r21 = Reflect.apply(r21, r16, [r11]);
              block = 592; continue;
            case 559:
              handler = 1340;
              r24 = r1[3];
              r23 = r22[0];
              r22 = {port: null};
              r24 = r24[8];
              r24 = r24.port;
              r22.port = r24;
              r21 = Reflect.apply(r23, r16, [r12, r22]);
            case 592:
              handler = 1340;
              H.own(r18, "message", r21);
              r18 = Reflect.apply(r20, r16, [r19, r18]);
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[17];
              r18 = Reflect.apply(r18, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 639:
              handler = 1340;
              r21 = r1[2];
              r22 = r1[3];
              r20 = r22[28];
              r19 = r21[1];
              r18 = {};
              r27 = r22[8];
              r28 = r18;
              r22 = H.spread(r28, r27);
              r21 = r21[3];
              H.own(r18, "ports", r21);
              r18 = Reflect.apply(r20, r16, [r19, r18]);
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[17];
              r18 = Reflect.apply(r18, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 719:
              handler = 1340;
              r18 = r1[2];
              r19 = r1[3];
              r19 = r19[8];
              r21 = r19.ports;
              r20 = r21.find;
              r19 = make36690(r18);
              r19 = Reflect.apply(r20, r21, [r19]);
              r18[6] = r19;
              r18 = r18[6];
              if (!r18) { block = 791; continue; }
              r18 = r1[2];
              r19 = r18[6];
              r19 = r19.listenPort;
              r18 = r18[4];
              r18 = r18.listenPort;
              if (r19 === r18) { block = 895; continue; }
            case 791:
              handler = 1340;
              r22 = r1[2];
              r21 = r1[3];
              r20 = r21[28];
              r19 = r22[1];
              r18 = {};
              r27 = r21[8];
              r28 = r18;
              r23 = H.spread(r28, r27);
              r23 = r22[3];
              H.own(r18, "ports", r23);
              r23 = r22[4];
              r23 = r23.port;
              H.own(r18, "port", r23);
              r23 = r21[32];
              r22 = r22[4];
              r24 = r21[46];
              r21 = r21[8];
              r21 = r21.url;
              r21 = Reflect.apply(r24, r16, [r21]);
              r21 = Reflect.apply(r23, r16, [r22, r21]);
              H.own(r18, "url", r21);
              r18 = Reflect.apply(r20, r16, [r19, r18]);
              r1[5] = r5;
              block = 982; continue;
            case 895:
              handler = 1340;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[17];
              r18 = Reflect.apply(r18, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 930:
              handler = 1340;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[17];
              r18 = Reflect.apply(r18, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 965:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 974:
              handler = 1340;
              r6 = r1[4];
              r1[5] = r5;
            case 982:
              handler = 1340;
              r1[5] = r17;
              r18 = r1[3];
              r18 = r18[17];
              r18 = Reflect.apply(r18, r16, []);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1017:
              handler = 1340;
              r19 = r1[3];
              r18 = r1[4];
              r6 = r18;
              r1[5] = r17;
              r19 = r19[17];
              r19 = Reflect.apply(r19, r16, []);
              throw r18;
            case 1042:
              handler = 1340;
              if (r3 === r5) { block = 1213; continue; }
              if (r3 === r4) { block = 1194; continue; }
              r18 = r1[3];
              r19 = r18[5];
              if (!r19) { block = 1175; continue; }
              r18 = r18[8];
              r18 = r18.phase;
              if (r18 === r13) { block = 1175; continue; }
              r18 = r1[3];
              r19 = r18[13];
              if (r19 > r17) { block = 1156; continue; }
              r19 = r1[2];
              r18 = r18[16];
              r18 = Reflect.apply(r18, r16, []);
              r19[1] = r18;
              r18 = r1[3];
              r1[5] = r4;
              r19 = r18[5];
              r18 = r19.status;
              r19 = Reflect.apply(r18, r19, []);
              r1[6] = r14;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 1156:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1175:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: void 0, done: true};
              return r18;
            case 1194:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1213:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1222:
              handler = 1340;
              if (r3 === r5) { block = 1331; continue; }
              if (r3 === r4) { block = 1312; continue; }
              r1[3] = r15;
              r18 = H.scope(r15);
              r1[2] = r18;
              r18[0] = r16;
              r19 = r1[0];
              if (!(r19 === r16)) { block = 1261; continue; }
              r19 = r15[6];
            case 1261:
              handler = 1340;
              r18[0] = r19;
              r18[1] = r16;
              r18[2] = r16;
              r18[3] = r16;
              r18[4] = r16;
              r18[5] = r16;
              r18[6] = r16;
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r18 = {value: void 0, done: false};
              return r18;
            case 1312:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r18 = {value: null, done: true};
              r18.value = r0;
              return r18;
            case 1331:
              handler = 1340;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1340:
              handler = -1;
              r18 = caught;
              r6 = r18;
              r1[4] = r18;
              r18 = r1[5];
              if (r17 === r18) { block = 1379; continue; }
              if (r5 === r18) { block = 1370; continue; }
              r1[6] = r7;
              block = 74; continue;
            case 1370:
              handler = -1;
              r1[6] = r4;
              block = 74; continue;
            case 1379:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1388:
              handler = -1;
              if (r3 === r5) { block = 1420; continue; }
              if (r3 === r4) { block = 1408; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1408:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1420:
              handler = -1;
              throw r0;
            case 1422:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36677
  function make36677(env) {
    return H.capture(function fn36677() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 19;
              r0 = env;
              r1 = r0[3];
              r0 = r1.abort;
              r0 = Reflect.apply(r0, r1, []);
              block = 21; continue;
            case 19:
              handler = -1;
              r0 = caught;
            case 21:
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

  // F36678 · fail
  function make36678(env) {
    return H.capture(function fail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arg1;
      r2 = r5[1];
      r7 = r2.switchPage;
      r6 = env.p;
      r3 = r6[27];
      r2 = {};
      if (!(r7)) {
        r8 = r5[6];
        r9 = r2;
        r7 = H.spread(r9, r8);
        H.own(r2, "message", r4);
        r0 = void 0;
        r1 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r8 = r6[7];
      r9 = r2;
      r6 = H.spread(r9, r8);
      r6 = r5[7];
      H.own(r2, "kind", r6);
      r0 = true;
      H.own(r2, "visible", r0);
      r6 = "error";
      H.own(r2, "phase", r6);
      r5 = r5[0];
      r5 = r5.port;
      H.own(r2, "port", r5);
      H.own(r2, "message", r4);
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F36679
  function make36679(env) {
    return H.capture(function fn36679(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F36680
  function make36680(env) {
    return H.capture(function fn36680(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = {};
            r13 = r2;
            r12 = r6;
            r3 = H.spread(r13, r12);
            r3 = env.p;
            r7 = r6.port;
            r5 = r3[29];
            r4 = env;
            r4 = r4[5];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r8 = H.scope(null);
            r8[0] = r4;
            r8[1] = r1;
            r8[2] = r1;
            r6 = r3[10];
            r3 = r6.get;
            r10 = Reflect.apply(r3, r6, [r7]);
            r8[1] = r10;
            if (!r10) { block = 209; continue; }
            r5 = r10.length;
            r3 = r4.length;
            if (!(r5 === r3)) { block = 209; continue; }
            r5 = r10.every;
            r3 = make23070(r8);
            r3 = Reflect.apply(r5, r10, [r3]);
            if (!r3) { block = 133; continue; }
            r9 = r4.every;
            r5 = make23071(r8);
            r3 = Reflect.apply(r9, r4, [r5]);
          case 133:
            if (r3) { block = 152; continue; }
            r3 = r6.set;
            r3 = Reflect.apply(r3, r6, [r7, r4]);
            r3 = r4;
            block = 223; continue;
          case 152:
            r9 = r4[0];
            r8[2] = r9;
            r5 = [];
            r5[0] = r9;
            r9 = r10.filter;
            r8 = make23072(r8);
            r12 = Reflect.apply(r9, r10, [r8]);
            r11 = 1;
            r13 = r5;
            r0 = H.append(r13, r12, r11);
            r8 = r6.set;
            r8 = Reflect.apply(r8, r6, [r7, r5]);
            r3 = r5;
            block = 223; continue;
          case 209:
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r7, r4]);
            r3 = r4;
          case 223:
            H.own(r2, "urls", r3);
            return r2;
        }
      }
    }, env);
  }

  // F36681
  function make36681(env) {
    return H.capture(function fn36681(arg1) {
      const get_urls = arg1.urls;
      const get_length = get_urls.length;
      return get_length === 0;
    }, env);
  }

  // F36682
  function make36682(env) {
    return H.capture(function fn36682(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F36683
  function make36683(env) {
    return H.capture(function fn36683(arg1) {
      const get_port = arg1.port;
      const value = env[6];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F36684
  function make36684(env) {
    return H.capture(function fn36684(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      const value = env[16];
      const get_some = value.some;
      const value2 = make38303(scope);
      const value3 = Reflect.apply(get_some, value, [value2]);
      return !value3;
    }, env);
  }

  // F36685
  function make36685(env) {
    return H.capture(function fn36685(arg1) {
      return arg1.port;
    }, env);
  }

  // F36686
  function make36686(env) {
    return H.capture(function fn36686(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      return get_port !== value;
    }, env);
  }

  // F36687
  function make36687(env) {
    return H.capture(function fn36687(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r2 = {};
            r13 = r2;
            r12 = r6;
            r3 = H.spread(r13, r12);
            r3 = env.p;
            r7 = r6.port;
            r5 = r3[29];
            r4 = env;
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4, r6]);
            r8 = H.scope(null);
            r8[0] = r4;
            r8[1] = r1;
            r8[2] = r1;
            r6 = r3[10];
            r3 = r6.get;
            r10 = Reflect.apply(r3, r6, [r7]);
            r8[1] = r10;
            if (!r10) { block = 209; continue; }
            r5 = r10.length;
            r3 = r4.length;
            if (!(r5 === r3)) { block = 209; continue; }
            r5 = r10.every;
            r3 = make23070(r8);
            r3 = Reflect.apply(r5, r10, [r3]);
            if (!r3) { block = 133; continue; }
            r9 = r4.every;
            r5 = make23071(r8);
            r3 = Reflect.apply(r9, r4, [r5]);
          case 133:
            if (r3) { block = 152; continue; }
            r3 = r6.set;
            r3 = Reflect.apply(r3, r6, [r7, r4]);
            r3 = r4;
            block = 223; continue;
          case 152:
            r9 = r4[0];
            r8[2] = r9;
            r5 = [];
            r5[0] = r9;
            r9 = r10.filter;
            r8 = make23072(r8);
            r12 = Reflect.apply(r9, r10, [r8]);
            r11 = 1;
            r13 = r5;
            r0 = H.append(r13, r12, r11);
            r8 = r6.set;
            r8 = Reflect.apply(r8, r6, [r7, r5]);
            r3 = r5;
            block = 223; continue;
          case 209:
            r5 = r6.set;
            r5 = Reflect.apply(r5, r6, [r7, r4]);
            r3 = r4;
          case 223:
            H.own(r2, "urls", r3);
            return r2;
        }
      }
    }, env);
  }

  // F36688
  function make36688(env) {
    return H.capture(function fn36688(arg1) {
      const get_port = arg1.port;
      const value = env[8];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F36689
  function make36689(env) {
    return H.capture(function fn36689(arg1) {
      const get_port = arg1.port;
      const value = env[8];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F36690
  function make36690(env) {
    return H.capture(function fn36690(arg1) {
      const get_port = arg1.port;
      const value = env[4];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  // F38303
  function make38303(env) {
    return H.capture(function fn38303(arg1) {
      const get_port = arg1.port;
      const value = env[0];
      const get_port2 = value.port;
      return get_port === get_port2;
    }, env);
  }

  return make1549(void 0);
};
