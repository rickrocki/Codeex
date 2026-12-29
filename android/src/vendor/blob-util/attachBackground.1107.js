// Metro 1107 · attachBackground
module.exports = function(H) {
  // F1108
  function make1108(env) {
    return H.capture(function module1107(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make8243(scope);
      scope[7] = make8244(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.attachBackground = make8242(scope);
      exports.config = make8240(scope);
      exports.fetch = make8241(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value10;
      const value11 = dependencies[0];
      const imported7 = metroRequire(value11);
      const get_default4 = imported7.default;
      const value12 = dependencies[4];
      const imported8 = metroRequire(value12);
      const value13 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value13;
      return void 0;
    }, env);
  }

  // F8240 · config
  function make8240(env) {
    return H.capture(function config(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = {fetch: null};
      value.fetch = make21300(scope);
      return value;
    }, env);
  }

  // F8241 · fetch
  function make8241(env) {
    return H.capture(function fetch() {
      const value = H.rest(arguments, 0);
      const value2 = env[6];
      const value3 = [];
      const value4 = {};
      value3[0] = value4;
      H.append(value3, value, 1);
      return Reflect.apply(value2, void 0, value3);
    }, env);
  }

  // F8242 · attachBackground
  function make8242(env) {
    return H.capture(function attachBackground(arg1) {
      const value = env[6];
      const value2 = {};
      return value(value2, "GET", "", null, null, arg1);
    }, env);
  }

  // F8243 · fetchWithOptions
  function make8243(env) {
    return H.capture(function fetchWithOptions(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r13 = arg1;
            r7[0] = r13;
            r11 = arg2;
            r7[1] = r11;
            r20 = arg3;
            r7[2] = r20;
            r5 = arg4;
            r7[3] = r5;
            r19 = arg5;
            r7[4] = r19;
            r6 = arguments[5];
            r2 = void 0;
            if (!(r6 === r2)) { block = 49; continue; }
            r6 = null;
          case 49:
            r9 = env;
            r7[5] = r6;
            r7[6] = r2;
            r7[7] = r2;
            r7[8] = r2;
            r7[9] = r2;
            r7[10] = r2;
            r7[11] = r2;
            r7[12] = r2;
            r7[13] = r2;
            r7[14] = r2;
            r7[15] = r2;
            r7[16] = r2;
            r7[17] = r2;
            r7[18] = r2;
            r7[19] = r2;
            r7[20] = r2;
            r7[21] = r2;
            r7[22] = r2;
            r7[24] = r2;
            r8 = make21301(r7);
            r7[23] = r8;
            r8 = make21302(r7);
            r7[25] = r8;
            r12 = r9[0];
            r8 = r9[1];
            r10 = r8[5];
            r10 = Reflect.apply(r12, r2, [r10]);
            r10 = r10.normalizeConfig;
            r15 = Reflect.apply(r10, r2, [r13]);
            r7[0] = r15;
            r3 = null;
            r1 = r6 === r3;
            r10 = null;
            if (!r1) { block = 225; continue; }
            r13 = r8[6];
            r13 = Reflect.apply(r12, r2, [r13]);
            r16 = r13.backgroundIdOf;
            r14 = r15.background;
            r13 = r9[5];
            r13 = r13.default;
            r10 = Reflect.apply(r16, r2, [r14, r13]);
          case 225:
            if (!(r6 == r3)) { block = 243; continue; }
            r13 = r10;
            if (!r13) { block = 240; continue; }
            r13 = r10.id;
          case 240:
            r6 = r13;
          case 243:
            if (!(r6 == r3)) { block = 260; continue; }
            r9 = r9[5];
            r9 = r9.default;
            r6 = Reflect.apply(r9, r2, []);
          case 260:
            r7[6] = r6;
            r9 = {uninit: true};
            r7[7] = r9;
            r4 = r5 != r3;
            r13 = null;
            if (!r4) { block = 324; continue; }
            if (!(typeof r5 === "object")) { block = 318; continue; }
            r9 = globalThis;
            r14 = H.globalValue("Array");
            r9 = r14.isArray;
            r9 = Reflect.apply(r9, r14, [r5]);
            r13 = null;
            if (!r9) { block = 324; continue; }
          case 318:
            r13 = "headers must be an object of header names and values";
          case 324:
            r14 = r5;
            if (!r13) { block = 336; continue; }
            r7[3] = r3;
            r14 = null;
          case 336:
            r16 = r14;
            if (!r16) { block = 379; continue; }
            r5 = globalThis;
            r9 = H.globalValue("Object");
            r5 = r9.keys;
            r17 = Reflect.apply(r5, r9, [r14]);
            r14 = r17.reduce;
            r9 = {};
            r5 = make21303(r7);
            r16 = Reflect.apply(r14, r17, [r5, r9]);
          case 379:
            r7[3] = r16;
            r5 = r8[7];
            r5 = Reflect.apply(r12, r2, [r5]);
            r5 = r5.prepareBody;
            r14 = Reflect.apply(r5, r2, [r11, r16, r19]);
            r5 = globalThis;
            r17 = H.globalValue("Boolean");
            r9 = r15.resumable;
            r9 = Reflect.apply(r17, r2, [r9]);
            r7[8] = r9;
            r17 = r16;
            if (r13) { block = 454; continue; }
            r16 = r8[7];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.invalidAppendExt;
            r13 = Reflect.apply(r16, r2, [r15]);
          case 454:
            if (r13) { block = 462; continue; }
            r13 = r14.error;
          case 462:
            if (r13) { block = 485; continue; }
            r16 = r8[7];
            r16 = Reflect.apply(r12, r2, [r16]);
            r16 = r16.invalidHeader;
            r13 = Reflect.apply(r16, r2, [r17]);
          case 485:
            if (r13) { block = 532; continue; }
            r17 = H.globalValue("Array");
            r16 = r17.isArray;
            r17 = Reflect.apply(r16, r17, [r19]);
            r16 = null;
            if (!r17) { block = 529; continue; }
            r17 = r8[7];
            r17 = Reflect.apply(r12, r2, [r17]);
            r17 = r17.invalidFormField;
            r16 = Reflect.apply(r17, r2, [r19]);
          case 529:
            r13 = r16;
          case 532:
            if (r13) { block = 565; continue; }
            r16 = null;
            if (!r9) { block = 562; continue; }
            r17 = r8[8];
            r17 = Reflect.apply(r12, r2, [r17]);
            r17 = r17.invalidResumable;
            r16 = Reflect.apply(r17, r2, [r11, r15, r19]);
          case 562:
            r13 = r16;
          case 565:
            if (r13) { block = 620; continue; }
            r16 = null;
            if (!r10) { block = 617; continue; }
            r17 = r10.error;
            if (r17) { block = 614; continue; }
            r18 = r8[6];
            r18 = Reflect.apply(r12, r2, [r18]);
            r18 = r18.invalidBackground;
            r25 = void 0;
            r24 = r11;
            r23 = r15;
            r22 = r19;
            r21 = r20;
            r17 = Reflect.apply(r18, r25, [r24, r23, r22, r21]);
          case 614:
            r16 = r17;
          case 617:
            r13 = r16;
          case 620:
            r7[9] = r13;
            r13 = r14.headers;
            r7[3] = r13;
            r17 = H.globalValue("Array");
            r16 = r17.isArray;
            r13 = r14.body;
            r13 = Reflect.apply(r16, r17, [r13]);
            if (r13) { block = 664; continue; }
            r13 = r14.body;
            block = 689; continue;
          case 664:
            r16 = r8[7];
            r16 = Reflect.apply(r12, r2, [r16]);
            r17 = r16.escapeForm;
            r16 = r14.body;
            r13 = Reflect.apply(r17, r2, [r16]);
          case 689:
            r7[4] = r13;
            r13 = "range";
            r4 = delete r15[r13];
            r13 = "resumable";
            r4 = delete r15[r13];
            r13 = "background";
            r4 = delete r15[r13];
            if (!r10) { block = 747; continue; }
            r13 = r10.error;
            if (r13) { block = 747; continue; }
            r13 = {id: null};
            r13.id = r6;
            r15.background = r13;
          case 747:
            r8 = r8[7];
            r8 = Reflect.apply(r12, r2, [r8]);
            r12 = r8.nativeOptions;
            r13 = r14.bodyType;
            r8 = r15;
            if (!r13) { block = 801; continue; }
            r13 = {};
            r24 = r13;
            r23 = r15;
            r15 = H.spread(r24, r23);
            r14 = r14.bodyType;
            H.own(r13, "bodyType", r14);
            r8 = r13;
          case 801:
            r8 = Reflect.apply(r12, r2, [r8]);
            r7[0] = r8;
            if (!r1) { block = 816; continue; }
            r1 = !r10;
          case 816:
            if (!r1) { block = 850; continue; }
            r10 = H.globalValue("String");
            r11 = Reflect.apply(r10, r2, [r11]);
            r10 = r11.toUpperCase;
            r11 = Reflect.apply(r10, r11, []);
            r10 = "GET";
            r1 = r11 === r10;
          case 850:
            if (!r1) { block = 863; continue; }
            r10 = r8.path;
            r1 = typeof r10 === "string";
          case 863:
            if (!r1) { block = 875; continue; }
            r10 = r8.addAndroidDownloads;
            r1 = !r10;
          case 875:
            if (!r1) { block = 887; continue; }
            r10 = r8.IOSBackgroundTask;
            r1 = !r10;
          case 887:
            r7[10] = r1;
            r10 = r8.path;
            r7[11] = r10;
            r8 = null;
            if (!r9) { block = 915; continue; }
            r11 = ".part";
            r8 = r10 + r11;
          case 915:
            r7[12] = r8;
            r8 = null;
            if (!r9) { block = 934; continue; }
            r9 = ".part.json";
            r8 = r10 + r9;
          case 934:
            r7[13] = r8;
            r8 = [];
            r7[14] = r8;
            r1 = false;
            r7[15] = r1;
            r7[18] = r3;
            r0 = 0;
            r7[19] = r0;
            r7[20] = r1;
            r7[21] = r3;
            r8 = {};
            r7[22] = r8;
            r9 = H.globalValue("Promise");
            r8 = void 0;
            r24 = make21304(r7);
            r25 = r8;
            r5 = Reflect.construct(r9, [r24]);
            r5 = H.isObject(r5) ? r5 : r8;
            r7[24] = r5;
            r8 = H.scope(r7);
            r9 = "onProgress";
            r8[0] = r9;
            r9 = "enableProgressReport";
            r8[1] = r9;
            r8 = make31132(r8);
            r5.progress = r8;
            r8 = H.scope(r7);
            r9 = "onUploadProgress";
            r8[0] = r9;
            r9 = "enableUploadProgressReport";
            r8[1] = r9;
            r8 = make31132(r8);
            r5.uploadProgress = r8;
            r8 = make21305(r7);
            r5.part = r8;
            r8 = make21306(r7);
            r5.stateChange = r8;
            r8 = make21307(r7);
            r5.cancel = r8;
            r8 = make21308(r7);
            r5.pause = r8;
            r7 = make21309(r7);
            r5.resume = r7;
            r5.taskId = r6;
            return r5;
        }
      }
    }, env);
  }

  // F8244 · parseNotes
  function make8244(env) {
    return H.capture(function parseNotes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = void 0;
              handler = 52;
              r3 = arg1;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r0 = r2.parse;
              r2 = Reflect.apply(r0, r2, [r3]);
              r1 = r2;
              r3 = null;
              r0 = null;
              if (r2 === r3) { block = 50; continue; }
              r2 = r1;
              r0 = null;
              if (!(typeof r2 === "object")) { block = 50; continue; }
              r0 = r1;
            case 50:
              handler = -1;
              return r0;
            case 52:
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

  // F21300 · fetch
  function make21300(env) {
    return H.capture(function fetch() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r8 = 0;
      r4 = H.rest(arguments, r8);
      r2 = env.p;
      r3 = r2[6];
      r2 = env;
      r5 = r2[0];
      if (!(r5)) {
        r5 = {};
      }
      r2 = [];
      r2[0] = r5;
      r6 = 1;
      r8 = r2;
      r7 = r4;
      r0 = H.append(r8, r7, r6);
      r6 = void 0;
      r8 = r3;
      r7 = r2;
      r2 = Reflect.apply(r8, r6, r7);
      return r2;
    }, env);
  }

  // F21301 · fail
  function make21301(env) {
    return H.capture(function fail(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[15];
            if (r1) { block = 80; continue; }
            r1 = true;
            r2[15] = r1;
            r3 = r2[14];
            r3 = r3.length;
            r0 = 0;
            if (!(r3 > r0)) { block = 64; continue; }
          case 31:
            r3 = r2[14];
            r4 = r3.pop;
            r5 = Reflect.apply(r4, r3, []);
            r4 = r5.remove;
            r4 = Reflect.apply(r4, r5, []);
            r3 = r3.length;
            if (r3 > r0) { block = 31; continue; }
          case 64:
            r3 = arg1;
            r2 = r2[17];
            r1 = void 0;
            r2 = Reflect.apply(r2, r1, [r3]);
            return r1;
          case 80:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F21302 · send
  function make21302(env) {
    return H.capture(function send(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      r4 = env;
      r3 = H.scope(env);
      r7 = arg1;
      r3[0] = r7;
      r2 = r4[19];
      r0 = 0;
      if (!(r2 === r0)) {
        r9 = r4[6];
        r5 = globalThis;
        r5 = H.globalValue("HermesInternal");
        r8 = r5.concat;
        r6 = "-";
        r5 = "";
        r10 = Reflect.apply(r8, r5, [r9, r6, r2]);
      } else {
        r10 = r4[6];
      }
      r3[1] = r10;
      r2 = r4[19];
      r1 = H.inc(r2);
      r4[19] = r1;
      r4[18] = r10;
      r0 = 1;
      if (!(!(r0 < r1))) {
        r9 = r4[22];
        r5 = r9.enableProgressReport;
        if (r5) {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[10];
          r2 = void 0;
          r5 = Reflect.apply(r6, r2, [r5]);
          r5 = r5.requireNativeModule;
          r8 = Reflect.apply(r5, r2, []);
          r6 = r8.enableProgressReport;
          r5 = [];
          r5[0] = r10;
          r17 = r9.enableProgressReport;
          r18 = r5;
          r16 = r0;
          r1 = H.append(r18, r17, r16);
          r18 = r6;
          r17 = r5;
          r16 = r8;
          r5 = Reflect.apply(r18, r16, r17);
        }
        r5 = r9.enableUploadProgressReport;
        if (r5) {
          r5 = env.p;
          r6 = r5[0];
          r5 = r5[1];
          r5 = r5[10];
          r2 = void 0;
          r5 = Reflect.apply(r6, r2, [r5]);
          r5 = r5.requireNativeModule;
          r8 = Reflect.apply(r5, r2, []);
          r6 = r8.enableUploadProgressReport;
          r5 = [];
          r5[0] = r10;
          r17 = r9.enableUploadProgressReport;
          r18 = r5;
          r16 = r0;
          r0 = H.append(r18, r17, r16);
          r18 = r6;
          r17 = r5;
          r16 = r8;
          r5 = Reflect.apply(r18, r16, r17);
        }
      }
      r9 = {};
      r17 = r4[0];
      r18 = r9;
      r5 = H.spread(r18, r17);
      r5 = r4[8];
      if (r5) {
        r5 = r4[12];
        r9.path = r5;
      }
      if (r7) {
        r6 = r7.ifRange;
        r5 = r7;
        if (!(r6)) {
          r6 = {from: null};
          r7 = r7.from;
          r6.from = r7;
          r5 = r6;
        }
        r9.range = r5;
      }
      r5 = globalThis;
      r6 = H.globalValue("Array");
      r5 = r6.isArray;
      r8 = r4[4];
      r5 = Reflect.apply(r5, r6, [r8]);
      r6 = "fetchBlob";
      if (r5) {
        r6 = "fetchBlobForm";
      }
      r5 = r4[5];
      r2 = null;
      if (!(r5 === r2)) {
        r7 = make31126(r4);
      } else {
        r5 = env.p;
        r11 = r5[0];
        r5 = r5[1];
        r5 = r5[10];
        r2 = void 0;
        r5 = Reflect.apply(r11, r2, [r5]);
        r5 = r5.requireNativeModule;
        r5 = Reflect.apply(r5, r2, []);
        r7 = r5[r6];
      }
      r6 = r4[1];
      r5 = r4[2];
      r4 = r4[3];
      if (!(r4)) {
        r4 = {};
      }
      r2 = void 0;
      r12 = make31127(r3);
      r19 = void 0;
      r18 = r9;
      r17 = r10;
      r16 = r6;
      r15 = r5;
      r14 = r4;
      r13 = r8;
      r3 = Reflect.apply(r7, r19, [r18, r17, r16, r15, r14, r13, r12]);
      return r2;
    }, env);
  }

  // F21303
  function make21303(env) {
    return H.capture(function fn21303(arg1, arg2) {
      var r0, r1, r2, r3;
      r3 = arg2;
      r1 = env;
      r1 = r1[3];
      r2 = r1[r3];
      r0 = null;
      if (!(!(r2 == r0))) {
        r2 = "";
      }
      r1 = arg1;
      r1[r3] = r2;
      return r1;
    }, env);
  }

  // F21304
  function make21304(env) {
    return H.capture(function fn21304(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r3 = arg2;
      r2 = arg1;
      r5[16] = r2;
      r5[17] = r3;
      r4 = r5[9];
      r2 = env.p;
      if (!(r4)) {
        r7 = r2[0];
        r6 = r2[1];
        r6 = r6[10];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r6 = r6.getEventEmitter;
        r11 = Reflect.apply(r6, r0, []);
        r6 = H.scope(env);
        r7 = make31133(r5);
        r6[0] = r7;
        r8 = r5[14];
        r7 = r8.push;
        r10 = r11.addListener;
        r9 = "ReactNativeBlobUtilProgress";
        r6 = make36242(r6);
        r6 = Reflect.apply(r10, r11, [r9, r6]);
        r6 = Reflect.apply(r7, r8, [r6]);
        r6 = H.scope(env);
        r7 = make31134(r5);
        r6[0] = r7;
        r7 = r8.push;
        r10 = r11.addListener;
        r9 = "ReactNativeBlobUtilProgress-upload";
        r6 = make36242(r6);
        r6 = Reflect.apply(r10, r11, [r9, r6]);
        r6 = Reflect.apply(r7, r8, [r6]);
        r6 = H.scope(env);
        r7 = make31135(r5);
        r6[0] = r7;
        r7 = r8.push;
        r10 = r11.addListener;
        r9 = "ReactNativeBlobUtilState";
        r6 = make36242(r6);
        r6 = Reflect.apply(r10, r11, [r9, r6]);
        r6 = Reflect.apply(r7, r8, [r6]);
        r6 = H.scope(env);
        r7 = make31136(r5);
        r6[0] = r7;
        r7 = r8.push;
        r10 = r11.addListener;
        r9 = "ReactNativeBlobUtilServerPush";
        r6 = make36242(r6);
        r6 = Reflect.apply(r10, r11, [r9, r6]);
        r6 = Reflect.apply(r7, r8, [r6]);
        r6 = r5[8];
        if (!(r6)) {
          r6 = r5[25];
          r1 = null;
          r1 = Reflect.apply(r6, r0, [r1]);
          return r0;
        }
        r8 = r5[2];
        r7 = r5[12];
        r10 = r5[13];
        r6 = H.scope(r2);
        r6[0] = r8;
        r6[1] = r7;
        r7 = r2[3];
        r9 = r7.default;
        r8 = r9.readFile;
        r7 = "utf8";
        r10 = Reflect.apply(r8, r9, [r10, r7]);
        r9 = r10.then;
        r8 = r2[7];
        r7 = make21310(r0);
        r8 = Reflect.apply(r9, r10, [r8, r7]);
        r7 = r8.then;
        r6 = make21311(r6);
        r9 = Reflect.apply(r7, r8, [r6]);
        r8 = r9.then;
        r7 = r5[23];
        r6 = make31137(r5);
        r6 = Reflect.apply(r8, r9, [r6, r7]);
        return r0;
      }
      r0 = true;
      r5[15] = r0;
      r5 = r2[0];
      r2 = r2[1];
      r2 = r2[9];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      r5 = r2.addCode;
      r2 = globalThis;
      r2 = H.globalValue("Error");
      r6 = void 0;
      r14 = r6;
      r13 = r4;
      r2 = Reflect.construct(r2, [r13]);
      r4 = "EINVAL";
      r2 = H.isObject(r2) ? r2 : r6;
      r2 = Reflect.apply(r5, r0, [r4, r2]);
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F21305
  function make21305(env) {
    return H.capture(function fn21305(arg1) {
      const value = env[24];
      value.onPartData = arg1;
      return value;
    }, env);
  }

  // F21306
  function make21306(env) {
    return H.capture(function fn21306(arg1) {
      const value = env[24];
      value.onStateChange = arg1;
      return value;
    }, env);
  }

  // F21307
  function make21307(env) {
    return H.capture(function fn21307(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r4 = H.scope(env);
            r5 = arg1;
            r4[0] = r5;
            r1 = r3[15];
            if (r1) { block = 266; continue; }
            r1 = true;
            r3[15] = r1;
            r2 = r3[14];
            r2 = r2.length;
            r0 = 0;
            if (!(r2 > r0)) { block = 77; continue; }
          case 44:
            r2 = r3[14];
            r6 = r2.pop;
            r7 = Reflect.apply(r6, r2, []);
            r6 = r7.remove;
            r6 = Reflect.apply(r6, r7, []);
            r2 = r2.length;
            if (r2 > r0) { block = 44; continue; }
          case 77:
            r7 = r3[18];
            r1 = null;
            r3[18] = r1;
            if (r7 === r1) { block = 151; continue; }
            r2 = env.p;
            r6 = r2[0];
            r2 = r2[1];
            r2 = r2[10];
            r1 = void 0;
            r2 = Reflect.apply(r6, r1, [r2]);
            r2 = r2.requireNativeModule;
            r6 = Reflect.apply(r2, r1, []);
            r2 = r6.cancelRequest;
            r7 = Reflect.apply(r2, r6, [r7]);
            r6 = r7.then;
            r2 = make31138(r1);
            r8 = Reflect.apply(r6, r7, [r2]);
            block = 168; continue;
          case 151:
            r2 = globalThis;
            r6 = H.globalValue("Promise");
            r2 = r6.resolve;
            r8 = Reflect.apply(r2, r6, []);
          case 168:
            r6 = r3[8];
            r2 = r8;
            if (!r6) { block = 193; continue; }
            r7 = r8.then;
            r6 = make31139(r3);
            r2 = Reflect.apply(r7, r8, [r6]);
          case 193:
            if (!(typeof r5 === "function")) { block = 222; continue; }
            r6 = r2.then;
            r5 = make31141(r4);
            r4 = make31140(r4);
            r4 = Reflect.apply(r6, r2, [r4, r5]);
          case 222:
            r4 = r3[17];
            r3 = env.p;
            r3 = r3[2];
            r6 = r3.default;
            r5 = void 0;
            r10 = "canceled";
            r11 = r5;
            r3 = Reflect.construct(r6, [r10]);
            r1 = void 0;
            r3 = H.isObject(r3) ? r3 : r5;
            r3 = Reflect.apply(r4, r1, [r3]);
            return r2;
          case 266:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r2 = Reflect.apply(r2, r3, []);
            return r2;
        }
      }
    }, env);
  }

  // F21308
  function make21308(env) {
    return H.capture(function fn21308() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r0 = r1[15];
      if (!(r0)) {
        r0 = r1[20];
        if (!(r0)) {
          r0 = r1[10];
          if (!(r0)) {
            r2 = globalThis;
            r4 = H.globalValue("Promise");
            r3 = r4.reject;
            r5 = env.p;
            r6 = r5[0];
            r5 = r5[1];
            r5 = r5[9];
            r0 = void 0;
            r5 = Reflect.apply(r6, r0, [r5]);
            r6 = r5.addCode;
            r5 = H.globalValue("Error");
            r7 = void 0;
            r9 = "Only a GET downloading to `path` can pause";
            r10 = r7;
            r2 = Reflect.construct(r5, [r9]);
            r5 = "ENOTSUP";
            r2 = H.isObject(r2) ? r2 : r7;
            r2 = Reflect.apply(r6, r0, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r2;
          }
          r0 = true;
          r1[20] = r0;
          r3 = r1[18];
          r0 = null;
          r1[18] = r0;
          if (!(r3 === r0)) {
            r1 = env.p;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[10];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.requireNativeModule;
            r2 = Reflect.apply(r1, r0, []);
            r1 = r2.cancelRequest;
            r3 = Reflect.apply(r1, r2, [r3]);
            r2 = r3.then;
            r1 = make31142(r0);
            r1 = Reflect.apply(r2, r3, [r1]);
          } else {
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r1 = Reflect.apply(r2, r3, []);
          }
          return r1;
        }
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F21309
  function make21309(env) {
    return H.capture(function fn21309() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r0 = r1[15];
      if (!(r0)) {
        r0 = r1[20];
        if (r0) {
          r0 = false;
          r1[20] = r0;
          r2 = env.p;
          r2 = r2[3];
          r4 = r2.default;
          r3 = r4.stat;
          r2 = r1[8];
          if (!(r2)) {
            r2 = r1[11];
          } else {
            r2 = r1[12];
          }
          r5 = Reflect.apply(r3, r4, [r2]);
          r4 = r5.then;
          r0 = void 0;
          r3 = make31144(r0);
          r2 = make31143(r0);
          r3 = Reflect.apply(r4, r5, [r2, r3]);
          r2 = r3.then;
          r1 = make31145(r1);
          r1 = Reflect.apply(r2, r3, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F21310
  function make21310(env) {
    return H.capture(function fn21310() {
      return null;
    }, env);
  }

  // F21311
  function make21311(env) {
    return H.capture(function fn21311(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = H.scope(null);
      r3 = arg1;
      r1[0] = r3;
      if (r3) {
        r2 = env;
        r4 = r3.url;
        r3 = r2[0];
        if (!(!(r4 === r3))) {
          r3 = env.p;
          r3 = r3[3];
          r4 = r3.default;
          r3 = r4.stat;
          r2 = r2[1];
          r4 = Reflect.apply(r3, r4, [r2]);
          r3 = r4.then;
          r0 = void 0;
          r2 = make31147(r0);
          r1 = make31146(r1);
          r1 = Reflect.apply(r3, r4, [r1, r2]);
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F21312
  function make21312(env) {
    return H.capture(function fn21312() {
      return void 0;
    }, env);
  }

  // F21313
  function make21313(env) {
    return H.capture(function fn21313() {
      return void 0;
    }, env);
  }

  // F21314
  function make21314(env) {
    return H.capture(function fn21314() {
      return void 0;
    }, env);
  }

  // F31126
  function make31126(env) {
    return H.capture(function fn31126(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[10];
      const value4 = value(value3);
      const get_requireNativeModule = value4.requireNativeModule;
      const value5 = get_requireNativeModule();
      const get_attachBackgroundTask = value5.attachBackgroundTask;
      const value6 = env[5];
      return Reflect.apply(get_attachBackgroundTask, value5, [value6, arg7]);
    }, env);
  }

  // F31127
  function make31127(env) {
    return H.capture(function fn31127(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = r6[1];
            r5 = env.p;
            r7 = r5[18];
            if (!(r8 === r7)) { block = 1161; continue; }
            r1 = r5[15];
            if (r1) { block = 1161; continue; }
            r11 = r6[0];
            r1 = true;
            r5[15] = r1;
            r6 = r5[14];
            r6 = r6.length;
            r0 = 0;
            if (!(r6 > r0)) { block = 89; continue; }
          case 56:
            r6 = r5[14];
            r7 = r6.pop;
            r8 = Reflect.apply(r7, r6, []);
            r7 = r8.remove;
            r7 = Reflect.apply(r7, r8, []);
            r6 = r6.length;
            if (r6 > r0) { block = 56; continue; }
          case 89:
            r7 = arg4;
            if (r7) { block = 97; continue; }
            r7 = {};
          case 97:
            r6 = arg1;
            if (r6) { block = 1004; continue; }
            r9 = r5[7];
            r8 = "uninit";
            r1 = r8 in r9;
            if (!r1) { block = 138; continue; }
            r8 = r5[7];
            r8 = r8.uninit;
            if (!r8) { block = 138; continue; }
            r5[7] = r7;
          case 138:
            r9 = arg2;
            r8 = r5[7];
            r8.rnfbEncode = r9;
            r8 = globalThis;
            r10 = H.globalValue("Number");
            r9 = r5[7];
            r9 = r9.status;
            r1 = void 0;
            r16 = Reflect.apply(r10, r1, [r9]);
            r9 = r11;
            if (!r11) { block = 316; continue; }
            r0 = 416;
            r2 = r16 === r0;
            if (!r2) { block = 247; continue; }
            r10 = r5.p;
            r12 = r10[0];
            r10 = r10[1];
            r10 = r10[8];
            r10 = Reflect.apply(r12, r1, [r10]);
            r13 = r10.completeAt;
            r10 = r5[7];
            r12 = r10.headers;
            r10 = r11.from;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r2 = !r10;
          case 247:
            if (r2) { block = 313; continue; }
            r0 = 206;
            r3 = r16 === r0;
            if (!r3) { block = 310; continue; }
            r10 = r5.p;
            r12 = r10[0];
            r10 = r10[1];
            r10 = r10[8];
            r10 = Reflect.apply(r12, r1, [r10]);
            r13 = r10.continuesAt;
            r10 = r5[7];
            r12 = r10.headers;
            r10 = r11.from;
            r10 = Reflect.apply(r13, r1, [r12, r10]);
            r3 = !r10;
          case 310:
            r2 = r3;
          case 313:
            r9 = r2;
          case 316:
            if (r9) { block = 893; continue; }
            r9 = r5[8];
            if (r9) { block = 515; continue; }
            r15 = arg3;
            r9 = r5[0];
            r10 = r9.path;
            if (r10) { block = 402; continue; }
            r10 = r9.fileCache;
            if (r10) { block = 402; continue; }
            r10 = r9.addAndroidDownloads;
            if (r10) { block = 402; continue; }
            r10 = r9.key;
            if (r10) { block = 402; continue; }
            r10 = r9.auto;
            if (!r10) { block = 448; continue; }
            r10 = r5[7];
            r12 = r10.respType;
            r10 = "blob";
            if (!(r12 === r10)) { block = 448; continue; }
          case 402:
            r10 = r9.session;
            if (!r10) { block = 448; continue; }
            r10 = r5.p;
            r10 = r10[3];
            r12 = r10.default;
            r10 = r12.session;
            r9 = r9.session;
            r10 = Reflect.apply(r10, r12, [r9]);
            r9 = r10.add;
            r9 = Reflect.apply(r9, r10, [r15]);
          case 448:
            r10 = r5[16];
            r9 = r5.p;
            r12 = r9[0];
            r9 = r9[1];
            r9 = r9[11];
            r9 = Reflect.apply(r12, r1, [r9]);
            r14 = r9.FetchBlobResponse;
            r21 = r5[6];
            r20 = r5[7];
            r12 = void 0;
            r22 = r12;
            r19 = r15;
            r9 = Reflect.construct(r14, [r21, r20, r19]);
            r9 = H.isObject(r9) ? r9 : r12;
            r9 = Reflect.apply(r10, r1, [r9]);
            block = 1157; continue;
          case 515:
            r0 = 200;
            r10 = r16 >= r0;
            if (!r10) { block = 535; continue; }
            r0 = 300;
            r10 = r16 < r0;
          case 535:
            if (r10) { block = 557; continue; }
            r9 = r11;
            if (!r9) { block = 554; continue; }
            r0 = 416;
            r9 = r16 === r0;
          case 554:
            r10 = r9;
          case 557:
            r9 = r5.p;
            if (r10) { block = 824; continue; }
            r10 = H.scope(r5);
            r13 = r9[0];
            r12 = r9[1];
            r12 = r12[9];
            r12 = Reflect.apply(r13, r1, [r12]);
            r14 = r12.addCode;
            r13 = H.globalValue("Error");
            r12 = H.globalValue("HermesInternal");
            r15 = r12.concat;
            r12 = "The download failed with HTTP ";
            r21 = Reflect.apply(r15, r12, [r16]);
            r15 = void 0;
            r22 = r15;
            r12 = Reflect.construct(r13, [r21]);
            r13 = "EUNSPECIFIED";
            r12 = H.isObject(r12) ? r12 : r15;
            r13 = Reflect.apply(r14, r1, [r13, r12]);
            r10[0] = r13;
            r12 = r5[7];
            r13.respInfo = r12;
            if (r11) { block = 789; continue; }
            r18 = r5[12];
            r17 = r5[13];
            r14 = H.globalValue("Promise");
            r13 = r14.all;
            r15 = r9[3];
            r16 = r15.default;
            r12 = r16.unlink;
            r18 = Reflect.apply(r12, r16, [r18]);
            r16 = r18.catch;
            r12 = make21312(r1);
            r16 = Reflect.apply(r16, r18, [r12]);
            r12 = [];
            r12[0] = r16;
            r16 = r15.default;
            r15 = r16.unlink;
            r17 = Reflect.apply(r15, r16, [r17]);
            r16 = r17.catch;
            r15 = make21313(r1);
            r15 = Reflect.apply(r16, r17, [r15]);
            r12[1] = r15;
            r14 = Reflect.apply(r13, r14, [r12]);
            r13 = r14.then;
            r12 = make21314(r1);
            r13 = Reflect.apply(r13, r14, [r12]);
            block = 804; continue;
          case 789:
            r14 = H.globalValue("Promise");
            r12 = r14.resolve;
            r13 = Reflect.apply(r12, r14, []);
          case 804:
            r12 = r13.then;
            r10 = make31129(r10);
            r10 = Reflect.apply(r12, r13, [r10]);
            block = 1157; continue;
          case 824:
            r9 = r9[3];
            r13 = r9.default;
            r12 = r13.mv;
            r10 = r5[12];
            r9 = r5[11];
            r12 = Reflect.apply(r12, r13, [r10, r9]);
            r10 = r12.then;
            r9 = make31130(r5);
            r13 = Reflect.apply(r10, r12, [r9]);
            r12 = r13.then;
            r10 = r5[17];
            r9 = make31131(r5);
            r9 = Reflect.apply(r12, r13, [r9, r10]);
            block = 1157; continue;
          case 893:
            r9 = r5.p;
            r10 = r9[0];
            r9 = r9[1];
            r9 = r9[9];
            r9 = Reflect.apply(r10, r1, [r9]);
            r10 = r9.addCode;
            r9 = H.globalValue("Error");
            r12 = r11.from;
            r8 = H.globalValue("HermesInternal");
            r11 = r8.concat;
            r8 = "The server did not continue the download from byte ";
            r21 = Reflect.apply(r11, r8, [r12]);
            r11 = void 0;
            r22 = r11;
            r8 = Reflect.construct(r9, [r21]);
            r9 = "EUNSPECIFIED";
            r8 = H.isObject(r8) ? r8 : r11;
            r9 = Reflect.apply(r10, r1, [r9, r8]);
            r8 = r5[7];
            r9.respInfo = r8;
            r8 = r5[17];
            r8 = Reflect.apply(r8, r1, [r9]);
            block = 1157; continue;
          case 1004:
            r11 = r6;
            if (typeof r11 === "string") { block = 1035; continue; }
            r8 = globalThis;
            r9 = H.globalValue("String");
            r8 = r6.message;
            r1 = void 0;
            r11 = Reflect.apply(r9, r1, [r8]);
          case 1035:
            r9 = typeof r6 === "object";
            if (!(typeof r6 === "object")) { block = 1053; continue; }
            r9 = r6.code;
          case 1053:
            if (r9) { block = 1062; continue; }
            r9 = "EUNSPECIFIED";
          case 1062:
            r6 = r5.p;
            r8 = r6[0];
            r6 = r6[1];
            r6 = r6[9];
            r1 = void 0;
            r6 = Reflect.apply(r8, r1, [r6]);
            r8 = r6.addCode;
            r6 = globalThis;
            r6 = H.globalValue("Error");
            r10 = void 0;
            r22 = r10;
            r21 = r11;
            r6 = Reflect.construct(r6, [r21]);
            r6 = H.isObject(r6) ? r6 : r10;
            r6 = Reflect.apply(r8, r1, [r9, r6]);
            r9 = r5[7];
            r8 = "uninit";
            r2 = r8 in r9;
            if (r2) { block = 1142; continue; }
            r7 = r5[7];
          case 1142:
            r6.respInfo = r7;
            r5 = r5[17];
            r5 = Reflect.apply(r5, r1, [r6]);
          case 1157:
            r1 = void 0;
            return r1;
          case 1161:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F31128
  function make31128(env) {
    return H.capture(function fn31128() {
      return void 0;
    }, env);
  }

  // F31129
  function make31129(env) {
    return H.capture(function fn31129() {
      const get_p = env.p;
      const value = get_p[17];
      const value2 = env[0];
      return value(value2);
    }, env);
  }

  // F31130
  function make31130(env) {
    return H.capture(function fn31130() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_unlink = get_default.unlink;
      const value2 = env[13];
      const value3 = Reflect.apply(get_unlink, get_default, [value2]);
      const get_catch = value3.catch;
      const value4 = make36241(void 0);
      return Reflect.apply(get_catch, value3, [value4]);
    }, env);
  }

  // F31131
  function make31131(env) {
    return H.capture(function fn31131() {
      const value = env[16];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[11];
      const value5 = value2(value4);
      const get_FetchBlobResponse = value5.FetchBlobResponse;
      const value6 = env[6];
      const value7 = env[7];
      const value8 = env[11];
      const value9 = Reflect.construct(get_FetchBlobResponse, [value6, value7, value8]);
      const value10 = H.isObject(value9) ? value9 : void 0;
      return value(value10);
    }, env);
  }

  // F31132
  function make31132(env) {
    return H.capture(function fn31132() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r16 = 0;
      r8 = H.rest(arguments, r16);
      r5 = env.p;
      r3 = r5[15];
      if (!(r3)) {
        r9 = r8[0];
        r6 = r8.length;
        r0 = -1;
        r1 = 250;
        r2 = 2;
        r11 = r0;
        r10 = r1;
        if (!(!(r6 === r2))) {
          r12 = r8[0];
          if (!(r12)) {
            r12 = {};
          }
          r7 = r12.interval;
          r3 = void 0;
          r6 = r1;
          if (!(r7 === r3)) {
            r7 = r12.interval;
            r4 = null;
            r6 = r1;
            if (!(r7 === r4)) {
              r6 = r12.interval;
            }
          }
          r13 = r12.count;
          r7 = r0;
          if (!(r13 === r3)) {
            r13 = r12.count;
            r3 = null;
            r7 = r0;
            if (!(r13 === r3)) {
              r7 = r12.count;
            }
          }
          r9 = r8[1];
          r11 = r7;
          r10 = r6;
        }
        r7 = env;
        r6 = r5[24];
        r8 = r7[0];
        r6[r8] = r9;
        r9 = r5[22];
        r7 = r7[1];
        r8 = [];
        r8[0] = r10;
        r8[1] = r11;
        r9[r7] = r8;
        r8 = env.p.p;
        r9 = r8[0];
        r8 = r8[1];
        r8 = r8[10];
        r3 = void 0;
        r8 = Reflect.apply(r9, r3, [r8]);
        r8 = r8.requireNativeModule;
        r9 = Reflect.apply(r8, r3, []);
        r8 = r9[r7];
        r7 = r5[18];
        r3 = null;
        if (!(!(r7 == r3))) {
          r7 = r5[6];
        }
        r7 = Reflect.apply(r8, r9, [r7, r10, r11]);
        return r6;
      }
      r5 = r5[24];
      return r5;
    }, env);
  }

  // F31133
  function make31133(env) {
    return H.capture(function fn31133(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = env;
      r5 = r1[24];
      r1 = r5.onProgress;
      if (r1) {
        r1 = arg1;
        r4 = r5.onProgress;
        r2 = env.p;
        r2 = r2[4];
        r6 = r2.default;
        r3 = r1.written;
        r0 = void 0;
        r3 = Reflect.apply(r6, r0, [r3]);
        r6 = r2.default;
        r2 = r1.total;
        r2 = Reflect.apply(r6, r0, [r2]);
        r1 = r1.chunk;
        r1 = Reflect.apply(r4, r5, [r3, r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31134
  function make31134(env) {
    return H.capture(function fn31134(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r4 = r1[24];
      r1 = r4.onUploadProgress;
      if (r1) {
        r1 = arg1;
        r3 = r4.onUploadProgress;
        r2 = env.p;
        r5 = r2[4];
        r6 = r5.default;
        r2 = r1.written;
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r5 = r5.default;
        r1 = r1.total;
        r1 = Reflect.apply(r5, r0, [r1]);
        r1 = Reflect.apply(r3, r4, [r2, r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31135
  function make31135(env) {
    return H.capture(function fn31135(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = arg1;
            r5[7] = r7;
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r7.status;
            r2 = void 0;
            r8 = Reflect.apply(r9, r2, [r8]);
            r0 = 200;
            r3 = r8 === r0;
            r1 = r3;
            if (r1) { block = 50; continue; }
            r0 = 206;
            r1 = r8 === r0;
          case 50:
            r4 = r5[10];
            if (!r4) { block = 207; continue; }
            if (!r1) { block = 207; continue; }
            r8 = env.p;
            r10 = r8[0];
            r9 = r8[1];
            r9 = r9[8];
            r9 = Reflect.apply(r10, r2, [r9]);
            r10 = r9.validatorOf;
            r9 = r7.headers;
            r9 = Reflect.apply(r10, r2, [r9]);
            if (r3) { block = 108; continue; }
            if (!r9) { block = 112; continue; }
          case 108:
            r5[21] = r9;
          case 112:
            r9 = r5[8];
            if (!r9) { block = 207; continue; }
            if (!r3) { block = 207; continue; }
            r8 = r8[3];
            r11 = r8.default;
            r10 = r11.writeFile;
            r9 = r5[13];
            r12 = H.globalValue("JSON");
            r8 = r12.stringify;
            r6 = {url: null, validator: null};
            r13 = r5[2];
            r6.url = r13;
            r13 = r5[21];
            r6.validator = r13;
            r8 = Reflect.apply(r8, r12, [r6]);
            r6 = "utf8";
            r9 = Reflect.apply(r10, r11, [r9, r8, r6]);
            r8 = r9.catch;
            r6 = make31128(r2);
            r6 = Reflect.apply(r8, r9, [r6]);
          case 207:
            r6 = r5[24];
            r5 = r6.onStateChange;
            if (!r5) { block = 231; continue; }
            r5 = r6.onStateChange;
            r5 = Reflect.apply(r5, r6, [r7]);
          case 231:
            return r2;
        }
      }
    }, env);
  }

  // F31136
  function make31136(env) {
    return H.capture(function fn31136(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[24];
      r1 = r3.onPartData;
      if (r1) {
        r1 = arg1;
        r2 = r3.onPartData;
        r1 = r1.chunk;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31137
  function make31137(env) {
    return H.capture(function fn31137(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r5 = arg1;
      r1 = null;
      if (r5) {
        r1 = r5.validator;
      }
      r4 = env;
      r4[21] = r1;
      r0 = r4[15];
      if (!(r0)) {
        r0 = r4[20];
        if (!(r0)) {
          r1 = r4[25];
          r2 = null;
          if (r5) {
            r3 = {from: null, ifRange: null};
            r5 = r5.size;
            r3.from = r5;
            r4 = r4[21];
            r3.ifRange = r4;
            r2 = r3;
          }
          r0 = void 0;
          r0 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31138
  function make31138(env) {
    return H.capture(function fn31138() {
      return void 0;
    }, env);
  }

  // F31139
  function make31139(env) {
    return H.capture(function fn31139() {
      const value = env[12];
      const value2 = env[13];
      const global_Promise = H.globalValue("Promise");
      const get_all = global_Promise.all;
      const get_p = env.p;
      const value3 = get_p[3];
      const get_default = value3.default;
      const get_unlink = get_default.unlink;
      const value4 = Reflect.apply(get_unlink, get_default, [value]);
      const get_catch = value4.catch;
      const value5 = make21312(void 0);
      const value6 = Reflect.apply(get_catch, value4, [value5]);
      const value7 = [];
      value7[0] = value6;
      const get_default2 = value3.default;
      const get_unlink2 = get_default2.unlink;
      const value8 = Reflect.apply(get_unlink2, get_default2, [value2]);
      const get_catch2 = value8.catch;
      const value9 = make21313(void 0);
      const value10 = Reflect.apply(get_catch2, value8, [value9]);
      value7[1] = value10;
      const value11 = Reflect.apply(get_all, global_Promise, [value7]);
      const get_then = value11.then;
      const value12 = make21314(void 0);
      return Reflect.apply(get_then, value11, [value12]);
    }, env);
  }

  // F31140
  function make31140(env) {
    return H.capture(function fn31140() {
      const value = env[0];
      return value();
    }, env);
  }

  // F31141
  function make31141(env) {
    return H.capture(function fn31141(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  // F31142
  function make31142(env) {
    return H.capture(function fn31142() {
      return void 0;
    }, env);
  }

  // F31143
  function make31143(env) {
    return H.capture(function fn31143(arg1) {
      return arg1.size;
    }, env);
  }

  // F31144
  function make31144(env) {
    return H.capture(function fn31144() {
      return 0;
    }, env);
  }

  // F31145
  function make31145(env) {
    return H.capture(function fn31145(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r1 = r5[15];
      if (!(r1)) {
        r1 = r5[20];
        if (!(r1)) {
          r6 = arg1;
          r3 = r5[25];
          r0 = 0;
          r1 = r6 > r0;
          r2 = null;
          if (r1) {
            r4 = {from: null, ifRange: null};
            r4.from = r6;
            r5 = r5[21];
            r4.ifRange = r5;
            r2 = r4;
          }
          r1 = void 0;
          r1 = Reflect.apply(r3, r1, [r2]);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F31146
  function make31146(env) {
    return H.capture(function fn31146(arg1) {
      var r0, r1, r2, r3, r4, r5, r6;
      r6 = arg1;
      r2 = r6.size;
      r0 = 0;
      r1 = r2 > r0;
      r2 = null;
      if (r1) {
        r5 = env;
        r3 = {size: null, validator: null};
        r6 = r6.size;
        r3.size = r6;
        r5 = r5[0];
        r6 = r5.validator;
        r4 = null;
        if (!(!(typeof r6 === "string"))) {
          r4 = r5.validator;
        }
        r3.validator = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F31147
  function make31147(env) {
    return H.capture(function fn31147() {
      return null;
    }, env);
  }

  // F36241
  function make36241(env) {
    return H.capture(function fn36241() {
      return void 0;
    }, env);
  }

  // F36242
  function make36242(env) {
    return H.capture(function fn36242(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = r4;
      if (!(!(typeof r2 === "string"))) {
        r1 = globalThis;
        r3 = H.globalValue("JSON");
        r1 = r3.parse;
        r2 = Reflect.apply(r1, r3, [r4]);
      }
      r1 = env.p;
      r3 = r1[18];
      r0 = null;
      if (!(r3 === r0)) {
        r3 = r2.taskId;
        r1 = r1[18];
        if (!(!(r3 === r1))) {
          r1 = env;
          r1 = r1[0];
          r0 = void 0;
          r1 = Reflect.apply(r1, r0, [r2]);
        }
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1108(void 0);
};
