// Metro 2314 · shouldHandoffWebviewUpload
module.exports = function(H) {
  // F2315
  function make2315(env) {
    return H.capture(function module2314(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.WEBVIEW_UPLOAD_CHUNK_KIND = void 0;
      exports.WEBVIEW_UPLOAD_END_KIND = void 0;
      exports.WEBVIEW_UPLOAD_PICK_KIND = void 0;
      exports.shouldHandoffWebviewUpload = make16214(scope);
      exports.webviewUploadAbortScript = make16219(scope);
      exports.webviewUploadBootScript = make16216(scope);
      exports.webviewUploadChunkScript = make16217(scope);
      exports.webviewUploadEndScript = make16218(scope);
      exports.webviewUploadRequestOf = make16215(scope);
      exports.WEBVIEW_UPLOAD_PICK_KIND = "preview-upload-pick";
      scope[0] = "preview-upload-pick";
      exports.WEBVIEW_UPLOAD_CHUNK_KIND = "preview-upload-chunk";
      scope[1] = "preview-upload-chunk";
      exports.WEBVIEW_UPLOAD_END_KIND = "preview-upload-end";
      scope[2] = "preview-upload-end";
      scope[3] = "__dshWebviewUpload";
      scope[4] = 18;
      scope[5] = 4;
      return void 0;
    }, env);
  }

  // F16214 · shouldHandoffWebviewUpload
  function make16214(env) {
    return H.capture(function shouldHandoffWebviewUpload(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = arg1;
      r7 = r5.platform;
      r6 = "ios";
      if (!(!(r7 === r6))) {
        r6 = r5.externalUrl;
        if (!(r6)) {
          r6 = r5.systemVersion;
          r8 = "";
          if (!(!(typeof r6 === "string"))) {
            r5 = r6.trim;
            r8 = Reflect.apply(r5, r6, []);
          }
          r5 = false;
          if (r8) {
            r7 = r8.split;
            r6 = ".";
            r7 = Reflect.apply(r7, r8, [r6]);
            r6 = globalThis;
            r9 = H.globalValue("Number");
            r8 = r7[0];
            r0 = void 0;
            r9 = Reflect.apply(r9, r0, [r8]);
            r10 = H.globalValue("Number");
            r8 = r10.isFinite;
            r8 = Reflect.apply(r8, r10, [r9]);
            r5 = false;
            if (r8) {
              r8 = env;
              r2 = r8[4];
              r3 = r9 > r2;
              r5 = true;
              if (!(r3)) {
                r2 = r9 < r2;
                r5 = false;
                if (!(r2)) {
                  r9 = H.globalValue("Number");
                  r7 = r7[1];
                  r7 = Reflect.apply(r9, r0, [r7]);
                  r9 = H.globalValue("Number");
                  r6 = r9.isFinite;
                  r6 = Reflect.apply(r6, r9, [r7]);
                  if (r6) {
                    r0 = r8[5];
                    r6 = r7 >= r0;
                  }
                  r5 = r6;
                }
              }
            }
          }
          r0 = !r5;
          return r0;
        }
        r0 = false;
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16215 · webviewUploadRequestOf
  function make16215(env) {
    return H.capture(function webviewUploadRequestOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r2 = void 0;
              r4 = void 0;
              if (!(typeof r6 === "string")) { block = 320; continue; }
              if (!r6) { block = 320; continue; }
              r0 = null;
              r2 = null;
              handler = 316;
              r1 = globalThis;
              r5 = H.globalValue("JSON");
              r3 = r5.parse;
              r5 = Reflect.apply(r3, r5, [r6]);
              r4 = r5;
              r3 = null;
              if (!r5) { block = 91; continue; }
              r5 = r4;
              r3 = null;
              if (!(typeof r5 === "object")) { block = 91; continue; }
              r7 = H.globalValue("Array");
              r6 = r7.isArray;
              r5 = r4;
              r5 = Reflect.apply(r6, r7, [r5]);
              r3 = null;
              if (r5) { block = 91; continue; }
              r3 = r4;
            case 91:
              handler = 316;
              r2 = r3;
              handler = -1;
              r3 = r2;
              if (!r3) { block = 314; continue; }
              r3 = env;
              r4 = r2;
              r4 = r4.kind;
              r3 = r3[0];
              if (!(r4 === r3)) { block = 314; continue; }
              r3 = r2;
              r3 = r3.token;
              if (!(typeof r3 === "number")) { block = 312; continue; }
              r4 = H.globalValue("Number");
              r1 = r4.isSafeInteger;
              r1 = Reflect.apply(r1, r4, [r3]);
              if (!r1) { block = 312; continue; }
              r1 = 0;
              if (r3 < r1) { block = 312; continue; }
              r1 = r2;
              r1 = r1.multiple;
              if (!(typeof r1 === "boolean")) { block = 310; continue; }
              r1 = r2;
              r1 = r1.capture;
              if (!(typeof r1 === "boolean")) { block = 310; continue; }
              r1 = r2;
              r1 = r1.accept;
              if (r1 == r0) { block = 238; continue; }
              r1 = r2;
              r1 = r1.accept;
              if (!(typeof r1 === "string")) { block = 308; continue; }
            case 238:
              handler = -1;
              r1 = {token: null, accept: null, multiple: null, capture: null};
              r1.token = r3;
              r3 = r2;
              r4 = r3.accept;
              r3 = "";
              if (!(typeof r4 === "string")) { block = 282; continue; }
              r4 = r2;
              r3 = r4.accept;
            case 282:
              handler = -1;
              r1.accept = r3;
              r3 = r2.multiple;
              r1.multiple = r3;
              r2 = r2.capture;
              r1.capture = r2;
              return r1;
            case 308:
              handler = -1;
              return r0;
            case 310:
              handler = -1;
              return r0;
            case 312:
              handler = -1;
              return r0;
            case 314:
              handler = -1;
              return r0;
            case 316:
              handler = -1;
              r1 = caught;
              return r0;
            case 320:
              handler = -1;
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

  // F16216 · webviewUploadBootScript
  function make16216(env) {
    return H.capture(function webviewUploadBootScript() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = env;
      r9 = " = { receive: receive };\n})(); true;";
      r10 = H.text[44];
      r11 = "';\n  var END = '";
      r12 = "';\n  var CHUNK = '";
      r13 = ") return;\n  // 只接主框架：注入脚本在 iOS 上会被带进每一个 iframe，而 iframe 里的输入框选出来的文件\n  // 归的是那一帧的页面；在这里替它拦不但没用，还会让两三帧的点击各发一条同样形状的消息。\n  if (W.top !== W) return;\n\n  var PICK = '";
      r14 = "(function () {\n  var W = window;\n  if (W.";
      r15 = true;
      r16 = 47;
      r16 = H.template(r16, r15, r14, r13, r12, r11, r10, r9);
      r7 = r2[3];
      r14 = r2[0];
      r13 = r2[1];
      r12 = r2[2];
      r2 = globalThis;
      r3 = H.globalValue("String");
      r2 = r3.raw;
      r17 = r3;
      r15 = r7;
      r11 = r7;
      r2 = Reflect.apply(r2, r17, [r16, r15, r14, r13, r12, r11]);
      return r2;
    }, env);
  }

  // F16217 · webviewUploadChunkScript
  function make16217(env) {
    return H.capture(function webviewUploadChunkScript(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r2 = arg3;
      r3 = {kind: null, token: null, index: null, data: null};
      r1 = r0[1];
      r3.kind = r1;
      r1 = arg1;
      r3.token = r1;
      r1 = arg2;
      r3.index = r1;
      r1 = "";
      if (!(!(typeof r2 === "string"))) {
        r1 = r2;
      }
      r3.data = r1;
      r5 = r0[3];
      r0 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r4 = Reflect.apply(r1, r2, [r3]);
      r3 = r4.replace;
      r2 = "\\u003c";
      r1 = new RegExp("<", "g");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "\\u2028";
      r1 = new RegExp("\\u2028", "g");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "\\u2029";
      r1 = new RegExp("\\u2029", "g");
      r7 = Reflect.apply(r3, r4, [r1, r2]);
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r6 = ");\n  } catch (err) {}\n})(); true;";
      r8 = ";\n    if (S && typeof S.receive === 'function') S.receive(";
      r10 = "(function () {\n  try {\n    var S = window.";
      r9 = r5;
      r0 = Reflect.apply(r3, r10, [r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  // F16218 · webviewUploadEndScript
  function make16218(env) {
    return H.capture(function webviewUploadEndScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = arg1;
      r4 = {kind: null, token: null, index: null, name: null, type: null, size: null, lastModified: null, last: null};
      r3 = r1[2];
      r4.kind = r3;
      r3 = r2.token;
      r4.token = r3;
      r3 = r2.index;
      r4.index = r3;
      r3 = r2.name;
      r4.name = r3;
      r3 = r2.type;
      r4.type = r3;
      r3 = r2.size;
      r4.size = r3;
      r3 = r2.lastModified;
      r4.lastModified = r3;
      r2 = r2.last;
      r0 = true;
      r0 = r2 === r0;
      r4.last = r0;
      r6 = r1[3];
      r1 = globalThis;
      r3 = H.globalValue("JSON");
      r2 = r3.stringify;
      r5 = Reflect.apply(r2, r3, [r4]);
      r4 = r5.replace;
      r3 = "\\u003c";
      r2 = new RegExp("<", "g");
      r5 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.replace;
      r3 = "\\u2028";
      r2 = new RegExp("\\u2028", "g");
      r5 = Reflect.apply(r4, r5, [r2, r3]);
      r4 = r5.replace;
      r3 = "\\u2029";
      r2 = new RegExp("\\u2029", "g");
      r8 = Reflect.apply(r4, r5, [r2, r3]);
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = ");\n  } catch (err) {}\n})(); true;";
      r9 = ";\n    if (S && typeof S.receive === 'function') S.receive(";
      r11 = "(function () {\n  try {\n    var S = window.";
      r10 = r6;
      r1 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F16219 · webviewUploadAbortScript
  function make16219(env) {
    return H.capture(function webviewUploadAbortScript(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r0 = env;
      r3 = {kind: null, token: null, abort: true};
      r1 = r0[2];
      r3.kind = r1;
      r1 = arg1;
      r3.token = r1;
      r5 = r0[3];
      r0 = globalThis;
      r2 = H.globalValue("JSON");
      r1 = r2.stringify;
      r4 = Reflect.apply(r1, r2, [r3]);
      r3 = r4.replace;
      r2 = "\\u003c";
      r1 = new RegExp("<", "g");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "\\u2028";
      r1 = new RegExp("\\u2028", "g");
      r4 = Reflect.apply(r3, r4, [r1, r2]);
      r3 = r4.replace;
      r2 = "\\u2029";
      r1 = new RegExp("\\u2029", "g");
      r7 = Reflect.apply(r3, r4, [r1, r2]);
      r0 = H.globalValue("HermesInternal");
      r3 = r0.concat;
      r6 = ");\n  } catch (err) {}\n})(); true;";
      r8 = ";\n    if (S && typeof S.receive === 'function') S.receive(";
      r10 = "(function () {\n  try {\n    var S = window.";
      r9 = r5;
      r0 = Reflect.apply(r3, r10, [r9, r8, r7, r6]);
      return r0;
    }, env);
  }

  return make2315(void 0);
};
