// Metro 1839 · openDeliverableFile
module.exports = function(H) {
  // F1840
  function make1840(env) {
    return H.capture(function module1839(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r2 = H.scope(env);
      r6 = metroRequire;
      r2[0] = r6;
      r9 = exports;
      r3 = dependencies;
      r2[1] = r3;
      r5 = make12732(r2);
      r2[4] = r5;
      r4 = make12733(r2);
      r2[5] = r4;
      r4 = make12735(r2);
      r2[6] = r4;
      r1 = void 0;
      r7 = make12736(r1);
      r2[7] = r7;
      r4 = make12737(r2);
      r2[9] = r4;
      r4 = make12739(r2);
      r2[10] = r4;
      r4 = globalThis;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = "__esModule";
      r8 = {value: true};
      r8 = Reflect.apply(r11, r12, [r9, r10, r8]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12740(r2);
      r10.get = r8;
      r8 = "DeliverableRangeUnsupportedError";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12741(r2);
      r10.get = r8;
      r8 = "SESSION_FILE_ROUTE";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12742(r2);
      r10.get = r8;
      r8 = "canStreamMedia";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12743(r2);
      r10.get = r8;
      r8 = "clearAllDeliverableCaches";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12744(r2);
      r10.get = r8;
      r8 = "deliverableCacheBytes";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r8 = make12731(r2);
      r9.deliverableTooLargeError = r8;
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12745(r2);
      r10.get = r8;
      r8 = "downloadDeliverableFile";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12746(r2);
      r10.get = r8;
      r8 = "fetchDeliverableFile";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12747(r2);
      r10.get = r8;
      r8 = "fetchDeliverablePreview";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r12 = H.globalValue("Object");
      r11 = r12.defineProperty;
      r10 = {enumerable: true, get: null};
      r8 = make12748(r2);
      r10.get = r8;
      r8 = "fetchDeliverableRange";
      r8 = Reflect.apply(r11, r12, [r9, r8, r10]);
      r9.fileNameOfPath = r7;
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make12749(r2);
      r8.get = r7;
      r7 = "hasLocalDeliverable";
      r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make12750(r2);
      r8.get = r7;
      r7 = "hostFileRoute";
      r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make12751(r2);
      r8.get = r7;
      r7 = "isStreamableKind";
      r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
      r11 = H.globalValue("Object");
      r10 = r11.defineProperty;
      r8 = {enumerable: true, get: null};
      r7 = make12752(r2);
      r8.get = r7;
      r7 = "mediaStreamFailureOf";
      r7 = Reflect.apply(r10, r11, [r9, r7, r8]);
      r9.openDeliverableFile = r5;
      r5 = make12738(r2);
      r7 = r3[19];
      r7 = Reflect.apply(r6, r1, [r7]);
      r8 = H.pilot.codeexLink;
      r5 = Reflect.apply(r8, r1, [r5, r9, r7]);
      r9.openLinkedFile = r5;
      r10 = H.globalValue("Object");
      r8 = r10.defineProperty;
      r7 = {enumerable: true, get: null};
      r5 = make12753(r2);
      r7.get = r5;
      r5 = "openPdfRangePreview";
      r5 = Reflect.apply(r8, r10, [r9, r5, r7]);
      r10 = H.globalValue("Object");
      r8 = r10.defineProperty;
      r7 = {enumerable: true, get: null};
      r5 = make12754(r2);
      r7.get = r5;
      r5 = "openStreamedMedia";
      r5 = Reflect.apply(r8, r10, [r9, r5, r7]);
      r10 = H.globalValue("Object");
      r8 = r10.defineProperty;
      r7 = {enumerable: true, get: null};
      r5 = make12755(r2);
      r7.get = r5;
      r5 = "readDeliverableBytes";
      r5 = Reflect.apply(r8, r10, [r9, r5, r7]);
      r5 = make12734(r2);
      r9.saveDeliverableFile = r5;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = {enumerable: true, get: null};
      r4 = make12756(r2);
      r5.get = r4;
      r4 = "subscribeMediaStreamFails";
      r4 = Reflect.apply(r7, r8, [r9, r4, r5]);
      r4 = r3[5];
      r5 = Reflect.apply(r6, r1, [r4]);
      r4 = r5.default;
      r3 = r3[6];
      r3 = Reflect.apply(r6, r1, [r3]);
      r3 = Reflect.apply(r4, r5, [r3]);
      r2[2] = r3;
      r3 = make12757(r2);
      r2[3] = r3;
      r0 = 0;
      r2[8] = r0;
      return r1;
    }, env);
  }

  // F12731 · deliverableTooLargeError
  function make12731(env) {
    return H.capture(function deliverableTooLargeError(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arguments[2];
            r0 = void 0;
            if (!(r3 === r0)) { block = 16; continue; }
            r3 = r2[3];
          case 16:
            r8 = arguments[3];
            if (!(r8 === r0)) { block = 27; continue; }
            r8 = "open";
          case 27:
            r5 = arg2;
            r4 = "open";
            if (r8 === r4) { block = 123; continue; }
            if (r5 === r0) { block = 119; continue; }
            r6 = r2[0];
            r4 = r2[1];
            r4 = r4[10];
            r4 = Reflect.apply(r6, r0, [r4]);
            r4 = r4.deliverableBytesTooLarge;
            r4 = Reflect.apply(r4, r0, [r5]);
            if (!r4) { block = 119; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Error");
            r4 = "svc.file.tooLargeSave";
            r6 = "share";
            if (!(r8 === r6)) { block = 97; continue; }
            r4 = "svc.file.tooLargeShare";
          case 97:
            r10 = Reflect.apply(r3, r0, [r4]);
            r6 = void 0;
            r11 = r6;
            r4 = Reflect.construct(r7, [r10]);
            r4 = H.isObject(r4) ? r4 : r6;
            return r4;
          case 119:
            r1 = null;
            return r1;
          case 123:
            r4 = arg1;
            r6 = r2[0];
            r2 = r2[1];
            r2 = r2[10];
            r2 = Reflect.apply(r6, r0, [r2]);
            r2 = r2.deliverableOpenPlanOf;
            r2 = Reflect.apply(r2, r0, [r4, r5]);
            r5 = r2.mode;
            r4 = "save-only";
            if (!(r5 === r4)) { block = 183; continue; }
            r4 = r2.reason;
            r2 = "unsupported";
            if (!(r4 === r2)) { block = 187; continue; }
          case 183:
            r1 = null;
            return r1;
          case 187:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r2 = "svc.file.tooLargeView";
            r10 = Reflect.apply(r3, r0, [r2]);
            r3 = void 0;
            r11 = r3;
            r2 = Reflect.construct(r4, [r10]);
            r2 = H.isObject(r2) ? r2 : r3;
            return r2;
        }
      }
    }, env);
  }

  // F12732 · openDeliverableFile
  function make12732(env) {
    return H.capture(function openDeliverableFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[5];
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

  // F12733 · _openDeliverableFile
  function make12733(env) {
    return H.capture(function _openDeliverableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23996(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[5] = r2;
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

  // F12734 · saveDeliverableFile
  function make12734(env) {
    return H.capture(function saveDeliverableFile(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[6];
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

  // F12735 · _saveDeliverableFile
  function make12735(env) {
    return H.capture(function _saveDeliverableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23997(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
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

  // F12736 · fileNameOfPath
  function make12736(env) {
    return H.capture(function fileNameOfPath(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r4 = r5.max;
      r2 = r3.lastIndexOf;
      r1 = "/";
      r2 = Reflect.apply(r2, r3, [r1]);
      r6 = r3.lastIndexOf;
      r1 = "\\";
      r1 = Reflect.apply(r6, r3, [r1]);
      r2 = Reflect.apply(r4, r5, [r2, r1]);
      r0 = 0;
      r1 = r3;
      if (!(!(r2 >= r0))) {
        r4 = r3.slice;
        r0 = 1;
        r2 = r2 + r0;
        r2 = Reflect.apply(r4, r3, [r2]);
        if (!(r2)) {
          r2 = r3;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12737 · nextLinkPresentation
  function make12737(env) {
    return H.capture(function nextLinkPresentation() {
      const value = env[8];
      const value2 = value + 1;
      env[8] = value2;
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value3 = Reflect.apply(get_now, global_Date, []);
      const get_toString = value3.toString;
      const value4 = Reflect.apply(get_toString, value3, [36]);
      const value5 = env[8];
      const get_toString2 = value5.toString;
      const value6 = Reflect.apply(get_toString2, value5, [36]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "link-", [value4, "-", value6]);
    }, env);
  }

  // F12738 · openLinkedFile
  function make12738(env) {
    return H.capture(function openLinkedFile(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F12739 · _openLinkedFile
  function make12739(env) {
    return H.capture(function _openLinkedFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make23998(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F12740 · get
  function make12740(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.DeliverableRangeUnsupportedError;
    }, env);
  }

  // F12741 · get
  function make12741(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.SESSION_FILE_ROUTE;
    }, env);
  }

  // F12742 · get
  function make12742(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.canStreamMedia;
    }, env);
  }

  // F12743 · get
  function make12743(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.clearAllDeliverableCaches;
    }, env);
  }

  // F12744 · get
  function make12744(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.deliverableCacheBytes;
    }, env);
  }

  // F12745 · get
  function make12745(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.downloadDeliverableFile;
    }, env);
  }

  // F12746 · get
  function make12746(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.fetchDeliverableFile;
    }, env);
  }

  // F12747 · get
  function make12747(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.fetchDeliverablePreview;
    }, env);
  }

  // F12748 · get
  function make12748(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.fetchDeliverableRange;
    }, env);
  }

  // F12749 · get
  function make12749(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.hasLocalDeliverable;
    }, env);
  }

  // F12750 · get
  function make12750(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      return value4.hostFileRoute;
    }, env);
  }

  // F12751 · get
  function make12751(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.isStreamableKind;
    }, env);
  }

  // F12752 · get
  function make12752(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.mediaStreamFailureOf;
    }, env);
  }

  // F12753 · get
  function make12753(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      return value4.openPdfRangePreview;
    }, env);
  }

  // F12754 · get
  function make12754(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.openStreamedMedia;
    }, env);
  }

  // F12755 · get
  function make12755(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[3];
      const value4 = value(value3);
      return value4.readDeliverableBytes;
    }, env);
  }

  // F12756 · get
  function make12756(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[2];
      const value4 = value(value3);
      return value4.subscribeMediaStreamFails;
    }, env);
  }

  // F12757 · sourceDeliverableText
  function make12757(env) {
    return H.capture(function sourceDeliverableText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[7];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[8];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[9];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  // F23996
  function make23996(env) {
    return H.capture(function fn23996(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      const value3 = arguments[4];
      scope[4] = value3;
      const value4 = arguments[5];
      scope[5] = value4;
      const value5 = arguments[6];
      scope[6] = value5;
      scope[22] = 0;
      scope[23] = 0;
      scope[20] = 0;
      const value6 = H.generator(make32459(scope));
      const get_next = value6.next;
      Reflect.apply(get_next, value6, []);
      return value6;
    }, env);
  }

  // F23997
  function make23997(env) {
    return H.capture(function fn23997(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = arguments[2];
      scope[2] = value;
      const value2 = arguments[3];
      scope[3] = value2;
      const value3 = arguments[4];
      scope[4] = value3;
      scope[11] = 0;
      scope[12] = 0;
      scope[9] = 0;
      const value4 = H.generator(make32460(scope));
      const get_next = value4.next;
      Reflect.apply(get_next, value4, []);
      return value4;
    }, env);
  }

  // F23998
  function make23998(env) {
    return H.capture(function fn23998(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = arguments[3];
      scope[3] = value;
      const value2 = arguments[4];
      scope[4] = value2;
      scope[9] = 0;
      scope[10] = 0;
      const value3 = H.generator(make32461(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F32459 · ?anon_0_
  function make32459(env) {
    return H.capture(function fn32459(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, r49, r50, r51, r52, r53;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[23];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 3850; continue; }
              r0 = arg2;
              r3 = arg1;
              r34 = r2;
              r7 = 3;
              r33 = 10;
              r5 = 1;
              r32 = 0;
              r31 = void 0;
              r30 = "";
              r29 = true;
              r28 = null;
              r27 = env.p;
              r26 = globalThis;
              r25 = "svc.file.tooLargeView";
              r24 = "svc.file.empty";
              r23 = 4;
              r22 = "image";
              r21 = 5;
              r20 = 6;
              r19 = 7;
              r18 = "video";
              r17 = 8;
              r16 = 9;
              r15 = ":";
              r14 = "file:";
              r13 = "link";
              r12 = "pptx";
              r11 = "xlsx";
              r10 = "docx";
              r9 = "data:image/svg+xml;base64,";
              r8 = 11;
              if (r34 === r7) { block = 3816; continue; }
            case 131:
              handler = 3768;
              r2 = r4;
              r1[23] = r4;
              r34 = r1[22];
              switch (r34) {
                case 0: block = 3259; break;
                case 1: block = 1414; break;
                case 2: block = 1344; break;
                case 3: block = 1166; break;
                case 4: block = 916; break;
                case 5: block = 787; break;
                case 6: block = 666; break;
                case 7: block = 545; break;
                case 8: block = 480; break;
                case 9: block = 245; break;
                case 10: block = 160; break;
                default: block = 3467;
              }
              continue;
            case 160:
              handler = 3768;
              r35 = r1[15];
              r34 = r1[14];
              r36 = r1[21];
              r6 = r36;
              r1[20] = r32;
              r35[19] = r36;
              r35 = r35[19];
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[0];
              r34 = Reflect.apply(r36, r31, [r34]);
              r34 = r34.DeliverableCancelledError;
              r35 = r35 instanceof r34;
              r34 = r1[15];
              if (r35) { block = 239; continue; }
              r35 = r34[15];
              r35 = r35.text;
              r34[17] = r35;
              block = 3493; continue;
            case 239:
              handler = 3768;
              r34 = r34[19];
              throw r34;
            case 245:
              handler = 3768;
              if (r3 === r5) { block = 471; continue; }
              if (r3 === r4) { block = 452; continue; }
              r35 = r1[10];
              r34 = r1[15];
              r35 = Reflect.apply(r35, r31, [r0]);
              r34[15] = r35;
              r37 = new RegExp("\\.(md|markdown)$", "iu");
              r36 = r37.test;
              r35 = r34[0];
              r35 = r35.name;
              r35 = Reflect.apply(r36, r37, [r35]);
              r34[16] = r35;
              r35 = r34[15];
              r35 = r35.text;
              r34[17] = r35;
              r34 = r34[16];
              if (!r34) { block = 3493; continue; }
              r34 = r1[15];
              r35 = r34[8];
              if (!r35) { block = 3493; continue; }
              r35 = r1[14];
              r1[20] = r4;
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[11];
              r35 = Reflect.apply(r36, r31, [r35]);
              r39 = r35.mirrorMarkdownImages;
              r38 = {path: null};
              r35 = r34[7];
              r38.path = r35;
              r35 = r34[15];
              r44 = r35.text;
              r43 = r34[3];
              r42 = r34[2];
              r41 = r34[5];
              r46 = void 0;
              r45 = r38;
              r35 = Reflect.apply(r39, r46, [r45, r44, r43, r42, r41]);
              r1[22] = r8;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r34 = {value: null, done: false};
              r34.value = r35;
              return r34;
            case 452:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 471:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 480:
              handler = 3768;
              if (r3 === r5) { block = 536; continue; }
              if (r3 === r4) { block = 517; continue; }
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {type: "opened"};
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 517:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 536:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 545:
              handler = 3768;
              if (r3 === r5) { block = 657; continue; }
              if (r3 === r4) { block = 638; continue; }
              r36 = r1[11];
              r35 = r1[12];
              r34 = r1[15];
              H.own(r36, "base64", r0);
              r37 = r34[9];
              H.own(r36, "bookmark", r37);
              r35 = Reflect.apply(r35, r31, [r36]);
              r34[14] = r35;
              r34 = r34[14];
              if (r34) { block = 609; continue; }
              r35 = {type: "unsupported"};
              block = 619; continue;
            case 609:
              handler = 3768;
              r35 = {type: "opened"};
            case 619:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 638:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 657:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 666:
              handler = 3768;
              if (r3 === r5) { block = 778; continue; }
              if (r3 === r4) { block = 759; continue; }
              r36 = r1[13];
              r35 = r1[19];
              r34 = r1[15];
              H.own(r36, "base64", r0);
              r37 = r34[9];
              H.own(r36, "bookmark", r37);
              r35 = Reflect.apply(r35, r31, [r36]);
              r34[13] = r35;
              r34 = r34[13];
              if (r34) { block = 730; continue; }
              r35 = {type: "unsupported"};
              block = 740; continue;
            case 730:
              handler = 3768;
              r35 = {type: "opened"};
            case 740:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 759:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 778:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 787:
              handler = 3768;
              if (r3 === r5) { block = 907; continue; }
              if (r3 === r4) { block = 888; continue; }
              r35 = r1[18];
              r34 = r1[17];
              r36 = r1[15];
              r37 = H.globalValue("HermesInternal");
              r37 = r37.concat;
              r37 = Reflect.apply(r37, r9, [r0]);
              H.own(r35, "uri", r37);
              r37 = r36[0];
              r37 = r37.name;
              H.own(r35, "title", r37);
              r36 = r36[9];
              H.own(r35, "bookmark", r36);
              r34 = Reflect.apply(r34, r31, [r35]);
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {type: "opened"};
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 888:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 907:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 916:
              handler = 3768;
              if (r3 === r5) { block = 1157; continue; }
              if (r3 === r4) { block = 1134; continue; }
              r34 = r1[15];
              r34[10] = r0;
              r35 = r34[5];
              r36 = r35 == r28;
              r34 = void 0;
              if (r36) { block = 957; continue; }
              r34 = r35.aborted;
            case 957:
              handler = 3768;
              if (r34) { block = 1090; continue; }
              r36 = r1[15];
              r34 = r1[14];
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[12];
              r34 = Reflect.apply(r35, r31, [r34]);
              r35 = r34.openFileViewer;
              r34 = {type: "web", title: null, uri: null, readRoot: null, bookmark: null};
              r37 = r36[0];
              r37 = r37.name;
              r34.title = r37;
              r37 = r36[10];
              r37 = r37.uri;
              r34.uri = r37;
              r37 = r36[10];
              r37 = r37.root;
              r34.readRoot = r37;
              r36 = r36[9];
              r34.bookmark = r36;
              r34 = Reflect.apply(r35, r31, [r34]);
              r1[20] = r32;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {type: "opened"};
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 1090:
              handler = 3768;
              r34 = r1[14];
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[0];
              r34 = Reflect.apply(r35, r31, [r34]);
              r34 = r34.DeliverableCancelledError;
              r35 = void 0;
              r46 = r35;
              r34 = Reflect.construct(r34, []);
              r34 = H.isObject(r34) ? r34 : r35;
              throw r34;
            case 1134:
              handler = 3768;
              r1[20] = r32;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 1157:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1166:
              handler = 3768;
              if (r3 === r5) { block = 1335; continue; }
              if (r3 === r4) { block = 1316; continue; }
              r35 = r1[16];
              r36 = r1[15];
              r34 = r1[14];
              r35 = Reflect.apply(r35, r31, [r0]);
              r36[11] = r35;
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[12];
              r34 = Reflect.apply(r35, r31, [r34]);
              r35 = r34.openFileViewer;
              r34 = {type: "text", title: null, text: null, markdown: false, truncated: null, bookmark: null};
              r37 = r36[0];
              r37 = r37.name;
              r34.title = r37;
              r37 = r36[11];
              r37 = r37.text;
              r34.text = r37;
              r37 = r36[11];
              r37 = r37.truncated;
              r34.truncated = r37;
              r36 = r36[9];
              r34.bookmark = r36;
              r34 = Reflect.apply(r35, r31, [r34]);
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {type: "opened"};
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 1316:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 1335:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 1344:
              handler = 3768;
              r35 = r1[15];
              r34 = r1[14];
              r36 = r1[21];
              r6 = r36;
              r1[20] = r32;
              r35[18] = r36;
              r35 = r35[18];
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[0];
              r34 = Reflect.apply(r36, r31, [r34]);
              r34 = r34.DeliverableCancelledError;
              r34 = r35 instanceof r34;
              if (!r34) { block = 2812; continue; }
              r34 = r1[15];
              r34 = r34[18];
              throw r34;
            case 1414:
              handler = 3768;
              if (r3 === r5) { block = 3250; continue; }
              if (r3 === r4) { block = 3231; continue; }
              r34 = r1[15];
              r35 = r34[5];
              r36 = r35 == r28;
              r34 = void 0;
              if (r36) { block = 1451; continue; }
              r34 = r35.aborted;
            case 1451:
              handler = 3768;
              if (r34) { block = 3187; continue; }
              r34 = r1[15];
              r35 = r1[14];
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[10];
              r35 = Reflect.apply(r36, r31, [r35]);
              r35 = r35.deliverableBytesTooLarge;
              r34 = r34[1];
              r34 = r34.byteLength;
              r35 = Reflect.apply(r35, r31, [r34]);
              r34 = r1[15];
              if (r35) { block = 3155; continue; }
              r35 = r34[0];
              r35 = r35.kind;
              if (r35 === r10) { block = 1560; continue; }
              r35 = r1[15];
              r35 = r35[0];
              r35 = r35.kind;
              if (r35 === r11) { block = 1560; continue; }
              r35 = r1[15];
              r35 = r35[0];
              r35 = r35.kind;
              if (!(r35 === r12)) { block = 1622; continue; }
            case 1560:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[14];
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[10];
              r36 = Reflect.apply(r37, r31, [r36]);
              r37 = r36.officePreviewTooLarge;
              r36 = r35[1];
              r36 = r36.byteLength;
              r35 = r35[0];
              r35 = r35.kind;
              r35 = Reflect.apply(r37, r31, [r36, r35]);
              if (r35) { block = 3119; continue; }
            case 1622:
              handler = 3768;
              r35 = r1[15];
              r35 = r35[1];
              r35 = r35.byteLength;
              if (r35 === r32) { block = 3083; continue; }
              r35 = r1[15];
              r36 = r35[0];
              r36 = r36.path;
              r35[7] = r36;
              r37 = H.globalValue("Boolean");
              r36 = r35[7];
              if (!r36) { block = 1681; continue; }
              r35 = r1[15];
              r36 = r35[3];
            case 1681:
              handler = 3768;
              r35 = r1[15];
              r36 = Reflect.apply(r37, r31, [r36]);
              r35[8] = r36;
              r35 = r35[6];
              r36 = void 0;
              if (!r35) { block = 1962; continue; }
              r37 = r1[15];
              r35 = {source: null, asset: null};
              r38 = r37[6];
              r35.source = r38;
              r38 = {name: null, uri: null, mediaType: null};
              r39 = r37[0];
              r39 = r39.name;
              r38.name = r39;
              r39 = r37[1];
              r39 = r39.uri;
              r38.uri = r39;
              r39 = r37[1];
              r39 = r39.mediaType;
              r38.mediaType = r39;
              r35.asset = r38;
              r37 = r37[1];
              r37 = r37.refreshFull;
              if (r37 === r31) { block = 1816; continue; }
              r37 = r1[15];
              r38 = {full: null};
              r37 = make36856(r37);
              r37 = Reflect.apply(r37, r31, []);
              r38.full = r37;
              block = 1818; continue;
            case 1816:
              handler = 3768;
              r38 = {};
            case 1818:
              handler = 3768;
              r37 = r1[15];
              r45 = r35;
              r44 = r38;
              r38 = H.spread(r45, r44);
              r38 = {documentPath: null, fetchAsset: null, text: null};
              r39 = r37[7];
              r38.documentPath = r39;
              r39 = r37[3];
              r38.fetchAsset = r39;
              r39 = r37[2];
              r38.text = r39;
              H.own(r35, "context", r38);
              r37 = r37[0];
              r37 = r37.presentation;
              r1[7] = r37;
              if (!(r37 == r28)) { block = 1894; continue; }
              r1[7] = r13;
            case 1894:
              handler = 3768;
              r37 = r1[15];
              r39 = r1[7];
              r37 = r37[7];
              r1[8] = r37;
              if (!(r37 == r28)) { block = 1931; continue; }
              r37 = r1[15];
              r37 = r37[0];
              r37 = r37.name;
              r1[8] = r37;
            case 1931:
              handler = 3768;
              r38 = r1[8];
              r37 = H.globalValue("HermesInternal");
              r37 = r37.concat;
              r37 = Reflect.apply(r37, r14, [r39, r15, r38]);
              H.own(r35, "captureKey", r37);
              r36 = r35;
            case 1962:
              handler = 3768;
              r35 = r1[15];
              r35[9] = r36;
              r35 = r35[0];
              r35 = r35.kind;
              switch (r35) {
                case "web": block = 2801; break;
                case "image": block = 2755; break;
                case "svg": block = 2649; break;
                case "pdf": block = 2369; break;
                case "docx": block = 2254; break;
                case "xlsx": block = 2254; break;
                case "pptx": block = 2254; break;
                case "video": block = 2091; break;
                case "audio": block = 2091; break;
                case "text": block = 1997; break;
                default: block = 3054;
              }
              continue;
            case 1997:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[14];
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[13];
              r37 = Reflect.apply(r38, r31, [r37]);
              r37 = r37.utf8Text;
              r1[10] = r37;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[3];
              r36 = Reflect.apply(r37, r31, [r36]);
              r36 = r36.bytesOf;
              r35 = r35[1];
              r36 = Reflect.apply(r36, r31, [r35]);
              r1[22] = r16;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2091:
              handler = 3768;
              r35 = r1[15];
              r35 = r35[1];
              r35 = r35.streamed;
              if (r35 === r29) { block = 2225; continue; }
              r37 = r1[15];
              r35 = r1[14];
              r36 = r35[0];
              r35 = r35[1];
              r35 = r35[15];
              r35 = Reflect.apply(r36, r31, [r35]);
              r36 = r35.openMediaPlayer;
              r35 = {uri: null, video: null, title: null};
              r38 = r37[1];
              r38 = r38.uri;
              r35.uri = r38;
              r38 = r37[0];
              r38 = r38.kind;
              r38 = r38 === r18;
              r35.video = r38;
              r37 = r37[0];
              r37 = r37.name;
              r35.title = r37;
              r36 = Reflect.apply(r36, r31, [r35]);
              r1[22] = r17;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2225:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r36 = {type: "opened"};
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 2254:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[14];
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[14];
              r37 = Reflect.apply(r38, r31, [r37]);
              r37 = r37.openOfficeFile;
              r1[12] = r37;
              r38 = {};
              r1[11] = r38;
              r37 = r35[0];
              r37 = r37.name;
              H.own(r38, "fileName", r37);
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[3];
              r36 = Reflect.apply(r37, r31, [r36]);
              r36 = r36.base64Of;
              r35 = r35[1];
              r36 = Reflect.apply(r36, r31, [r35]);
              r1[22] = r19;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2369:
              handler = 3768;
              r35 = r1[15];
              r35 = r35[1];
              r35 = r35.pdfStream;
              if (!(r35 === r31)) { block = 2502; continue; }
              r35 = r1[15];
              r36 = r1[14];
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[14];
              r37 = Reflect.apply(r38, r31, [r37]);
              r37 = r37.openOfficeFile;
              r1[19] = r37;
              r38 = {};
              r1[13] = r38;
              r37 = r35[0];
              r37 = r37.name;
              H.own(r38, "fileName", r37);
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[3];
              r36 = Reflect.apply(r37, r31, [r36]);
              r36 = r36.base64Of;
              r35 = r35[1];
              r36 = Reflect.apply(r36, r31, [r35]);
              r1[22] = r20;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2502:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[14];
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[14];
              r36 = Reflect.apply(r37, r31, [r36]);
              r37 = r36.openOfficeFile;
              r36 = {fileName: null, kind: "pdf", stream: null, byteLength: null, bookmark: null};
              r38 = r35[0];
              r38 = r38.name;
              r36.fileName = r38;
              r38 = r35[1];
              r38 = r38.pdfStream;
              r36.stream = r38;
              r38 = r35[1];
              r38 = r38.byteLength;
              r36.byteLength = r38;
              r38 = r35[9];
              r36.bookmark = r38;
              r36 = Reflect.apply(r37, r31, [r36]);
              r35[12] = r36;
              r35 = r35[12];
              if (r35) { block = 2620; continue; }
              r36 = {type: "unsupported"};
              block = 2630; continue;
            case 2620:
              handler = 3768;
              r36 = {type: "opened"};
            case 2630:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 2649:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[14];
              r38 = r36[0];
              r37 = r36[1];
              r37 = r37[12];
              r37 = Reflect.apply(r38, r31, [r37]);
              r37 = r37.openFileViewer;
              r1[17] = r37;
              r37 = {};
              r1[18] = r37;
              H.own(r37, "type", r22);
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[3];
              r36 = Reflect.apply(r37, r31, [r36]);
              r36 = r36.base64Of;
              r35 = r35[1];
              r36 = Reflect.apply(r36, r31, [r35]);
              r1[22] = r21;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 2755:
              handler = 3768;
              r35 = r1[15];
              r36 = {type: "image", uri: null};
              r35 = r35[1];
              r35 = r35.uri;
              r36.uri = r35;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 2801:
              handler = 3768;
              r35 = r1[15];
              r36 = r35[8];
              if (r36) { block = 2906; continue; }
            case 2812:
              handler = 3768;
              r36 = r1[15];
              r37 = r1[14];
              r39 = r37[0];
              r38 = r37[1];
              r38 = r38[13];
              r38 = Reflect.apply(r39, r31, [r38]);
              r38 = r38.utf8Text;
              r1[16] = r38;
              r38 = r37[0];
              r37 = r37[1];
              r37 = r37[3];
              r37 = Reflect.apply(r38, r31, [r37]);
              r37 = r37.bytesOf;
              r36 = r36[1];
              r37 = Reflect.apply(r37, r31, [r36]);
              r1[22] = r7;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r36 = {value: null, done: false};
              r36.value = r37;
              return r36;
            case 2906:
              handler = 3768;
              r36 = r1[14];
              r1[20] = r5;
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[11];
              r36 = Reflect.apply(r37, r31, [r36]);
              r40 = r36.mirrorDocument;
              r39 = {path: null, name: null, presentation: null};
              r36 = r35[7];
              r39.path = r36;
              r36 = r35[0];
              r36 = r36.name;
              r39.name = r36;
              r35 = r35[0];
              r35 = r35.presentation;
              r1[9] = r35;
              if (!(r35 == r28)) { block = 2990; continue; }
              r1[9] = r30;
            case 2990:
              handler = 3768;
              r35 = r1[15];
              r36 = r1[9];
              r39.presentation = r36;
              r44 = r35[1];
              r43 = r35[3];
              r42 = r35[2];
              r41 = r35[5];
              r46 = void 0;
              r45 = r39;
              r36 = Reflect.apply(r40, r46, [r45, r44, r43, r42, r41]);
              r1[22] = r23;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r35 = {value: null, done: false};
              r35.value = r36;
              return r35;
            case 3054:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r36 = {type: "unsupported"};
              r35 = {value: null, done: true};
              r35.value = r36;
              return r35;
            case 3083:
              handler = 3768;
              r35 = r1[15];
              r37 = H.globalValue("Error");
              r35 = r35[2];
              r45 = Reflect.apply(r35, r31, [r24]);
              r36 = void 0;
              r46 = r36;
              r35 = Reflect.construct(r37, [r45]);
              r35 = H.isObject(r35) ? r35 : r36;
              throw r35;
            case 3119:
              handler = 3768;
              r35 = r1[15];
              r37 = H.globalValue("Error");
              r35 = r35[2];
              r45 = Reflect.apply(r35, r31, [r25]);
              r36 = void 0;
              r46 = r36;
              r35 = Reflect.construct(r37, [r45]);
              r35 = H.isObject(r35) ? r35 : r36;
              throw r35;
            case 3155:
              handler = 3768;
              r36 = H.globalValue("Error");
              r34 = r34[2];
              r45 = Reflect.apply(r34, r31, [r25]);
              r35 = void 0;
              r46 = r35;
              r34 = Reflect.construct(r36, [r45]);
              r34 = H.isObject(r34) ? r34 : r35;
              throw r34;
            case 3187:
              handler = 3768;
              r34 = r1[14];
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[0];
              r34 = Reflect.apply(r35, r31, [r34]);
              r34 = r34.DeliverableCancelledError;
              r35 = void 0;
              r46 = r35;
              r34 = Reflect.construct(r34, []);
              r34 = H.isObject(r34) ? r34 : r35;
              throw r34;
            case 3231:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 3250:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3259:
              handler = 3768;
              if (r3 === r5) { block = 3458; continue; }
              if (r3 === r4) { block = 3439; continue; }
              r1[14] = r27;
              r34 = H.scope(r27);
              r1[15] = r34;
              r34[2] = r31;
              r34[3] = r31;
              r34[4] = r31;
              r34[5] = r31;
              r34[6] = r31;
              r35 = r1[0];
              r34[0] = r35;
              r35 = r1[1];
              r34[1] = r35;
              r35 = r1[2];
              if (!(r35 === r31)) { block = 3336; continue; }
              r35 = r27[3];
            case 3336:
              handler = 3768;
              r34[2] = r35;
              r35 = r1[3];
              r34[3] = r35;
              r35 = r1[4];
              r34[4] = r35;
              r35 = r1[5];
              r34[5] = r35;
              r35 = r1[6];
              r34[6] = r35;
              r34[7] = r31;
              r34[8] = r31;
              r34[9] = r31;
              r34[10] = r31;
              r34[11] = r31;
              r34[12] = r31;
              r34[13] = r31;
              r34[14] = r31;
              r34[15] = r31;
              r34[16] = r31;
              r34[17] = r31;
              r1[22] = r5;
              r2 = r5;
              r1[23] = r5;
              handler = -1;
              r34 = {value: void 0, done: false};
              return r34;
            case 3439:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 3458:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3467:
              handler = 3768;
              if (r3 === r5) { block = 3759; continue; }
              if (r3 === r4) { block = 3736; continue; }
              r34 = r1[15];
              r34[17] = r0;
              r1[20] = r32;
            case 3493:
              handler = 3768;
              r36 = r1[15];
              r34 = r1[14];
              r35 = r34[0];
              r34 = r34[1];
              r34 = r34[12];
              r34 = Reflect.apply(r35, r31, [r34]);
              r35 = r34.openFileViewer;
              r34 = {type: "text", title: null, text: null, markdown: null, truncated: null, bookmark: null};
              r37 = r36[0];
              r37 = r37.name;
              r34.title = r37;
              r37 = r36[17];
              r34.text = r37;
              r37 = r36[16];
              r34.markdown = r37;
              r36 = r36[15];
              r36 = r36.truncated;
              if (r36) { block = 3609; continue; }
              r37 = r1[15];
              r37 = r37[1];
              r38 = r37.preview;
              r39 = r38 == r28;
              r37 = void 0;
              if (r39) { block = 3605; continue; }
              r37 = r38.truncated;
            case 3605:
              handler = 3768;
              r36 = r37 === r29;
            case 3609:
              handler = 3768;
              r39 = r1[15];
              r34.truncated = r36;
              r36 = r39[9];
              r34.bookmark = r36;
              r36 = r39[4];
              if (r36 === r31) { block = 3653; continue; }
              r36 = r39[7];
              if (!(typeof r36 === "string")) { block = 3653; continue; }
              r36 = r39[7];
              if (!(r36 === r30)) { block = 3657; continue; }
            case 3653:
              handler = 3768;
              r36 = {};
              block = 3692; continue;
            case 3657:
              handler = 3768;
              r37 = {compare: null};
              r38 = {api: null, path: null};
              r40 = r39[4];
              r38.api = r40;
              r39 = r39[7];
              r38.path = r39;
              r37.compare = r38;
              r36 = r37;
            case 3692:
              handler = 3768;
              r45 = r34;
              r44 = r36;
              r36 = H.spread(r45, r44);
              r34 = Reflect.apply(r35, r31, [r34]);
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r35 = {type: "opened"};
              r34 = {value: null, done: true};
              r34.value = r35;
              return r34;
            case 3736:
              handler = 3768;
              r1[20] = r32;
              r2 = r7;
              r1[23] = r7;
              handler = -1;
              r34 = {value: null, done: true};
              r34.value = r0;
              return r34;
            case 3759:
              handler = 3768;
              r2 = r7;
              r1[23] = r7;
              throw r0;
            case 3768:
              handler = -1;
              r34 = caught;
              r6 = r34;
              r1[21] = r34;
              r34 = r1[20];
              if (r32 === r34) { block = 3807; continue; }
              if (r5 === r34) { block = 3798; continue; }
              r1[22] = r33;
              block = 131; continue;
            case 3798:
              handler = -1;
              r1[22] = r4;
              block = 131; continue;
            case 3807:
              handler = -1;
              r2 = r7;
              r1[23] = r7;
              throw r6;
            case 3816:
              handler = -1;
              if (r3 === r5) { block = 3848; continue; }
              if (r3 === r4) { block = 3836; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 3836:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 3848:
              handler = -1;
              throw r0;
            case 3850:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[23] = r0;
              r45 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r45);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32460 · ?anon_0_
  function make32460(env) {
    return H.capture(function fn32460(arg1, arg2) {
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
              r0 = r1[12];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1129; continue; }
              r0 = arg2;
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = env.p;
              r13 = globalThis;
              r12 = "svc.file.tooLargeSave";
              r11 = "svc.file.empty";
              r10 = 5;
              r9 = 4;
              r8 = 6;
              if (r17 === r7) { block = 1095; continue; }
            case 68:
              handler = 1047;
              r2 = r4;
              r1[12] = r4;
              r17 = r1[11];
              if (r16 === r17) { block = 907; continue; }
              if (r5 === r17) { block = 432; continue; }
              if (r4 === r17) { block = 334; continue; }
              if (r7 === r17) { block = 325; continue; }
              if (r9 === r17) { block = 244; continue; }
              if (r10 === r17) { block = 181; continue; }
              if (r3 === r5) { block = 172; continue; }
              if (r3 === r4) { block = 149; continue; }
              r1[9] = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 149:
              handler = 1047;
              r1[9] = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 172:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 181:
              handler = 1047;
              if (r3 === r5) { block = 235; continue; }
              if (r3 === r4) { block = 212; continue; }
              r1[9] = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 212:
              handler = 1047;
              r1[9] = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 235:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 244:
              handler = 1047;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 293; continue; }
              r18 = r1[5];
              r17 = r1[6];
              r18 = Reflect.apply(r17, r15, [r18, r0]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 293:
              handler = 1047;
              r1[9] = r16;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 316:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 325:
              handler = 1047;
              r1[9] = r5;
              block = 628; continue;
            case 334:
              handler = 1047;
              r17 = r1[7];
              r18 = r1[8];
              r19 = r1[10];
              r6 = r19;
              r1[9] = r16;
              r17[6] = r19;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[18];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.reportTransferFailure;
              r19 = r17[6];
              r18 = {operation: "download", name: null, stage: "save", sourcePath: null};
              r21 = r17[0];
              r21 = r21.name;
              r18.name = r21;
              r21 = r17[1];
              r21 = r21.path;
              r18.sourcePath = r21;
              r18 = Reflect.apply(r20, r15, [r19, r18]);
              r17 = r17[6];
              throw r17;
            case 432:
              handler = 1047;
              if (r3 === r5) { block = 898; continue; }
              if (r3 === r4) { block = 879; continue; }
              r17 = r1[7];
              r18 = r1[8];
              r1[9] = r5;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[10];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.deliverableBytesTooLarge;
              r17 = r17[1];
              r17 = r17.byteLength;
              r18 = Reflect.apply(r18, r15, [r17]);
              r17 = r1[7];
              if (r18) { block = 847; continue; }
              r18 = r17[1];
              r18 = r18.byteLength;
              if (r18 === r16) { block = 811; continue; }
              r18 = r1[7];
              r19 = r1[8];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[16];
              r19 = Reflect.apply(r20, r15, [r19]);
              r22 = r19.deliverableFileName;
              r19 = r18[0];
              r21 = r19.name;
              r20 = r18[3];
              r19 = r18[4];
              r19 = Reflect.apply(r22, r15, [r21, r20, r19]);
              r18[5] = r19;
              r18 = r18[1];
              r18 = r18.path;
              if (!r18) { block = 628; continue; }
              r18 = r1[8];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[17];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.canSaveLocalFilesFromPath;
              r18 = Reflect.apply(r18, r15, []);
              if (r18) { block = 730; continue; }
            case 628:
              handler = 1047;
              r18 = r1[7];
              r19 = r1[8];
              r21 = r19[0];
              r20 = r19[1];
              r20 = r20[17];
              r20 = Reflect.apply(r21, r15, [r20]);
              r20 = r20.saveLocalFile;
              r1[6] = r20;
              r20 = r18[5];
              r1[5] = r20;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[3];
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r19.base64Of;
              r18 = r18[1];
              r19 = Reflect.apply(r19, r15, [r18]);
              r1[11] = r9;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 730:
              handler = 1047;
              r18 = r1[7];
              r19 = r1[8];
              r1[9] = r4;
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[17];
              r19 = Reflect.apply(r20, r15, [r19]);
              r20 = r19.saveLocalFileFromPath;
              r19 = r18[5];
              r18 = r18[1];
              r18 = r18.path;
              r19 = Reflect.apply(r20, r15, [r19, r18]);
              r1[11] = r10;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r18 = {value: null, done: false};
              r18.value = r19;
              return r18;
            case 811:
              handler = 1047;
              r18 = r1[7];
              r20 = H.globalValue("Error");
              r18 = r18[2];
              r25 = Reflect.apply(r18, r15, [r11]);
              r19 = void 0;
              r26 = r19;
              r18 = Reflect.construct(r20, [r25]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 847:
              handler = 1047;
              r19 = H.globalValue("Error");
              r17 = r17[2];
              r25 = Reflect.apply(r17, r15, [r12]);
              r18 = void 0;
              r26 = r18;
              r17 = Reflect.construct(r19, [r25]);
              r17 = H.isObject(r17) ? r17 : r18;
              throw r17;
            case 879:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 898:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 907:
              handler = 1047;
              if (r3 === r5) { block = 1038; continue; }
              if (r3 === r4) { block = 1019; continue; }
              r1[8] = r14;
              r17 = H.scope(null);
              r1[7] = r17;
              r17[2] = r15;
              r17[3] = r15;
              r17[4] = r15;
              r18 = r1[0];
              r17[0] = r18;
              r18 = r1[1];
              r17[1] = r18;
              r18 = r1[2];
              if (!(r18 === r15)) { block = 972; continue; }
              r18 = r14[3];
            case 972:
              handler = 1047;
              r17[2] = r18;
              r18 = r1[3];
              r17[3] = r18;
              r18 = r1[4];
              r17[4] = r18;
              r17[5] = r15;
              r1[11] = r5;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r17 = {value: void 0, done: false};
              return r17;
            case 1019:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1038:
              handler = 1047;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1047:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[10] = r17;
              r17 = r1[9];
              if (r16 === r17) { block = 1086; continue; }
              if (r5 === r17) { block = 1077; continue; }
              r1[11] = r7;
              block = 68; continue;
            case 1077:
              handler = -1;
              r1[11] = r4;
              block = 68; continue;
            case 1086:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1095:
              handler = -1;
              if (r3 === r5) { block = 1127; continue; }
              if (r3 === r4) { block = 1115; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1115:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1127:
              handler = -1;
              throw r0;
            case 1129:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F32461 · ?anon_0_
  function make32461(env) {
    return H.capture(function fn32461(arg1, arg2, arg3) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1519; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1482; continue; }
              handler = 1471;
              r2 = r4;
              r1[10] = r4;
              r8 = r1[9];
              r5 = 0;
              if (r5 === r8) { block = 1289; continue; }
              r5 = 1;
              if (r5 === r8) { block = 359; continue; }
              if (r4 === r8) { block = 310; continue; }
              if (r6 === r8) { block = 261; continue; }
              r7 = 4;
              if (r7 === r8) { block = 225; continue; }
              if (r3 === r5) { block = 216; continue; }
              if (r3 === r4) { block = 197; continue; }
              r7 = r1[7];
              r7[12] = r0;
              r7 = r7[12];
              r8 = r7.type;
              r7 = "unsupported";
              if (r8 === r7) { block = 153; continue; }
              r7 = r1[7];
              r8 = r7[12];
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 153:
              handler = 1471;
              r7 = r1[7];
              r8 = globalThis;
              r9 = H.globalValue("Error");
              r10 = r7[3];
              r8 = "svc.file.cannotOpen";
              r7 = void 0;
              r28 = Reflect.apply(r10, r7, [r8]);
              r8 = void 0;
              r29 = r8;
              r7 = Reflect.construct(r9, [r28]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 197:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 216:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 225:
              handler = 1471;
              if (r3 === r5) { block = 252; continue; }
              if (!(r3 === r4)) { block = 269; continue; }
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 252:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 261:
              handler = 1471;
              if (r3 === r5) { block = 301; continue; }
              if (r3 === r4) { block = 282; continue; }
            case 269:
              handler = 1471;
              r9 = r1[7];
              r9[10] = r0;
              block = 652; continue;
            case 282:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 301:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 310:
              handler = 1471;
              if (r3 === r5) { block = 350; continue; }
              if (r3 === r4) { block = 331; continue; }
              r7 = r1[7];
              r7[10] = r0;
              block = 632; continue;
            case 331:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 350:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 359:
              handler = 1471;
              if (r3 === r5) { block = 1280; continue; }
              if (r3 === r4) { block = 1261; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r11 = r8[7];
              r10 = r7[2];
              r12 = void 0;
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[5] = r10;
              r11 = r8[0];
              r10 = r8[1];
              r10 = r10[19];
              r10 = Reflect.apply(r11, r12, [r10]);
              r11 = r10.deliverableKindOf;
              r10 = r7[5];
              r10 = Reflect.apply(r11, r12, [r10]);
              r7[6] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[19];
              r8 = Reflect.apply(r10, r12, [r8]);
              r8 = r8.deliverableOpenable;
              r7 = r7[6];
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = r1[7];
              if (r8) { block = 513; continue; }
              r8 = globalThis;
              r11 = H.globalValue("Error");
              r10 = r7[3];
              r8 = "svc.file.cannotOpen";
              r28 = Reflect.apply(r10, r12, [r8]);
              r10 = void 0;
              r29 = r10;
              r8 = Reflect.construct(r11, [r28]);
              r8 = H.isObject(r8) ? r8 : r10;
              throw r8;
            case 513:
              handler = 1471;
              r8 = r1[8];
              r10 = r8[9];
              r10 = Reflect.apply(r10, r12, []);
              r7[7] = r10;
              r10 = {presentation: null, path: null, name: null, kind: null};
              r11 = r7[7];
              r10.presentation = r11;
              r11 = r7[2];
              r10.path = r11;
              r11 = r7[5];
              r10.name = r11;
              r11 = r7[6];
              r10.kind = r11;
              r7[8] = r10;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[10];
              r8 = Reflect.apply(r10, r12, [r8]);
              r10 = r8.deliverableOpenPlanOf;
              r8 = r7[6];
              r8 = Reflect.apply(r10, r12, [r8]);
              r7[9] = r8;
              r8 = null;
              r7[10] = r8;
              r8 = r7[6];
              r7 = "pdf";
              if (r8 === r7) { block = 1137; continue; }
            case 632:
              handler = 1471;
              r7 = r1[7];
              r10 = r7[10];
              r8 = null;
              r9 = r7;
              if (r10 === r8) { block = 813; continue; }
            case 652:
              handler = 1471;
              r10 = r9[4];
              r9 = r10.onFetched;
              r11 = null;
              if (r9 == r11) { block = 672; continue; }
              r9 = Reflect.apply(r9, r10, []);
            case 672:
              handler = 1471;
              r9 = r1[7];
              r10 = r1[8];
              r17 = void 0;
              r11 = make36859(r9);
              r11 = Reflect.apply(r11, r17, []);
              r9[11] = r11;
              r16 = r10[4];
              r15 = {name: null, kind: null, path: null, presentation: null};
              r10 = r9[5];
              r15.name = r10;
              r10 = r9[6];
              r15.kind = r10;
              r10 = r9[2];
              r15.path = r10;
              r10 = r9[7];
              r15.presentation = r10;
              r27 = r9[10];
              r26 = r9[3];
              r25 = r9[11];
              r10 = r9[4];
              r23 = r10.signal;
              r9 = r9[4];
              r22 = r9.bookmarkSource;
              r29 = void 0;
              r28 = r15;
              r24 = void 0;
              r10 = Reflect.apply(r16, r29, [r28, r27, r26, r25, r24, r23, r22]);
              r9 = 5;
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 813:
              handler = 1471;
              r7 = r7[9];
              r7 = r7.rangeBytes;
              r16 = void 0;
              if (!(r7 === r16)) { block = 992; continue; }
              r7 = r1[7];
              r9 = r1[8];
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[1];
              r9 = Reflect.apply(r10, r16, [r9]);
              r18 = r9.fetchDeliverableFile;
              r17 = r7[0];
              r15 = r7[1];
              r14 = r7[8];
              r7 = r7[4];
              r7 = r7.onProgress;
              r1[5] = r7;
              if (!(r7 == r8)) { block = 902; continue; }
              r7 = make36858(r16);
              r1[5] = r7;
            case 902:
              handler = 1471;
              r7 = r1[7];
              r25 = r1[5];
              r24 = r7[3];
              r9 = r7[4];
              r23 = r9.onStart;
              r9 = r7[4];
              r21 = r9.signal;
              r19 = r7[6];
              r7 = "image";
              r20 = r19 === r7;
              r29 = void 0;
              r28 = r17;
              r27 = r15;
              r26 = r14;
              r22 = void 0;
              r9 = Reflect.apply(r18, r29, [r28, r27, r26, r25, r24, r23, r22, r21, r20]);
              r7 = 4;
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r9;
              return r7;
            case 992:
              handler = 1471;
              r7 = r1[7];
              r9 = r1[8];
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[1];
              r9 = Reflect.apply(r10, r16, [r9]);
              r15 = r9.fetchDeliverablePreview;
              r14 = r7[0];
              r13 = r7[1];
              r11 = r7[8];
              r7 = r7[4];
              r7 = r7.onProgress;
              r1[6] = r7;
              if (!(r7 == r8)) { block = 1062; continue; }
              r7 = make36857(r16);
              r1[6] = r7;
            case 1062:
              handler = 1471;
              r7 = r1[7];
              r25 = r1[6];
              r24 = r7[3];
              r8 = r7[4];
              r23 = r8.onStart;
              r7 = r7[4];
              r21 = r7.signal;
              r29 = void 0;
              r28 = r14;
              r27 = r13;
              r26 = r11;
              r22 = void 0;
              r8 = Reflect.apply(r15, r29, [r28, r27, r26, r25, r24, r23, r22, r21]);
              r1[9] = r6;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 1137:
              handler = 1471;
              r13 = r1[7];
              r7 = r1[8];
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[4];
              r7 = Reflect.apply(r8, r12, [r7]);
              r11 = r7.openPdfRangePreview;
              r28 = r13[0];
              r27 = r13[1];
              r26 = r13[8];
              r7 = {text: null, onProgress: null, signal: null};
              r14 = r13[3];
              r7.text = r14;
              r14 = r13[4];
              r14 = r14.onProgress;
              r7.onProgress = r14;
              r13 = r13[4];
              r13 = r13.signal;
              r7.signal = r13;
              r29 = void 0;
              r25 = r7;
              r7 = Reflect.apply(r11, r29, [r28, r27, r26, r25]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1261:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1280:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1289:
              handler = 1471;
              r5 = 1;
              if (r3 === r5) { block = 1462; continue; }
              if (r3 === r4) { block = 1443; continue; }
              r10 = env.p;
              r1[8] = r10;
              r8 = H.scope(r10);
              r1[7] = r8;
              r7 = void 0;
              r8[3] = r7;
              r8[4] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              if (!(r9 === r7)) { block = 1370; continue; }
              r9 = r10[3];
            case 1370:
              handler = 1471;
              r8[3] = r9;
              r9 = r1[4];
              if (!(r9 === r7)) { block = 1384; continue; }
              r9 = {};
            case 1384:
              handler = 1471;
              r8[4] = r9;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r8[8] = r7;
              r8[9] = r7;
              r8[10] = r7;
              r8[11] = r7;
              r8[12] = r7;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1443:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1462:
              handler = 1471;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 1471:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 1482:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1517; continue; }
              if (r3 === r4) { block = 1505; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1505:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1517:
              handler = -1;
              throw r0;
            case 1519:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  // F36856
  function make36856(env) {
    return H.capture(function fn36856() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38365(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38366(scope);
    }, env);
  }

  // F36857
  function make36857(env) {
    return H.capture(function fn36857() {
      return void 0;
    }, env);
  }

  // F36858
  function make36858(env) {
    return H.capture(function fn36858() {
      return void 0;
    }, env);
  }

  // F36859
  function make36859(env) {
    return H.capture(function fn36859() {
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38367(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38368(scope);
    }, env);
  }

  // F38365
  function make38365(env) {
    return H.capture(function fn38365() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38938(scope));
    }, env);
  }

  // F38366 · full
  function make38366(env) {
    return H.capture(function full() {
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

  // F38367
  function make38367(env) {
    return H.capture(function fn38367(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make38939(scope));
    }, env);
  }

  // F38368 · fetchAsset
  function make38368(env) {
    return H.capture(function fetchAsset(arg1, arg2, arg3) {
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

  // F38938 · ?anon_0_
  function make38938(env) {
    return H.capture(function fn38938() {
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
              if (r0 === r4) { block = 337; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 300; continue; }
              handler = 289;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 182; continue; }
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 154; continue; }
              r5 = r1[0];
              r8 = r1[1];
              r5[0] = r0;
              r7 = {name: null, uri: null, mediaType: null};
              r8 = r8.p;
              r8 = r8[0];
              r8 = r8.name;
              r7.name = r8;
              r8 = r5[0];
              r8 = r8.uri;
              r7.uri = r8;
              r5 = r5[0];
              r5 = r5.mediaType;
              r7.mediaType = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 154:
              handler = 289;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 173:
              handler = 289;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 182:
              handler = 289;
              r5 = 1;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r7 = env.p;
              r1[1] = r7;
              r9 = H.scope(null);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r7 = r7.p;
              r8 = r7[1];
              r7 = r8.refreshFull;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 261:
              handler = 289;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 280:
              handler = 289;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 289:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 300:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 335; continue; }
              if (r3 === r4) { block = 323; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 323:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 335:
              handler = -1;
              throw r0;
            case 337:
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

  // F38939 · ?anon_0_
  function make38939(env) {
    return H.capture(function fn38939(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 331; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 294; continue; }
              handler = 283;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 131; continue; }
              r5 = 1;
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 103; continue; }
              r5 = r1[3];
              r5[0] = r0;
              r5 = r5[0];
              r7 = r5.bytes;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 103:
              handler = 283;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 122:
              handler = 283;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 131:
              handler = 283;
              r5 = 1;
              if (r3 === r5) { block = 274; continue; }
              if (r3 === r4) { block = 255; continue; }
              r7 = env.p;
              r8 = H.scope(null);
              r1[3] = r8;
              r19 = r1[0];
              r17 = r1[1];
              r15 = r1[2];
              r11 = void 0;
              r8[0] = r11;
              r8 = r7.p.p;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[1];
              r8 = Reflect.apply(r9, r11, [r8]);
              r10 = r8.downloadDeliverableFile;
              r7 = r7.p;
              r21 = r7[0];
              r20 = r7[1];
              r18 = make39204(r11);
              r22 = void 0;
              r16 = void 0;
              r7 = Reflect.apply(r10, r22, [r21, r20, r19, r18, r17, r16, r15]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 255:
              handler = 283;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 274:
              handler = 283;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 283:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 294:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 317; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 317:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 329:
              handler = -1;
              throw r0;
            case 331:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39204
  function make39204(env) {
    return H.capture(function fn39204() {
      return void 0;
    }, env);
  }

  return make1840(void 0);
};
