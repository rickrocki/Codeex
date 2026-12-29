// Metro 2414 · shareKindLabel
module.exports = function(H) {
  // F2415
  function make2415(env) {
    return H.capture(function module2414(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_shareKindLabel = make16673(scope);
      scope[6] = fn_shareKindLabel;
      scope[9] = make16676(scope);
      const fn_getPendingTextSelections = make16677(scope);
      scope[10] = fn_getPendingTextSelections;
      const fn_textSelectionToDraft = make16679(scope);
      scope[11] = fn_textSelectionToDraft;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ackSharedContent = make16671(scope);
      exports.canReceiveTextSelection = make16675(scope);
      exports.getPendingSharedContent = make16670(scope);
      exports.getPendingTextSelections = fn_getPendingTextSelections;
      exports.landTextSelection = make16680(scope);
      exports.shareKindLabel = fn_shareKindLabel;
      exports.sharedContentToFiles = make16674(scope);
      exports.sourceShareText = void 0;
      exports.subscribeSharedContent = make16672(scope);
      exports.subscribeTextSelection = make16678(scope);
      exports.textSelectionToDraft = fn_textSelectionToDraft;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_NativeModules = imported.NativeModules;
      const get_DSHShareReceiver = get_NativeModules.DSHShareReceiver;
      scope[3] = get_DSHShareReceiver;
      scope[4] = "dsh.share.received";
      const fn_sourceShareText = make16681(scope);
      scope[5] = fn_sourceShareText;
      exports.sourceShareText = fn_sourceShareText;
      const get_NativeModules2 = imported.NativeModules;
      const get_DSHTextSelection = get_NativeModules2.DSHTextSelection;
      scope[7] = get_DSHTextSelection;
      scope[8] = "dsh.text-selection.received";
      return void 0;
    }, env);
  }

  // F16670 · getPendingSharedContent
  function make16670(env) {
    return H.capture(function getPendingSharedContent() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[3];
      r0 = null;
      r1 = r4 == r0;
      r2 = void 0;
      if (!(r1)) {
        r3 = r4.getPendingShares;
        r2 = Reflect.apply(r3, r4, []);
      }
      if (!(!(r2 == r0))) {
        r3 = globalThis;
        r5 = H.globalValue("Promise");
        r4 = r5.resolve;
        r3 = [];
        r2 = Reflect.apply(r4, r5, [r3]);
      }
      return r2;
    }, env);
  }

  // F16671 · ackSharedContent
  function make16671(env) {
    return H.capture(function ackSharedContent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[3];
              if (!r2) { block = 45; continue; }
              r1 = arg1;
              r3 = r1.length;
              r0 = 0;
              if (r3 === r0) { block = 45; continue; }
              handler = 39;
              r0 = r2.ackPendingShares;
              r0 = Reflect.apply(r0, r2, [r1]);
              block = 41; continue;
            case 39:
              handler = -1;
              r0 = caught;
            case 41:
              handler = -1;
              r0 = void 0;
              return r0;
            case 45:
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

  // F16672 · subscribeSharedContent
  function make16672(env) {
    return H.capture(function subscribeSharedContent(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r0 = H.scope(env);
      r1 = arg1;
      r0[0] = r1;
      r1 = arg2;
      r0[1] = r1;
      r5 = make27209(r0);
      r6 = r2[3];
      r3 = r2[2];
      if (!(r6)) {
        r7 = r3.DeviceEventEmitter;
        r4 = r7.addListener;
        r1 = r2[4];
        r1 = Reflect.apply(r4, r7, [r1, r5]);
      } else {
        r3 = r3.NativeEventEmitter;
        r4 = void 0;
        r10 = r4;
        r9 = r6;
        r3 = Reflect.construct(r3, [r9]);
        r4 = H.isObject(r3) ? r3 : r4;
        r3 = r4.addListener;
        r2 = r2[4];
        r1 = Reflect.apply(r3, r4, [r2, r5]);
      }
      r0[2] = r1;
      r0 = make27210(r0);
      return r0;
    }, env);
  }

  // F16673 · shareKindLabel
  function make16673(env) {
    return H.capture(function shareKindLabel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[5];
      }
      r3 = arg1;
      if (!(r3)) {
        r3 = "";
      }
      r1 = r3.toLowerCase;
      r4 = Reflect.apply(r1, r3, []);
      r3 = r4.startsWith;
      r1 = "image/";
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(r1)) {
        r3 = r4.startsWith;
        r1 = "video/";
        r1 = Reflect.apply(r3, r4, [r1]);
        if (!(r1)) {
          r3 = r4.startsWith;
          r1 = "audio/";
          r1 = Reflect.apply(r3, r4, [r1]);
          if (!(r1)) {
            r1 = "application/pdf";
            if (!(r4 === r1)) {
              r3 = r4.startsWith;
              r1 = "text/";
              r1 = Reflect.apply(r3, r4, [r1]);
              if (!(r1)) {
                r1 = "application/json";
                if (!(r4 === r1)) {
                  r3 = new RegExp("spreadsheet|ms-excel|csv", "");
                  r1 = r3.test;
                  r1 = Reflect.apply(r1, r3, [r4]);
                  if (!(r1)) {
                    r3 = new RegExp("presentation|powerpoint", "");
                    r1 = r3.test;
                    r1 = Reflect.apply(r1, r3, [r4]);
                    if (!(r1)) {
                      r3 = new RegExp("word|opendocument\\.text", "");
                      r1 = r3.test;
                      r1 = Reflect.apply(r1, r3, [r4]);
                      if (!(r1)) {
                        r3 = new RegExp("zip|compressed|tar|gzip|rar", "");
                        r1 = r3.test;
                        r1 = Reflect.apply(r1, r3, [r4]);
                        if (!(r1)) {
                          r1 = "misc.share.kind.file";
                          r1 = Reflect.apply(r2, r0, [r1]);
                          return r1;
                        }
                        r1 = "misc.share.kind.archive";
                        r1 = Reflect.apply(r2, r0, [r1]);
                        return r1;
                      }
                      r1 = "misc.share.kind.word";
                      r1 = Reflect.apply(r2, r0, [r1]);
                      return r1;
                    }
                    r1 = "misc.share.kind.presentation";
                    r1 = Reflect.apply(r2, r0, [r1]);
                    return r1;
                  }
                  r1 = "misc.share.kind.spreadsheet";
                  r1 = Reflect.apply(r2, r0, [r1]);
                  return r1;
                }
              }
              r1 = "misc.share.kind.text";
              r1 = Reflect.apply(r2, r0, [r1]);
              return r1;
            }
            r1 = "misc.share.kind.pdf";
            r1 = Reflect.apply(r2, r0, [r1]);
            return r1;
          }
          r1 = "misc.share.kind.audio";
          r1 = Reflect.apply(r2, r0, [r1]);
          return r1;
        }
        r1 = "misc.share.kind.video";
        r1 = Reflect.apply(r2, r0, [r1]);
        return r1;
      }
      r1 = "misc.share.kind.image";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r1;
    }, env);
  }

  // F16674 · sharedContentToFiles
  function make16674(env) {
    return H.capture(function sharedContentToFiles(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[5];
      }
      r1 = H.scope(env);
      r3 = arg1;
      r1[0] = r2;
      r2 = r3.map;
      r1 = make27211(r1);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F16675 · canReceiveTextSelection
  function make16675(env) {
    return H.capture(function canReceiveTextSelection() {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[7];
      r0 = null;
      r1 = null;
      if (r2) {
        r3 = r2.getPendingSelections;
        r1 = null;
        if (!(!(typeof r3 === "function"))) {
          r1 = r2;
        }
      }
      r0 = r1 !== r0;
      return r0;
    }, env);
  }

  // F16676 · usableSelectionModule
  function make16676(env) {
    return H.capture(function usableSelectionModule() {
      var r0, r1, r2;
      r1 = env;
      r1 = r1[7];
      if (r1) {
        r2 = r1.getPendingSelections;
        if (!(!(typeof r2 === "function"))) {
          return r1;
        }
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16677 · getPendingTextSelections
  function make16677(env) {
    return H.capture(function getPendingTextSelections() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[9];
              r0 = void 0;
              r2 = Reflect.apply(r1, r0, []);
              if (r2) { block = 40; continue; }
              r1 = globalThis;
              r4 = H.globalValue("Promise");
              r3 = r4.resolve;
              r1 = [];
              r1 = Reflect.apply(r3, r4, [r1]);
              return r1;
            case 40:
              handler = 67;
              r1 = r2.getPendingSelections;
              r2 = Reflect.apply(r1, r2, []);
              r1 = r2.catch;
              r0 = make27212(r0);
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 67:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Promise");
              r1 = r2.resolve;
              r0 = [];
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

  // F16678 · subscribeTextSelection
  function make16678(env) {
    return H.capture(function subscribeTextSelection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r2 = arg1;
              r0[0] = r2;
              r2 = arg2;
              r0[1] = r2;
              r3 = r1[9];
              r2 = void 0;
              r5 = Reflect.apply(r3, r2, []);
              if (r5) { block = 40; continue; }
              r2 = make27213(r2);
              return r2;
            case 40:
              handler = -1;
              r4 = make27214(r0);
              handler = 100;
              r2 = r1[2];
              r2 = r2.NativeEventEmitter;
              r3 = void 0;
              r8 = r3;
              r7 = r5;
              r2 = Reflect.construct(r2, [r7]);
              r5 = H.isObject(r2) ? r2 : r3;
              r3 = r5.addListener;
              r2 = r1[8];
              r2 = Reflect.apply(r3, r5, [r2, r4]);
              r0[2] = r2;
              handler = -1;
              r2 = make27215(r0);
              return r2;
            case 100:
              handler = -1;
              r2 = caught;
              r2 = r1[2];
              r3 = r2.DeviceEventEmitter;
              r2 = r3.addListener;
              r1 = r1[8];
              r1 = Reflect.apply(r2, r3, [r1, r4]);
              r0[3] = r1;
              r0 = make27216(r0);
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

  // F16679 · textSelectionToDraft
  function make16679(env) {
    return H.capture(function textSelectionToDraft(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arguments[1];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r3 = "";
      }
      r1 = env;
      r2 = arg1;
      r4 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.textSelectionDraft;
      r1 = Reflect.apply(r1, r0, [r2, r3]);
      return r1;
    }, env);
  }

  // F16680 · landTextSelection
  function make16680(env) {
    return H.capture(function landTextSelection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r10 = arguments[2];
              r4 = void 0;
              if (!(r10 === r4)) { block = 35; continue; }
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[5];
              r0 = Reflect.apply(r2, r4, [r0]);
              r10 = r0.draftTextOf;
            case 35:
              handler = -1;
              r3 = arg2;
              r0 = void 0;
              r5 = void 0;
              r9 = void 0;
              if (!r3) { block = 55; continue; }
              r2 = r3.sessionId;
              if (r2) { block = 59; continue; }
            case 55:
              handler = -1;
              r2 = 0;
              return r2;
            case 59:
              handler = -1;
              r6 = r1[0];
              r2 = r1[1];
              r2 = r2[5];
              r2 = Reflect.apply(r6, r4, [r2]);
              r7 = r2.draftKeyOf;
              r6 = r3.deviceId;
              if (r6) { block = 94; continue; }
              r6 = "";
            case 94:
              handler = -1;
              r2 = arg1;
              r3 = r3.sessionId;
              r3 = Reflect.apply(r7, r4, [r6, r3]);
              r6 = 0;
              r0 = 0;
              r5 = 0;
              r8 = r2;
              r7 = H.begin(r8);
              r2 = 1;
            case 123:
              handler = -1;
              r11 = r8;
              step = H.next(r7); if (step) { r13 = step.value; } else { r7 = r13 = void 0; };
              r11 = r7;
              if (r11 === r4) { block = 219; continue; }
              handler = 212;
              r12 = r1[11];
              r11 = Reflect.apply(r10, r4, [r3]);
              r11 = Reflect.apply(r12, r4, [r13, r11]);
              r9 = r11;
              if (r11) { block = 160; continue; }
              block = 123; continue;
            case 160:
              handler = 212;
              r12 = r1[0];
              r11 = r1[1];
              r11 = r11[5];
              r11 = Reflect.apply(r12, r4, [r11]);
              r13 = r11.writeDraft;
              r11 = r9;
              r12 = r11.text;
              r12 = Reflect.apply(r13, r4, [r3, r12]);
              r5 = r11.caret;
              r11 = r0;
              r0 = r11 + r2;
              block = 123; continue;
            case 212:
              handler = -1;
              r2 = caught;
              H.close(r7, true);
              throw r2;
            case 219:
              handler = -1;
              r2 = r0;
              if (!(r2 > r6)) { block = 269; continue; }
              r2 = r1[0];
              r1 = r1[1];
              r1 = r1[6];
              r1 = Reflect.apply(r2, r4, [r1]);
              r2 = r1.requestComposerFocus;
              r1 = {start: null, end: null};
              r1.start = r5;
              r1.end = r5;
              r1 = Reflect.apply(r2, r4, [r3, r1]);
            case 269:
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

  // F16681 · sourceShareText
  function make16681(env) {
    return H.capture(function sourceShareText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[2];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[3];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F27209
  function make27209(env) {
    return H.capture(function fn27209() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env.p;
      r4 = r3[3];
      r0 = null;
      r2 = r4 == r0;
      r1 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r3 = r4.getPendingShares;
        r6 = Reflect.apply(r3, r4, []);
      }
      if (!(!(r6 == r0))) {
        r3 = globalThis;
        r5 = H.globalValue("Promise");
        r4 = r5.resolve;
        r3 = [];
        r6 = Reflect.apply(r4, r5, [r3]);
      }
      r3 = env;
      r5 = r6.then;
      r4 = make34133(r3);
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r5.catch;
      r3 = make34134(r3);
      r3 = Reflect.apply(r4, r5, [r3]);
      return r1;
    }, env);
  }

  // F27210
  function make27210(env) {
    return H.capture(function fn27210() {
      const value = env[2];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F27211
  function make27211(env) {
    return H.capture(function fn27211(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r3 = r4.name;
      if (!(r3)) {
        r3 = r4.text;
      }
      if (!(r3)) {
        r3 = "";
      }
      r2 = env;
      r1 = r3.trim;
      r3 = Reflect.apply(r1, r3, []);
      if (!(r3)) {
        r5 = r2[0];
        r1 = "misc.share.untitled";
        r0 = void 0;
        r3 = Reflect.apply(r5, r0, [r1]);
      }
      r1 = {name: null, kind: null};
      r1.name = r3;
      r3 = env.p;
      r5 = r3[6];
      r3 = r4.mediaType;
      r2 = r2[0];
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r3, r2]);
      r1.kind = r2;
      r2 = r4.uri;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {uri: null};
        r5 = r4.uri;
        r3.uri = r5;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      r2 = r4.text;
      if (!(r2)) {
        r2 = {};
      } else {
        r3 = {text: null};
        r4 = r4.text;
        r3.text = r4;
        r2 = r3;
      }
      r7 = r1;
      r6 = r2;
      r2 = H.spread(r7, r6);
      return r1;
    }, env);
  }

  // F27212
  function make27212(env) {
    return H.capture(function fn27212() {
      return [];
    }, env);
  }

  // F27213
  function make27213(env) {
    return H.capture(function fn27213() {
      return void 0;
    }, env);
  }

  // F27214 · drain
  function make27214(env) {
    return H.capture(function drain() {
      const get_p = env.p;
      const value = get_p[10];
      const value2 = value();
      const get_then = value2.then;
      const value3 = make34135(env);
      const value4 = Reflect.apply(get_then, value2, [value3]);
      const get_catch = value4.catch;
      const value5 = make34136(env);
      Reflect.apply(get_catch, value4, [value5]);
      return void 0;
    }, env);
  }

  // F27215
  function make27215(env) {
    return H.capture(function fn27215() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 19;
              r0 = env;
              r1 = r0[2];
              r0 = r1.remove;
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

  // F27216
  function make27216(env) {
    return H.capture(function fn27216() {
      const value = env[3];
      const get_remove = value.remove;
      return Reflect.apply(get_remove, value, []);
    }, env);
  }

  // F34133
  function make34133(env) {
    return H.capture(function fn34133(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.length;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r2 = env;
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34134
  function make34134(env) {
    return H.capture(function fn34134(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F34135
  function make34135(env) {
    return H.capture(function fn34135(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r2 = r3.length;
      r0 = 0;
      if (!(!(r2 > r0))) {
        r2 = env;
        r2 = r2[0];
        r1 = void 0;
        r2 = Reflect.apply(r2, r1, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34136
  function make34136(env) {
    return H.capture(function fn34136(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[1];
      if (r2) {
        r1 = arg1;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2415(void 0);
};
