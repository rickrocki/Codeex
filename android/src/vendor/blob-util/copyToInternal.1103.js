// Metro 1103 · copyToInternal
module.exports = function(H) {
  // F1104
  function make1104(env) {
    return H.capture(function module1103(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      metroRequire(value2);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_platformOnly = imported.platformOnly;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value4 = Reflect.apply(get_concat, "ReactNativeBlobUtil.media.", ["createFile"]);
      const value5 = make8228(scope);
      const value6 = get_platformOnly("android", value4, value5);
      const value7 = dependencies[1];
      const imported2 = metroRequire(value7);
      const get_platformOnly2 = imported2.platformOnly;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value8 = Reflect.apply(get_concat2, "ReactNativeBlobUtil.media.", ["write"]);
      const value9 = make8229(scope);
      const value10 = get_platformOnly2("android", value8, value9);
      const value11 = dependencies[1];
      const imported3 = metroRequire(value11);
      const get_platformOnly3 = imported3.platformOnly;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value12 = Reflect.apply(get_concat3, "ReactNativeBlobUtil.media.", ["copyToMediaStore"]);
      const value13 = make8230(scope);
      const value14 = get_platformOnly3("android", value12, value13);
      const value15 = dependencies[1];
      const imported4 = metroRequire(value15);
      const get_platformOnly4 = imported4.platformOnly;
      const global_HermesInternal4 = H.globalValue("HermesInternal");
      const get_concat4 = global_HermesInternal4.concat;
      const value16 = Reflect.apply(get_concat4, "ReactNativeBlobUtil.media.", ["read"]);
      const value17 = make8231(scope);
      const value18 = get_platformOnly4("android", value16, value17);
      const value19 = dependencies[1];
      const imported5 = metroRequire(value19);
      const get_platformOnly5 = imported5.platformOnly;
      const global_HermesInternal5 = H.globalValue("HermesInternal");
      const get_concat5 = global_HermesInternal5.concat;
      const value20 = Reflect.apply(get_concat5, "ReactNativeBlobUtil.media.", ["addDownload"]);
      const value21 = make8232(scope);
      const value22 = get_platformOnly5("android", value20, value21);
      const value23 = dependencies[1];
      const imported6 = metroRequire(value23);
      const get_platformOnly6 = imported6.platformOnly;
      const global_HermesInternal6 = H.globalValue("HermesInternal");
      const get_concat6 = global_HermesInternal6.concat;
      const value24 = Reflect.apply(get_concat6, "ReactNativeBlobUtil.media.", ["scan"]);
      const value25 = make8233(scope);
      const value26 = get_platformOnly6("android", value24, value25);
      const value27 = {createFile: null, write: null, copyToMediaStore: null, copyToInternal: null, read: null, addDownload: null, scan: null};
      value27.createFile = value6;
      value27.write = value10;
      value27.copyToMediaStore = value14;
      value27.copyToInternal = make8227(scope);
      value27.read = value18;
      value27.addDownload = value22;
      value27.scan = value26;
      exports.default = value27;
      return void 0;
    }, env);
  }

  // F8227 · copyToInternal
  function make8227(env) {
    return H.capture(function copyToInternal(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arguments[2];
              r5 = void 0;
              if (!(r1 === r5)) { block = 11; continue; }
              r1 = null;
            case 11:
              handler = -1;
              r3 = env;
              r7 = arg1;
              r2 = void 0;
              if (!(typeof r7 === "string")) { block = 531; continue; }
              r8 = arg2;
              if (!(typeof r8 === "string")) { block = 531; continue; }
              if (r1) { block = 43; continue; }
              r1 = {};
            case 43:
              handler = -1;
              r6 = {};
              r11 = ["width", "height"];
              r10 = H.begin(r11);
              r0 = globalThis;
              r4 = 0;
              r9 = null;
            case 64:
              handler = -1;
              r12 = r11;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r13 = r10;
              if (r13 === r5) { block = 304; continue; }
              handler = 297;
              r2 = r12;
              r12 = r1[r12];
              if (r12 === r5) { block = 182; continue; }
              r12 = r2;
              r12 = r1[r12];
              if (r12 === r9) { block = 182; continue; }
              r12 = r2;
              r12 = r1[r12];
              if (!(typeof r12 === "number")) { block = 184; continue; }
              r14 = H.globalValue("Number");
              r13 = r14.isFinite;
              r12 = r2;
              r12 = r1[r12];
              r12 = Reflect.apply(r13, r14, [r12]);
              if (!r12) { block = 184; continue; }
              r12 = r2;
              r12 = r1[r12];
              if (r12 <= r4) { block = 184; continue; }
              r13 = r2;
              r15 = H.globalValue("Math");
              r14 = r15.round;
              r12 = r1[r13];
              r12 = Reflect.apply(r14, r15, [r12]);
              r6[r13] = r12;
            case 182:
              handler = 297;
              block = 64; continue;
            case 184:
              handler = 297;
              r12 = H.globalValue("Promise");
              r11 = r12.reject;
              r14 = r3[0];
              r13 = r3[1];
              r13 = r13[4];
              r13 = Reflect.apply(r14, r5, [r13]);
              r14 = r13.addCode;
              r13 = H.globalValue("TypeError");
              r17 = r2;
              r2 = H.globalValue("HermesInternal");
              r16 = r2.concat;
              r15 = "\" must be a number above 0";
              r2 = "\"";
              r20 = Reflect.apply(r16, r2, [r17, r15]);
              r15 = void 0;
              r21 = r15;
              r2 = Reflect.construct(r13, [r20]);
              r13 = "EINVAL";
              r2 = H.isObject(r2) ? r2 : r15;
              r2 = Reflect.apply(r14, r5, [r13, r2]);
              r2 = Reflect.apply(r11, r12, [r2]);
              handler = -1;
              r11 = r10;
              H.close(r11, false);
              return r2;
            case 297:
              handler = -1;
              r2 = caught;
              H.close(r10, true);
              throw r2;
            case 304:
              handler = -1;
              r2 = r1.compression;
              if (r2 === r5) { block = 373; continue; }
              r2 = r1.compression;
              if (r2 === r9) { block = 373; continue; }
              r2 = r1.compression;
              if (!(typeof r2 === "number")) { block = 450; continue; }
              r2 = r1.compression;
              if (!(r2 >= r4)) { block = 450; continue; }
              r4 = r1.compression;
              r2 = 1;
              if (!(r4 <= r2)) { block = 450; continue; }
              r1 = r1.compression;
              r6.compression = r1;
            case 373:
              handler = -1;
              r9 = r3[0];
              r1 = r3[1];
              r2 = r1[2];
              r2 = Reflect.apply(r9, r5, [r2]);
              r2 = r2.requireNativeModule;
              r4 = Reflect.apply(r2, r5, []);
              r2 = r4.copyToInternal;
              r1 = r1[3];
              r1 = Reflect.apply(r9, r5, [r1]);
              r1 = r1.pathOf;
              r1 = Reflect.apply(r1, r5, [r8]);
              r4 = Reflect.apply(r2, r4, [r7, r1, r6]);
              r2 = r4.then;
              r1 = make21293(r5);
              r1 = Reflect.apply(r2, r4, [r1]);
              return r1;
            case 450:
              handler = -1;
              r2 = H.globalValue("Promise");
              r1 = r2.reject;
              r6 = r3[0];
              r4 = r3[1];
              r4 = r4[4];
              r4 = Reflect.apply(r6, r5, [r4]);
              r6 = r4.addCode;
              r4 = H.globalValue("TypeError");
              r7 = void 0;
              r20 = "\"compression\" must be a number from 0 to 1";
              r21 = r7;
              r0 = Reflect.construct(r4, [r20]);
              r4 = "EINVAL";
              r0 = H.isObject(r0) ? r0 : r7;
              r0 = Reflect.apply(r6, r5, [r4, r0]);
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 531:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Promise");
              r1 = r2.reject;
              r4 = r3[0];
              r3 = r3[1];
              r3 = r3[4];
              r3 = Reflect.apply(r4, r5, [r3]);
              r4 = r3.addCode;
              r3 = H.globalValue("TypeError");
              r6 = void 0;
              r20 = "Missing argument \"uri\" and/or \"dest\"";
              r21 = r6;
              r0 = Reflect.construct(r3, [r20]);
              r3 = "EINVAL";
              r0 = H.isObject(r0) ? r0 : r6;
              r0 = Reflect.apply(r4, r5, [r3, r0]);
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

  // F8228
  function make8228(env) {
    return H.capture(function fn8228(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r6 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.requireNativeModule;
      r5 = Reflect.apply(r2, r0, []);
      r4 = r5.createMediaFile;
      r3 = r6;
      if (r6) {
        r3 = r6;
        if (!(!(typeof r3 === "object"))) {
          r2 = {};
          r8 = r2;
          r7 = r6;
          r6 = H.spread(r8, r7);
          r6 = "parentFolder";
          r1 = r6 in r2;
          if (!(r1)) {
            r6 = "";
            r2.parentFolder = r6;
          }
          r6 = r2.mimeType;
          if (!(!(r6 === r0))) {
            r6 = r2.mime;
            if (!(r6 === r0)) {
              r6 = r2.mime;
              r2.mimeType = r6;
            }
          }
          r6 = "mime";
          r0 = delete r2[r6];
          r3 = r2;
        }
      }
      r2 = arg2;
      r2 = Reflect.apply(r4, r5, [r3, r2]);
      return r2;
    }, env);
  }

  // F8229
  function make8229(env) {
    return H.capture(function fn8229(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = null;
      }
      r2 = env;
      r4 = arg2;
      r7 = r2[0];
      r2 = r2[1];
      r5 = r2[2];
      r5 = Reflect.apply(r7, r0, [r5]);
      r5 = r5.requireNativeModule;
      r6 = Reflect.apply(r5, r0, []);
      r5 = r6.writeToMediaFile;
      r2 = r2[3];
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.pathOf;
      r4 = Reflect.apply(r2, r0, [r4]);
      r2 = globalThis;
      r7 = H.globalValue("Boolean");
      r2 = r3;
      if (r2) {
        r2 = r3.transform;
      }
      r3 = arg1;
      r2 = Reflect.apply(r7, r0, [r2]);
      r4 = Reflect.apply(r5, r6, [r3, r4, r2]);
      r3 = r4.then;
      r2 = make21294(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8230
  function make8230(env) {
    return H.capture(function fn8230(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r7 = arg1;
      r8 = r2[0];
      r2 = r2[1];
      r3 = r2[2];
      r0 = void 0;
      r3 = Reflect.apply(r8, r0, [r3]);
      r3 = r3.requireNativeModule;
      r6 = Reflect.apply(r3, r0, []);
      r5 = r6.copyToMediaStore;
      r4 = r7;
      if (r7) {
        r4 = r7;
        if (!(!(typeof r4 === "object"))) {
          r3 = {};
          r11 = r3;
          r10 = r7;
          r7 = H.spread(r11, r10);
          r7 = "parentFolder";
          r1 = r7 in r3;
          if (!(r1)) {
            r7 = "";
            r3.parentFolder = r7;
          }
          r7 = r3.mimeType;
          if (!(!(r7 === r0))) {
            r7 = r3.mime;
            if (!(r7 === r0)) {
              r7 = r3.mime;
              r3.mimeType = r7;
            }
          }
          r7 = "mime";
          r1 = delete r3[r7];
          r4 = r3;
        }
      }
      r3 = arg2;
      r7 = arg3;
      r2 = r2[3];
      r2 = Reflect.apply(r8, r0, [r2]);
      r2 = r2.pathOf;
      r2 = Reflect.apply(r2, r0, [r7]);
      r2 = Reflect.apply(r5, r6, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F8231
  function make8231(env) {
    return H.capture(function fn8231(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = "utf8";
      }
      r1 = null;
      r11 = r2;
      if (!(r2 === r1)) {
        r11 = r2;
        if (!(!(typeof r11 === "object"))) {
          r11 = r2.encoding;
        }
      }
      r2 = "utf8";
      r4 = r2;
      if (!(r11 === r0)) {
        r4 = r2;
        if (!(r11 === r1)) {
          r2 = globalThis;
          r2 = H.globalValue("String");
          r3 = Reflect.apply(r2, r0, [r11]);
          r2 = r3.toLowerCase;
          r4 = Reflect.apply(r2, r3, []);
        }
      }
      r2 = env;
      r5 = ["utf8", "ascii", "base64"];
      r3 = r5.includes;
      r3 = Reflect.apply(r3, r5, [r4]);
      r7 = r4;
      if (!(r3)) {
        r3 = globalThis;
        r5 = H.globalValue("Promise");
        r4 = r5.reject;
        r8 = r2[0];
        r6 = r2[1];
        r6 = r6[4];
        r6 = Reflect.apply(r8, r0, [r6]);
        r8 = r6.addCode;
        r6 = H.globalValue("TypeError");
        r3 = H.globalValue("HermesInternal");
        r10 = r3.concat;
        r9 = "\", expected one of utf8, ascii, base64";
        r3 = "Unsupported encoding \"";
        r13 = Reflect.apply(r10, r3, [r11, r9]);
        r9 = void 0;
        r14 = r9;
        r3 = Reflect.construct(r6, [r13]);
        r6 = "EINVAL";
        r3 = H.isObject(r3) ? r3 : r9;
        r3 = Reflect.apply(r8, r0, [r6, r3]);
        r3 = Reflect.apply(r4, r5, [r3]);
        return r3;
      }
      r5 = arg1;
      r6 = r2[0];
      r3 = r2[1];
      r2 = r3[2];
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.requireNativeModule;
      r4 = Reflect.apply(r2, r0, []);
      r2 = r4.getBlob;
      r5 = Reflect.apply(r2, r4, [r5, r7]);
      r4 = "ascii";
      r2 = r5;
      if (!(!(r7 === r4))) {
        r4 = r5.then;
        r3 = r3[5];
        r3 = Reflect.apply(r6, r0, [r3]);
        r3 = r3.toUnsignedBytes;
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F8232
  function make8232(env) {
    return H.capture(function fn8232(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r8 = arg1;
      r7 = r2[0];
      r6 = r2[1];
      r2 = r6[2];
      r0 = void 0;
      r2 = Reflect.apply(r7, r0, [r2]);
      r2 = r2.requireNativeModule;
      r4 = Reflect.apply(r2, r0, []);
      r3 = r4.addCompleteDownload;
      r2 = r8;
      if (r8) {
        r2 = r8;
        if (!(!(typeof r2 === "object"))) {
          r5 = {};
          r10 = r5;
          r9 = r8;
          r8 = H.spread(r10, r9);
          r8 = "showNotification";
          r1 = r8 in r5;
          if (r1) {
            r6 = r6[6];
            r6 = Reflect.apply(r7, r0, [r6]);
            r8 = r6.warnOnce;
            r7 = "ReactNativeBlobUtil.media.addDownload option \"showNotification\" is deprecated and will be removed; use \"notification\"";
            r6 = "media.addDownload.showNotification";
            r6 = Reflect.apply(r8, r0, [r6, r7]);
          }
          r6 = r5.notification;
          if (!(r6 === r0)) {
            r6 = r5.notification;
            r5.showNotification = r6;
          }
          r6 = "notification";
          r1 = delete r5[r6];
          r2 = r5;
        }
      }
      r4 = Reflect.apply(r3, r4, [r2]);
      r3 = r4.then;
      r2 = make21295(r0);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r2;
    }, env);
  }

  // F8233
  function make8233(env) {
    return H.capture(function fn8233(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env;
      r3 = arg1;
      r0 = void 0;
      if (!(r3 === r0)) {
        r2 = r4[0];
        r1 = r4[1];
        r1 = r1[2];
        r1 = Reflect.apply(r2, r0, [r1]);
        r1 = r1.requireNativeModule;
        r2 = Reflect.apply(r1, r0, []);
        r1 = r2.scanFile;
        r3 = Reflect.apply(r1, r2, [r3]);
        r2 = r3.then;
        r1 = make21296(r0);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.reject;
      r5 = r4[0];
      r4 = r4[1];
      r4 = r4[4];
      r4 = Reflect.apply(r5, r0, [r4]);
      r5 = r4.addCode;
      r4 = H.globalValue("TypeError");
      r6 = void 0;
      r8 = "Missing argument";
      r9 = r6;
      r1 = Reflect.construct(r4, [r8]);
      r4 = "EINVAL";
      r1 = H.isObject(r1) ? r1 : r6;
      r1 = Reflect.apply(r5, r0, [r4, r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21293
  function make21293(env) {
    return H.capture(function fn21293() {
      return void 0;
    }, env);
  }

  // F21294
  function make21294(env) {
    return H.capture(function fn21294() {
      return void 0;
    }, env);
  }

  // F21295
  function make21295(env) {
    return H.capture(function fn21295() {
      return void 0;
    }, env);
  }

  // F21296
  function make21296(env) {
    return H.capture(function fn21296() {
      return void 0;
    }, env);
  }

  return make1104(void 0);
};
