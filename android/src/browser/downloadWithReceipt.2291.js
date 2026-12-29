// Metro 2291 · downloadWithReceipt
module.exports = function(H) {
  // F2292
  function make2292(env) {
    return H.capture(function module2291(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make16105(void 0);
      scope[4] = make16107(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.downloadWithReceipt = make16106(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F16105 · fileNameOf
  function make16105(env) {
    return H.capture(function fileNameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = void 0;
              r1 = void 0;
              r2 = r4.split;
              r0 = new RegExp("[?#]", "");
              r0 = Reflect.apply(r2, r4, [r0]);
              r4 = r0[0];
              r2 = r4.slice;
              r5 = r4.lastIndexOf;
              r0 = "/";
              r5 = Reflect.apply(r5, r4, [r0]);
              r0 = 1;
              r0 = r5 + r0;
              r0 = Reflect.apply(r2, r4, [r0]);
              r1 = r0;
              handler = 85;
              r2 = globalThis;
              r2 = H.globalValue("decodeURIComponent");
              r1 = Reflect.apply(r2, r3, [r0]);
              block = 90; continue;
            case 85:
              handler = -1;
              r2 = caught;
              r1 = r0;
            case 90:
              handler = -1;
              r0 = r1;
              r2 = r0.length;
              r0 = 0;
              r2 = r2 > r0;
              r0 = "download";
              if (!r2) { block = 114; continue; }
              r0 = r1;
            case 114:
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

  // F16106 · downloadWithReceipt
  function make16106(env) {
    return H.capture(function downloadWithReceipt(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F16107 · _downloadWithReceipt
  function make16107(env) {
    return H.capture(function _downloadWithReceipt() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make26578(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F26578
  function make26578(env) {
    return H.capture(function fn26578(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make33807(scope));
    }, env);
  }

  // F33807 · ?anon_0_
  function make33807(env) {
    return H.capture(function fn33807(arg1, arg2, arg3) {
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
              if (r0 === r4) { block = 710; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 673; continue; }
              handler = 662;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r5 = 0;
              if (r5 === r7) { block = 327; continue; }
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 299; continue; }
              r5 = r1[3];
              r5[3] = r0;
              r5 = r5[3];
              r8 = r5.displayName;
              if (r8) { block = 105; continue; }
              r5 = r1[3];
              r8 = r5[2];
            case 105:
              handler = 662;
              r5 = r1[3];
              r7 = r1[4];
              r5[4] = r8;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[5];
              r8 = void 0;
              r7 = Reflect.apply(r9, r8, [r7]);
              r9 = r7.recordDownload;
              r7 = {url: null, fileName: null, status: null, localPath: null, mime: null, displayName: null};
              r10 = r5[0];
              r7.url = r10;
              r10 = r5[2];
              r7.fileName = r10;
              r5 = r5[3];
              r11 = r5.outcome;
              r10 = "failed";
              r5 = "shared";
              if (!(r11 === r5)) { block = 194; continue; }
              r10 = "done";
            case 194:
              handler = 662;
              r5 = r1[3];
              r7.status = r10;
              r10 = r5[3];
              r10 = r10.localPath;
              r7.localPath = r10;
              r10 = r5[3];
              r10 = r10.mime;
              r7.mime = r10;
              r10 = r5[4];
              r7.displayName = r10;
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r5[1];
              r5 = null;
              if (r7 == r5) { block = 266; continue; }
              r5 = r1[3];
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
            case 266:
              handler = 662;
              r5 = r1[3];
              r5 = r5[3];
              r7 = r5.outcome;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 299:
              handler = 662;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 318:
              handler = 662;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 327:
              handler = 662;
              r10 = 1;
              if (r3 === r10) { block = 653; continue; }
              if (r3 === r4) { block = 634; continue; }
              r9 = env.p;
              r1[4] = r9;
              r5 = H.scope(null);
              r1[3] = r5;
              r13 = r1[0];
              r5[0] = r13;
              r7 = r1[1];
              r5[1] = r7;
              r14 = r1[2];
              r8 = void 0;
              r5[2] = r8;
              r5[3] = r8;
              r5[4] = r8;
              r7 = r9[3];
              r15 = Reflect.apply(r7, r8, [r13]);
              r5[2] = r15;
              r7 = r9[0];
              r5 = r9[1];
              r5 = r5[2];
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = r5.isInlineOnlyUrl;
              r11 = Reflect.apply(r5, r8, [r13]);
              r7 = r9[0];
              r5 = r9[1];
              if (r11) { block = 551; continue; }
              r11 = r5[5];
              r11 = Reflect.apply(r7, r8, [r11]);
              r12 = r11.recordDownload;
              r11 = {url: null, fileName: null, status: "started"};
              r11.url = r13;
              r11.fileName = r15;
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r9[0];
              r11 = r9[1];
              r11 = r11[2];
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r11.downloadPreviewFileWithResult;
              r11 = {referer: null};
              r11.referer = r14;
              r11 = Reflect.apply(r12, r8, [r13, r11]);
              r1[5] = r10;
              r2 = r10;
              r1[6] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 551:
              handler = 662;
              r5 = r5[3];
              r5 = Reflect.apply(r7, r8, [r5]);
              r7 = r5.showToast;
              r5 = {text: null, tone: "warn"};
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[4];
              r9 = Reflect.apply(r10, r8, [r9]);
              r10 = r9.t;
              r9 = "browser.download.openFailed";
              r9 = Reflect.apply(r10, r8, [r9]);
              r5.text = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: "failed", done: true};
              return r5;
            case 634:
              handler = 662;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 653:
              handler = 662;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 662:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 673:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 696; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 696:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 708:
              handler = -1;
              throw r0;
            case 710:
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

  return make2292(void 0);
};
