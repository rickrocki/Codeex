// Metro 1845 · ProgressiveFile
module.exports = function(H) {
  // F1846
  function make1846(env) {
    return H.capture(function module1845(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = H.scope(env);
      r6 = metroRequire;
      r3[0] = r6;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r0 = void 0;
      r4 = make12850(r0);
      r3[4] = r4;
      r4 = make12851(r0);
      r3[5] = r4;
      r4 = make12853(r3);
      r3[6] = r4;
      r4 = make12854(r3);
      r3[7] = r4;
      r4 = globalThis;
      r8 = H.globalValue("Object");
      r7 = r8.defineProperty;
      r5 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r7, r8, [r2, r5, r4]);
      r2.ProgressiveFile = r0;
      r4 = make12852(r3);
      r2.probeProgressiveHead = r4;
      r4 = r1[0];
      r7 = Reflect.apply(r6, r0, [r4]);
      r5 = r7.default;
      r4 = r1[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r4 = Reflect.apply(r5, r7, [r4]);
      r3[2] = r4;
      r4 = r1[0];
      r5 = Reflect.apply(r6, r0, [r4]);
      r4 = r5.default;
      r1 = r1[2];
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = Reflect.apply(r4, r5, [r1]);
      r3[3] = r1;
      r3[8] = r0;
      r1 = make12855(r0); r4 = r1.prototype;
      r6 = r4;
      r5 = "open";
      r4 = make12856(r3);
      H.own(r1, r5, r4, false);
      r5 = "close";
      r4 = make12857(r0);
      H.own(r6, r5, r4, false);
      r5 = "reopen";
      r4 = make12858(r0);
      H.own(r6, r5, r4, false);
      r5 = "complete";
      r4 = make12859(r3);
      H.accessors(r6, r5, r4, r0, false);
      r5 = "ensure";
      r4 = make12860(r3);
      H.own(r6, r5, r4, false);
      r5 = "write";
      r4 = make12861(r3);
      H.own(r6, r5, r4, false);
      r5 = "readBase64";
      r4 = make12862(r3);
      H.own(r6, r5, r4, false);
      r5 = "fetchWindow";
      r4 = make12863(r3);
      H.own(r6, r5, r4, false);
      r5 = "reload";
      r4 = make12864(r3);
      H.own(r6, r5, r4, false);
      r5 = "throwIfStopped";
      r4 = make12865(r3);
      H.own(r6, r5, r4, false);
      r3[8] = r1;
      r2.ProgressiveFile = r1;
      return r0;
    }, env);
  }

  // F12850 · stamp
  function make12850(env) {
    return H.capture(function stamp() {
      const global_Date = H.globalValue("Date");
      const get_now = global_Date.now;
      const value = Reflect.apply(get_now, global_Date, []);
      const get_toString = value.toString;
      const value2 = Reflect.apply(get_toString, value, [36]);
      const global_Math = H.globalValue("Math");
      const get_random = global_Math.random;
      const value3 = Reflect.apply(get_random, global_Math, []);
      const get_toString2 = value3.toString;
      const value4 = Reflect.apply(get_toString2, value3, [36]);
      const get_slice = value4.slice;
      const value5 = Reflect.apply(get_slice, value4, [2, 8]);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value2, "-", value5]);
    }, env);
  }

  // F12851 · dirOf
  function make12851(env) {
    return H.capture(function dirOf(arg1) {
      const get_slice = arg1.slice;
      const global_Math = H.globalValue("Math");
      const get_max = global_Math.max;
      const get_lastIndexOf = arg1.lastIndexOf;
      const value = Reflect.apply(get_lastIndexOf, arg1, ["/"]);
      const value2 = Reflect.apply(get_max, global_Math, [0, value]);
      return Reflect.apply(get_slice, arg1, [0, value2]);
    }, env);
  }

  // F12852 · probeProgressiveHead
  function make12852(env) {
    return H.capture(function probeProgressiveHead(arg1) {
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

  // F12853 · _probeProgressiveHead
  function make12853(env) {
    return H.capture(function _probeProgressiveHead() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24040(r4);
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

  // F12854 · assertNotStopped
  function make12854(env) {
    return H.capture(function assertNotStopped(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = arg1;
      if (!(r2)) {
        r3 = arg2;
        r0 = null;
        r1 = r3 == r0;
        r0 = void 0;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.aborted;
        }
        if (!(r2)) {
          return r0;
        }
      }
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.DeliverableCancelledError;
      r3 = void 0;
      r5 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F12855 · ProgressiveFile
  function make12855(env) {
    return H.capture(function ProgressiveFile(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = new.target;
      r1 = r1.prototype;
      r1 = Object.setPrototypeOf({ready: null, abort: null, closed: false}, r1);
      r2 = [];
      r1.ready = r2;
      r2 = globalThis;
      r2 = H.globalValue("AbortController");
      r3 = void 0;
      r5 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      r1.abort = r2;
      r2 = arg1;
      r3 = r2.api;
      r1.api = r3;
      r3 = r2.sessionId;
      r1.sessionId = r3;
      r3 = r2.target;
      r1.target = r3;
      r3 = r2.key;
      r1.key = r3;
      r3 = r2.filePath;
      r1.filePath = r3;
      r3 = r2.totalBytes;
      r1.totalBytes = r3;
      r3 = r2.text;
      r1.text = r3;
      r3 = r2.onProgress;
      r0 = null;
      if (!(!(r3 == r0))) {
        r0 = void 0;
        r3 = make24041(r0);
      }
      r1.onProgress = r3;
      r3 = r2.route;
      r1.route = r3;
      r3 = r2.onLanded;
      r1.onLanded = r3;
      r2 = r2.guard;
      r1.guard = r2;
      return r1;
    }, env);
  }

  // F12856 · open
  function make12856(env) {
    return H.capture(function open(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24042(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12857 · close
  function make12857(env) {
    return H.capture(function close() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = this;
              r1 = true;
              r0.closed = r1;
              handler = 29;
              r1 = r0.abort;
              r0 = r1.abort;
              r0 = Reflect.apply(r0, r1, []);
              block = 31; continue;
            case 29:
              handler = -1;
              r0 = caught;
            case 31:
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

  // F12858 · reopen
  function make12858(env) {
    return H.capture(function reopen() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = this;
              r0 = false;
              r1.closed = r0;
              handler = 29;
              r2 = r1.abort;
              r0 = r2.abort;
              r0 = Reflect.apply(r0, r2, []);
              block = 31; continue;
            case 29:
              handler = -1;
              r0 = caught;
            case 31:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("AbortController");
              r2 = void 0;
              r3 = r2;
              r0 = Reflect.construct(r0, []);
              r0 = H.isObject(r0) ? r0 : r2;
              r1.abort = r0;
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

  // F12859 · get complete
  function make12859(env) {
    return H.capture(function fn12859() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_contiguousReady = value4.contiguousReady;
      const get_ready = this.ready;
      const value5 = get_contiguousReady(get_ready);
      const get_totalBytes = this.totalBytes;
      return value5 >= get_totalBytes;
    }, env);
  }

  // F12860 · ensure
  function make12860(env) {
    return H.capture(function ensure(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24043(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12861 · write
  function make12861(env) {
    return H.capture(function write(arg1, arg2, arg3) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24044(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12862 · readBase64
  function make12862(env) {
    return H.capture(function readBase64(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24045(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12863 · fetchWindow
  function make12863(env) {
    return H.capture(function fetchWindow(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24046(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12864 · reload
  function make12864(env) {
    return H.capture(function reload(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = this;
      const value = env[2];
      const get_default = value.default;
      const value2 = make24047(scope);
      const value3 = get_default(value2);
      return value3();
    }, env);
  }

  // F12865 · throwIfStopped
  function make12865(env) {
    return H.capture(function throwIfStopped(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = this;
      r2 = r2.closed;
      if (!(r2)) {
        r3 = arg1;
        r0 = null;
        r1 = r3 == r0;
        r0 = void 0;
        r2 = void 0;
        if (!(r1)) {
          r2 = r3.aborted;
        }
        if (!(r2)) {
          return r0;
        }
      }
      r2 = env;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[5];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.DeliverableCancelledError;
      r3 = void 0;
      r5 = r3;
      r2 = Reflect.construct(r2, []);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F24040
  function make24040(env) {
    return H.capture(function fn24040(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32482(scope));
    }, env);
  }

  // F24041
  function make24041(env) {
    return H.capture(function fn24041() {
      "use strict";
      return void 0;
    }, env);
  }

  // F24042
  function make24042(env) {
    return H.capture(function fn24042() {
      "use strict";
      const scope = H.scope(env);
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make32483(scope));
    }, env);
  }

  // F24043
  function make24043(env) {
    return H.capture(function fn24043() {
      "use strict";
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make32484(scope));
    }, env);
  }

  // F24044
  function make24044(env) {
    return H.capture(function fn24044() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32485(scope));
    }, env);
  }

  // F24045
  function make24045(env) {
    return H.capture(function fn24045() {
      "use strict";
      const scope = H.scope(env);
      scope[8] = 0;
      scope[9] = 0;
      scope[6] = 0;
      return H.generator(make32486(scope));
    }, env);
  }

  // F24046
  function make24046(env) {
    return H.capture(function fn24046() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make32487(scope));
    }, env);
  }

  // F24047
  function make24047(env) {
    return H.capture(function fn24047() {
      "use strict";
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make32488(scope));
    }, env);
  }

  // F32482 · ?anon_0_
  function make32482(env) {
    return H.capture(function fn32482(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1200; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r5 = 1;
              r15 = 4;
              r14 = globalThis;
              r13 = ".tmp";
              r12 = "/probe-";
              r11 = "";
              r10 = null;
              r9 = "AbortError";
              r8 = "svc.file.empty";
              if (r19 === r7) { block = 1166; continue; }
            case 80:
              handler = 1131;
              r2 = r4;
              r1[7] = r4;
              r19 = r1[6];
              if (r18 === r19) { block = 972; continue; }
              if (r5 === r19) { block = 639; continue; }
              if (r4 === r19) { block = 557; continue; }
              if (r7 === r19) { block = 300; continue; }
              if (r3 === r5) { block = 291; continue; }
              if (r3 === r4) { block = 268; continue; }
              r19 = r1[2];
              r19[3] = r0;
              r19 = r19[3];
              r19 = r19.totalBytes;
              if (r19 > r18) { block = 196; continue; }
              r19 = r1[2];
              r21 = H.globalValue("Error");
              r20 = r19[0];
              r19 = r20.text;
              r32 = Reflect.apply(r19, r20, [r8]);
              r20 = void 0;
              r33 = r20;
              r19 = Reflect.construct(r21, [r32]);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 196:
              handler = 1131;
              r19 = r1[2];
              r20 = {totalBytes: null, mediaType: null, first: null};
              r21 = r19[3];
              r21 = r21.totalBytes;
              r20.totalBytes = r21;
              r21 = r19[3];
              r21 = r21.mediaType;
              r20.mediaType = r21;
              r19 = r19[3];
              r20.first = r19;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 268:
              handler = 1131;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 291:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 300:
              handler = 1131;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 529; continue; }
              r19 = r1[2];
              r19 = r19[0];
              r20 = r19.signal;
              r21 = r20 == r10;
              r19 = void 0;
              if (r21) { block = 342; continue; }
              r19 = r20.aborted;
            case 342:
              handler = 1131;
              if (r19) { block = 485; continue; }
              r19 = r1[2];
              r20 = r19[4];
              r21 = r20 == r10;
              r19 = void 0;
              if (r21) { block = 370; continue; }
              r19 = r20.name;
            case 370:
              handler = 1131;
              if (r19 === r9) { block = 441; continue; }
              r20 = r1[2];
              r19 = r1[3];
              r20 = r20[4];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.DeliverableRangeUnsupportedError;
              r19 = r20 instanceof r19;
              if (r19) { block = 426; continue; }
              r19 = r1[2];
              r19 = r19[4];
              throw r19;
            case 426:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              return r19;
            case 441:
              handler = 1131;
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.DeliverableCancelledError;
              r20 = void 0;
              r33 = r20;
              r19 = Reflect.construct(r19, []);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 485:
              handler = 1131;
              r19 = r1[3];
              r20 = r19[0];
              r19 = r19[1];
              r19 = r19[5];
              r19 = Reflect.apply(r20, r16, [r19]);
              r19 = r19.DeliverableCancelledError;
              r20 = void 0;
              r33 = r20;
              r19 = Reflect.construct(r19, []);
              r19 = H.isObject(r19) ? r19 : r20;
              throw r19;
            case 529:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 548:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 557:
              handler = 1131;
              r19 = r1[2];
              r20 = r1[3];
              r21 = r1[4];
              r6 = r21;
              r1[5] = r18;
              r19[4] = r21;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.unlinkQuietly;
              r19 = r19[2];
              r20 = Reflect.apply(r20, r16, [r19]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 639:
              handler = 1131;
              if (r3 === r5) { block = 963; continue; }
              if (r3 === r4) { block = 944; continue; }
              r20 = r1[2];
              r19 = r1[3];
              r32 = r20[1];
              r19 = r19[4];
              r30 = Reflect.apply(r19, r16, []);
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r33 = r11;
              r31 = r12;
              r29 = r13;
              r19 = Reflect.apply(r19, r33, [r32, r31, r30, r29]);
              r20[2] = r19;
              r19 = r1[2];
              r20 = r1[3];
              r1[5] = r5;
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r21, r16, [r20]);
              r24 = r20.fetchDeliverableRange;
              r20 = r19[0];
              r23 = r20.api;
              r20 = r19[0];
              r22 = r20.sessionId;
              r20 = r19[0];
              r21 = r20.target;
              r20 = r19[2];
              r19 = r19[0];
              r19 = r19.onProgress;
              r1[1] = r19;
              if (!(r19 == r10)) { block = 794; continue; }
              r19 = make36873(r16);
              r1[1] = r19;
            case 794:
              handler = 1131;
              r19 = {onProgress: null, text: null, signal: null};
              r25 = r1[2];
              r26 = r1[1];
              r19.onProgress = r26;
              r26 = r25[0];
              r26 = r26.text;
              r19.text = r26;
              r26 = r25[0];
              r26 = r26.signal;
              r19.signal = r26;
              r25 = r25[0];
              r25 = r25.route;
              if (r25 === r16) { block = 882; continue; }
              r26 = r1[2];
              r25 = {route: null};
              r26 = r26[0];
              r26 = r26.route;
              r25.route = r26;
              block = 884; continue;
            case 882:
              handler = 1131;
              r25 = {};
            case 884:
              handler = 1131;
              r32 = r19;
              r31 = r25;
              r25 = H.spread(r32, r31);
              r33 = void 0;
              r32 = r23;
              r31 = r22;
              r30 = r21;
              r29 = 0;
              r28 = r20;
              r27 = r19;
              r20 = Reflect.apply(r24, r33, [r32, r31, r30, r29, r28, r27]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 944:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 963:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 972:
              handler = 1131;
              if (r3 === r5) { block = 1122; continue; }
              if (r3 === r4) { block = 1103; continue; }
              r1[3] = r17;
              r19 = H.scope(null);
              r1[2] = r19;
              r20 = r1[0];
              r19[0] = r20;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r21 = r17[0];
              r20 = r17[1];
              r20 = r20[3];
              r20 = Reflect.apply(r21, r16, [r20]);
              r20 = r20.cacheDir;
              r20 = Reflect.apply(r20, r16, []);
              r19[1] = r20;
              r21 = r17[0];
              r19 = r17[1];
              r19 = r19[3];
              r19 = Reflect.apply(r21, r16, [r19]);
              r19 = r19.ensureDir;
              r20 = Reflect.apply(r19, r16, [r20]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1103:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1122:
              handler = 1131;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1131:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[4] = r19;
              r19 = r1[5];
              if (r18 === r19) { block = 1157; continue; }
              r1[6] = r4;
              block = 80; continue;
            case 1157:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1166:
              handler = -1;
              if (r3 === r5) { block = 1198; continue; }
              if (r3 === r4) { block = 1186; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1186:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1198:
              handler = -1;
              throw r0;
            case 1200:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32483 · ?anon_0_
  function make32483(env) {
    return H.capture(function fn32483() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 451; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 414; continue; }
              handler = 403;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 242; continue; }
              r5 = 1;
              if (r5 === r7) { block = 139; continue; }
              if (r3 === r5) { block = 130; continue; }
              if (r3 === r4) { block = 111; continue; }
              r8 = r1[0];
              r7 = r1[1];
              r8.ready = r0;
              r8 = r7[0];
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 111:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 130:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 139:
              handler = 403;
              if (r3 === r5) { block = 233; continue; }
              if (r3 === r4) { block = 214; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r9 = r8[0];
              r1[0] = r9;
              r9 = r8[0];
              r8 = r9.reload;
              r7 = r7[0];
              r7 = r7.signal;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 214:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 233:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 242:
              handler = 403;
              r5 = 1;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 375; continue; }
              r7 = env.p;
              r1[2] = r7;
              r8 = H.scope(null);
              r1[1] = r8;
              r9 = void 0;
              r8[0] = r9;
              r10 = r7.p;
              r11 = r10[8];
              r13 = r7[0];
              r12 = void 0;
              r14 = void 0;
              r7 = Reflect.construct(r11, [r13]);
              r8[0] = r7;
              r11 = r10[0];
              r8 = r10[1];
              r8 = r8[3];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.ensureDir;
              r10 = r10[5];
              r7 = r7.filePath;
              r7 = Reflect.apply(r10, r9, [r7]);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 375:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 394:
              handler = 403;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 403:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 414:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 437; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 437:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 449:
              handler = -1;
              throw r0;
            case 451:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  // F32484 · ?anon_0_
  function make32484(env) {
    return H.capture(function fn32484() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34;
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
              if (r0 === r4) { block = 791; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r19 = r2;
              r7 = 3;
              r18 = 0;
              r5 = 1;
              r17 = "iterator.next() did not return an object";
              r16 = void 0;
              r15 = Symbol;
              r14 = "iterator is not an object";
              r13 = env.p;
              r12 = globalThis;
              r11 = "iterator.return() did not return an object";
              r10 = "return";
              r9 = "iterator.throw() did not return an object";
              r8 = "throw";
              if (r19 === r7) { block = 757; continue; }
            case 86:
              handler = 722;
              r2 = r4;
              r1[8] = r4;
              r19 = r1[7];
              if (r18 === r19) { block = 373; continue; }
              if (r5 === r19) { block = 223; continue; }
              r26 = r1[3];
              r21 = r1[6];
              r6 = r21;
              r1[5] = r18;
              r25 = r8;
              r20 = H.method(r26, r25);
              if (r20 === r16) { block = 183; continue; }
              r19 = r1[3];
              r19 = Reflect.apply(r20, r19, [r21]);
              r26 = r19;
              r25 = r9;
              r20 = H.verify(r26, r25);
              r20 = r19.done;
              if (r20) { block = 174; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 174:
              handler = 722;
              r1[1] = r19;
              block = 603; continue;
            case 183:
              handler = 722;
              r26 = r1[3];
              r25 = r10;
              r20 = H.method(r26, r25);
              if (r20 === r16) { block = 213; continue; }
              r19 = r1[3];
              r26 = Reflect.apply(r20, r19, []);
              r25 = r11;
              r19 = H.verify(r26, r25);
            case 213:
              handler = 722;
              r26 = "yield* delegate must have a .throw() method";
              r19 = H.invalid(r26);
            case 223:
              handler = 722;
              r1[5] = r5;
              if (r3 === r5) { block = 364; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 254; continue; }
              r1[5] = r18;
              r21 = r0;
              block = 555; continue;
            case 254:
              handler = 722;
              r1[0] = r0;
              r1[5] = r18;
              r26 = r1[3];
              r25 = r10;
              r22 = H.method(r26, r25);
              if (r22 === r16) { block = 345; continue; }
              r20 = r1[3];
              r19 = r1[0];
              r19 = Reflect.apply(r22, r20, [r19]);
              r26 = r19;
              r25 = r11;
              r20 = H.verify(r26, r25);
              r20 = r19.done;
              if (r20) { block = 321; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 321:
              handler = 722;
              r20 = r19.value;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 345:
              handler = 722;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 364:
              handler = 722;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 373:
              handler = 722;
              if (r3 === r5) { block = 713; continue; }
              if (r3 === r4) { block = 694; continue; }
              r19 = H.scope(r13);
              r1[4] = r19;
              r19[0] = r16;
              r19[1] = r16;
              r19[2] = r16;
              r19[3] = r16;
              r24 = H.globalValue("Math");
              r23 = r24.min;
              r20 = r13[3];
              r22 = r20.totalBytes;
              r20 = r13[1];
              r20 = Reflect.apply(r23, r24, [r22, r20]);
              r19[0] = r20;
              r22 = r13[0];
              if (r20 > r22) { block = 476; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 476:
              handler = 722;
              r19[1] = r22;
              r22 = make36874(r19);
              r19[2] = r22;
              r19 = r19[1];
              if (!(r19 < r20)) { block = 646; continue; }
            case 500:
              handler = 722;
              r19 = r1[4];
              r19 = r19[2];
              r20 = Reflect.apply(r19, r16, []);
              r19 = r15.iterator;
              r19 = r20[r19];
              r19 = Reflect.apply(r19, r20, []);
              r1[3] = r19;
              r26 = r19;
              r25 = r14;
              r20 = H.verify(r26, r25);
              r19 = r19.next;
              r1[2] = r19;
              r1[0] = r16;
              r21 = void 0;
            case 555:
              handler = 722;
              r20 = r1[2];
              r19 = r1[3];
              r19 = Reflect.apply(r20, r19, [r21]);
              r26 = r19;
              r25 = r17;
              r20 = H.verify(r26, r25);
              r1[1] = r19;
              r20 = r19.done;
              if (r20) { block = 603; continue; }
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              return r19;
            case 603:
              handler = 722;
              r19 = r1[4];
              r20 = r1[1];
              r20 = r20.value;
              r19[3] = r20;
              r20 = r19[3];
              r19 = r1[4];
              if (r20) { block = 665; continue; }
              r21 = r19[1];
              r20 = r19[0];
              if (r21 < r20) { block = 500; continue; }
            case 646:
              handler = 722;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 665:
              handler = 722;
              r19 = r19[3];
              r20 = r19.v;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 694:
              handler = 722;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 713:
              handler = 722;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 722:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[6] = r19;
              r19 = r1[5];
              if (r18 === r19) { block = 748; continue; }
              r1[7] = r4;
              block = 86; continue;
            case 748:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 757:
              handler = -1;
              if (r3 === r5) { block = 789; continue; }
              if (r3 === r4) { block = 777; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 777:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 789:
              handler = -1;
              throw r0;
            case 791:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r26 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r26);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32485 · ?anon_0_
  function make32485(env) {
    return H.capture(function fn32485() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 336; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 299; continue; }
              handler = 288;
              r2 = r4;
              r1[1] = r4;
              r5 = r1[2];
              r12 = 0;
              if (r12 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 288;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 288;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 288;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r8 = env.p;
              r7 = r8[3];
              r9 = r7.throwIfStopped;
              r13 = r8[2];
              r9 = Reflect.apply(r9, r7, [r13]);
              r9 = r8.p;
              r10 = r9[0];
              r9 = r9[1];
              r9 = r9[7];
              r11 = void 0;
              r9 = Reflect.apply(r10, r11, [r9]);
              r10 = r9.withDeliverableFile;
              r9 = r7.filePath;
              r8 = make36875(r8);
              r8 = Reflect.apply(r8, r12, []);
              r1[0] = r13;
              r12 = null;
              if (!(r13 == r12)) { block = 222; continue; }
              r7 = r7.abort;
              r7 = r7.signal;
              r1[0] = r7;
            case 222:
              handler = 288;
              r7 = r1[0];
              r7 = Reflect.apply(r10, r11, [r9, r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 288;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 288;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 288:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 299:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32486 · ?anon_0_
  function make32486(env) {
    return H.capture(function fn32486() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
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
              if (r0 === r4) { block = 1475; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r20 = 0;
              r19 = env.p;
              r18 = void 0;
              r17 = globalThis;
              r16 = r19.p;
              r5 = 1;
              r15 = ".range-";
              r14 = "";
              r13 = 5;
              r12 = 4;
              r11 = 7;
              r10 = 6;
              r9 = 8;
              r8 = 9;
              if (r21 === r7) { block = 1441; continue; }
            case 83:
              handler = 1406;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 1265; continue; }
              if (r5 === r21) { block = 858; continue; }
              if (r4 === r21) { block = 803; continue; }
              if (r7 === r21) { block = 717; continue; }
              if (r12 === r21) { block = 675; continue; }
              if (r13 === r21) { block = 505; continue; }
              if (r10 === r21) { block = 331; continue; }
              if (r11 === r21) { block = 272; continue; }
              if (r9 === r21) { block = 213; continue; }
              if (r3 === r5) { block = 204; continue; }
              if (r3 === r4) { block = 185; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = r1[0];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 185:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 204:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 213:
              handler = 1406;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = r1[0];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 244:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 263:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 272:
              handler = 1406;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 303; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = r1[1];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 303:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 322:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 331:
              handler = 1406;
              if (r3 === r5) { block = 496; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 421; continue; }
              r1[6] = r20;
              r21 = r1[5];
              r22 = r1[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 421:
              handler = 1406;
              r1[6] = r20;
              r21 = r1[5];
              r22 = r1[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 496:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 505:
              handler = 1406;
              if (r3 === r5) { block = 666; continue; }
              r1[1] = r0;
              if (r3 === r4) { block = 591; continue; }
              r21 = r1[5];
              r22 = r1[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.readCacheBase64;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r10;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 591:
              handler = 1406;
              r1[6] = r20;
              r21 = r1[5];
              r22 = r1[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r11;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 666:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 675:
              handler = 1406;
              if (r3 === r5) { block = 708; continue; }
              if (r3 === r4) { block = 689; continue; }
              r21 = r1[2];
              throw r21;
            case 689:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 708:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 717:
              handler = 1406;
              r21 = r1[5];
              r22 = r1[4];
              r23 = r1[7];
              r6 = r23;
              r1[2] = r23;
              r1[6] = r20;
              r22 = r22.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[3];
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r12;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 803:
              handler = 1406;
              if (r3 === r5) { block = 849; continue; }
              if (r3 === r4) { block = 830; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 830:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 849:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 858:
              handler = 1406;
              if (r3 === r5) { block = 1256; continue; }
              if (r3 === r4) { block = 1237; continue; }
              r24 = r1[3];
              r21 = r1[5];
              r22 = r1[4];
              r23 = r0.size;
              r23 = Reflect.apply(r24, r18, [r23]);
              r21[0] = r23;
              r25 = H.globalValue("Math");
              r24 = r25.max;
              r28 = H.globalValue("Math");
              r27 = r28.min;
              r26 = r22[0];
              r23 = r21[0];
              r23 = Reflect.apply(r27, r28, [r26, r23]);
              r23 = Reflect.apply(r24, r25, [r20, r23]);
              r21[1] = r23;
              r25 = H.globalValue("Math");
              r24 = r25.max;
              r23 = r21[1];
              r28 = H.globalValue("Math");
              r27 = r28.min;
              r26 = r22[1];
              r22 = r21[0];
              r22 = Reflect.apply(r27, r28, [r26, r22]);
              r22 = Reflect.apply(r24, r25, [r23, r22]);
              r21[2] = r22;
              r21 = r21[1];
              if (!(r21 === r20)) { block = 1021; continue; }
              r21 = r1[5];
              r22 = r21[2];
              r21 = r21[0];
              if (r22 >= r21) { block = 1164; continue; }
            case 1021:
              handler = 1406;
              r22 = r1[5];
              r21 = r1[4];
              r23 = r21[2];
              r24 = r23.filePath;
              r21 = r21.p;
              r21 = r21[4];
              r23 = Reflect.apply(r21, r18, []);
              r21 = H.globalValue("HermesInternal");
              r21 = r21.concat;
              r21 = Reflect.apply(r21, r14, [r24, r15, r23]);
              r22[3] = r21;
              r21 = r1[5];
              r22 = r1[4];
              r1[6] = r5;
              r23 = r22.p;
              r23 = r23[3];
              r23 = r23.default;
              r26 = r23.fs;
              r25 = r26.slice;
              r22 = r22[2];
              r32 = r22.filePath;
              r31 = r21[3];
              r30 = r21[1];
              r29 = r21[2];
              r33 = r26;
              r22 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r1[8] = r13;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1164:
              handler = 1406;
              r21 = r1[4];
              r22 = r21.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r18, [r22]);
              r22 = r22.readCacheBase64;
              r21 = r21[2];
              r21 = r21.filePath;
              r22 = Reflect.apply(r22, r18, [r21]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1237:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1256:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1265:
              handler = 1406;
              if (r3 === r5) { block = 1397; continue; }
              if (r3 === r4) { block = 1378; continue; }
              r1[4] = r19;
              r21 = H.scope(null);
              r1[5] = r21;
              r21[0] = r18;
              r21[1] = r18;
              r21[2] = r18;
              r21[3] = r18;
              r21 = H.globalValue("Number");
              r1[3] = r21;
              r21 = r16[3];
              r21 = r21.default;
              r23 = r21.fs;
              r22 = r23.stat;
              r21 = r19[2];
              r21 = r21.filePath;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1378:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1397:
              handler = 1406;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 1406:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[7] = r21;
              r21 = r1[6];
              if (r20 === r21) { block = 1432; continue; }
              r1[8] = r7;
              block = 83; continue;
            case 1432:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1441:
              handler = -1;
              if (r3 === r5) { block = 1473; continue; }
              if (r3 === r4) { block = 1461; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1461:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1473:
              handler = -1;
              throw r0;
            case 1475:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32487 · ?anon_0_
  function make32487(env) {
    return H.capture(function fn32487() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 345; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 308; continue; }
              handler = 297;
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
              handler = 297;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 297;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 297;
              r5 = 1;
              if (r3 === r5) { block = 288; continue; }
              if (r3 === r4) { block = 269; continue; }
              r7 = env.p;
              r9 = r7[1];
              r1[0] = r9;
              r8 = null;
              if (!(r9 == r8)) { block = 167; continue; }
              r8 = r7[2];
              r8 = r8.abort;
              r8 = r8.signal;
              r1[0] = r8;
            case 167:
              handler = 297;
              r8 = H.scope(r7);
              r11 = r1[0];
              r8[0] = r11;
              r12 = r7.p;
              r13 = r12[0];
              r9 = r12[1];
              r9 = r9[8];
              r10 = void 0;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = r9.withDownloadRetry;
              r12 = r12[2];
              r12 = r12.default;
              r8 = make36876(r8);
              r8 = Reflect.apply(r12, r10, [r8]);
              r7 = make36877(r7);
              r7 = Reflect.apply(r9, r10, [r8, r11, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 269:
              handler = 297;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 288:
              handler = 297;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 297:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 308:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 343; continue; }
              if (r3 === r4) { block = 331; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 331:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 343:
              handler = -1;
              throw r0;
            case 345:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F32488 · ?anon_0_
  function make32488(env) {
    return H.capture(function fn32488() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 602; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 565; continue; }
              handler = 554;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 218; continue; }
              r5 = 1;
              if (r5 === r7) { block = 163; continue; }
              if (r3 === r5) { block = 154; continue; }
              if (r3 === r4) { block = 135; continue; }
              if (!r0) { block = 338; continue; }
              r8 = r1[0];
              r7 = {start: 0, end: null};
              r8 = r8[1];
              r8 = r8.totalBytes;
              r7.end = r8;
              r8 = [];
              r8[0] = r7;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 135:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 154:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 163:
              handler = 554;
              if (r3 === r5) { block = 209; continue; }
              if (r3 === r4) { block = 190; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 190:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 209:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 218:
              handler = 554;
              r5 = 1;
              if (r3 === r5) { block = 545; continue; }
              if (r3 === r4) { block = 526; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r11 = r8[0];
              r9 = r8[1];
              r10 = r9[3];
              r9 = void 0;
              r10 = Reflect.apply(r11, r9, [r10]);
              r11 = r10.cachedEntry;
              r10 = r7[1];
              r10 = r10.key;
              r10 = Reflect.apply(r11, r9, [r10]);
              r11 = null;
              r11 = r10 == r11;
              r12 = void 0;
              if (r11) { block = 301; continue; }
              r12 = r10.path;
            case 301:
              handler = 554;
              r11 = r7[1];
              r11 = r11.filePath;
              if (!(r12 === r11)) { block = 338; continue; }
              r11 = r10.byteLength;
              r10 = r7[1];
              r10 = r10.totalBytes;
              if (r11 === r10) { block = 461; continue; }
            case 338:
              handler = 554;
              r10 = r1[0];
              r11 = r10.p;
              r15 = r11[7];
              r12 = r10[1];
              r13 = r12.closed;
              r12 = r10[0];
              r14 = void 0;
              r12 = Reflect.apply(r15, r14, [r13, r12]);
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[7];
              r11 = Reflect.apply(r12, r14, [r11]);
              r13 = r11.prepareDeliverableResume;
              r11 = r10[1];
              r12 = r11.key;
              r11 = r10[1];
              r11 = r11.filePath;
              r10 = r10[1];
              r10 = r10.totalBytes;
              r11 = Reflect.apply(r13, r14, [r12, r11, r10]);
              r10 = 1;
              r1[1] = r10;
              r2 = r10;
              r1[2] = r10;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 461:
              handler = 554;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.existsLocally;
              r7 = r7[1];
              r7 = r7.filePath;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 526:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 545:
              handler = 554;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 554:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 565:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 600; continue; }
              if (r3 === r4) { block = 588; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 588:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 600:
              handler = -1;
              throw r0;
            case 602:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36873
  function make36873(env) {
    return H.capture(function fn36873() {
      return void 0;
    }, env);
  }

  // F36874 · _loop
  function make36874(env) {
    return H.capture(function _loop() {
      "use strict";
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make38372(scope));
    }, env);
  }

  // F36875
  function make36875(env) {
    return H.capture(function fn36875() {
      "use strict";
      const scope = H.scope(env);
      const get_p = env.p;
      const value = get_p[2];
      const get_default = value.default;
      const value2 = make38373(scope);
      const value3 = get_default(value2);
      scope[0] = value3;
      return make38374(scope);
    }, env);
  }

  // F36876
  function make36876(env) {
    return H.capture(function fn36876() {
      "use strict";
      const scope = H.scope(env);
      scope[7] = 0;
      scope[8] = 0;
      scope[5] = 0;
      return H.generator(make38375(scope));
    }, env);
  }

  // F36877
  function make36877(env) {
    return H.capture(function fn36877(arg1) {
      "use strict";
      const value = env[2];
      const get_onProgress = value.onProgress;
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[6];
      const value5 = value2(value4);
      const get_contiguousReady = value5.contiguousReady;
      const get_ready = value.ready;
      const value6 = get_contiguousReady(get_ready);
      const get_totalBytes = value.totalBytes;
      return Reflect.apply(get_onProgress, value, [value6, get_totalBytes, arg1]);
    }, env);
  }

  // F38372 · _loop
  function make38372(env) {
    return H.capture(function _loop() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 514; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 477; continue; }
              handler = 466;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 237; continue; }
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r7 = r7.p;
              r7 = r7[3];
              r9 = r7.ready;
              r8 = r9.find;
              r7 = make38943(r5);
              r7 = Reflect.apply(r8, r9, [r7]);
              r5[1] = r7;
              r7 = r5[1];
              r5 = void 0;
              if (r7 === r5) { block = 169; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r8 = globalThis;
              r9 = H.globalValue("Math");
              r8 = r9.min;
              r7 = r7[0];
              r5 = r5[1];
              r5 = r5.end;
              r7 = Reflect.apply(r8, r9, [r7, r5]);
              block = 182; continue;
            case 169:
              handler = 466;
              r5 = r1[0];
              r5 = r5[0];
              r7 = r5.end;
            case 182:
              handler = 466;
              r5 = r1[1];
              r5[1] = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 209:
              handler = 466;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 466;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 237:
              handler = 466;
              r5 = 1;
              if (r3 === r5) { block = 457; continue; }
              if (r3 === r4) { block = 438; continue; }
              r9 = env.p;
              r1[1] = r9;
              r8 = H.scope(null);
              r1[0] = r8;
              r14 = void 0;
              r8[0] = r14;
              r8[1] = r14;
              r7 = r9.p;
              r12 = r7[3];
              r11 = r12.throwIfStopped;
              r10 = r7[2];
              r11 = Reflect.apply(r11, r12, [r10]);
              r11 = r9.p.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[6];
              r11 = Reflect.apply(r12, r14, [r11]);
              r13 = r11.nextWindow;
              r11 = r7[3];
              r12 = r11.ready;
              r11 = r9[1];
              r9 = r9[0];
              r9 = Reflect.apply(r13, r14, [r12, r11, r9]);
              r8[0] = r9;
              r8 = null;
              if (r9 === r8) { block = 409; continue; }
              r8 = r7[3];
              r7 = r8.fetchWindow;
              r7 = Reflect.apply(r7, r8, [r9, r10]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 409:
              handler = 466;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 438:
              handler = 466;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 457:
              handler = 466;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 466:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 477:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 512; continue; }
              if (r3 === r4) { block = 500; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 500:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 512:
              handler = -1;
              throw r0;
            case 514:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F38373
  function make38373(env) {
    return H.capture(function fn38373(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make38944(scope));
    }, env);
  }

  // F38374
  function make38374(env) {
    return H.capture(function fn38374(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F38375 · ?anon_0_
  function make38375(env) {
    return H.capture(function fn38375() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43;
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
              if (r0 === r4) { block = 1235; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = void 0;
              r18 = env.p;
              r17 = r18.p;
              r16 = r18.p.p;
              r15 = globalThis;
              r14 = ".tmp";
              r13 = "/seg-";
              r12 = "";
              r11 = 5;
              r10 = 4;
              r9 = 6;
              r8 = 7;
              if (r21 === r7) { block = 1201; continue; }
            case 87:
              handler = 1166;
              r2 = r4;
              r1[8] = r4;
              r21 = r1[7];
              if (r20 === r21) { block = 787; continue; }
              if (r5 === r21) { block = 701; continue; }
              if (r4 === r21) { block = 659; continue; }
              if (r7 === r21) { block = 488; continue; }
              if (r10 === r21) { block = 314; continue; }
              if (r11 === r21) { block = 255; continue; }
              if (r9 === r21) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 168:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 187:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 196:
              handler = 1166;
              if (r3 === r5) { block = 246; continue; }
              if (r3 === r4) { block = 227; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = r1[0];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 227:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 246:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 255:
              handler = 1166;
              if (r3 === r5) { block = 305; continue; }
              if (r3 === r4) { block = 286; continue; }
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r22 = r1[1];
              r21 = {value: null, done: true};
              r21.value = r22;
              return r21;
            case 286:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 305:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 314:
              handler = 1166;
              if (r3 === r5) { block = 479; continue; }
              r1[0] = r0;
              if (r3 === r4) { block = 404; continue; }
              r1[5] = r20;
              r21 = r1[3];
              r22 = r1[4];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 404:
              handler = 1166;
              r1[5] = r20;
              r21 = r1[3];
              r22 = r1[4];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r9;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 479:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 488:
              handler = 1166;
              if (r3 === r5) { block = 650; continue; }
              r1[1] = r0;
              if (r3 === r4) { block = 575; continue; }
              r23 = r1[3];
              r21 = r1[4];
              r23[1] = r0;
              r22 = r21.p;
              r25 = r22[2];
              r24 = r25.write;
              r23 = r23[1];
              r22 = r22[0];
              r21 = r21[0];
              r22 = Reflect.apply(r24, r25, [r23, r22, r21]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 575:
              handler = 1166;
              r1[5] = r20;
              r21 = r1[3];
              r22 = r1[4];
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 650:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 659:
              handler = 1166;
              if (r3 === r5) { block = 692; continue; }
              if (r3 === r4) { block = 673; continue; }
              r21 = r1[2];
              throw r21;
            case 673:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 692:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 701:
              handler = 1166;
              r21 = r1[3];
              r22 = r1[4];
              r23 = r1[6];
              r6 = r23;
              r1[2] = r23;
              r1[5] = r20;
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.unlinkQuietly;
              r21 = r21[0];
              r22 = Reflect.apply(r22, r19, [r21]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 787:
              handler = 1166;
              if (r3 === r5) { block = 1157; continue; }
              if (r3 === r4) { block = 1138; continue; }
              r1[4] = r18;
              r21 = H.scope(null);
              r1[3] = r21;
              r21[0] = r19;
              r21[1] = r19;
              r24 = r17[2];
              r23 = r24.throwIfStopped;
              r22 = r18[0];
              r22 = Reflect.apply(r23, r24, [r22]);
              r23 = r16[0];
              r22 = r16[1];
              r22 = r22[3];
              r22 = Reflect.apply(r23, r19, [r22]);
              r22 = r22.cacheDir;
              r35 = Reflect.apply(r22, r19, []);
              r22 = r16[4];
              r33 = Reflect.apply(r22, r19, []);
              r22 = H.globalValue("HermesInternal");
              r22 = r22.concat;
              r36 = r12;
              r34 = r13;
              r32 = r14;
              r27 = Reflect.apply(r22, r36, [r35, r34, r33, r32]);
              r21[0] = r27;
              r1[5] = r5;
              r22 = r16[0];
              r21 = r16[1];
              r21 = r21[4];
              r21 = Reflect.apply(r22, r19, [r21]);
              r26 = r21.fetchDeliverableRange;
              r21 = r17[2];
              r25 = r21.api;
              r21 = r17[2];
              r24 = r21.sessionId;
              r21 = r17[2];
              r23 = r21.target;
              r21 = r17[0];
              r22 = r21.start;
              r21 = {onProgress: null, text: null, signal: null, length: null};
              r28 = r17[2];
              r28 = r28.onProgress;
              r21.onProgress = r28;
              r28 = r17[2];
              r28 = r28.text;
              r21.text = r28;
              r28 = r18[0];
              r21.signal = r28;
              r28 = r17[0];
              r29 = r28.end;
              r28 = r17[0];
              r28 = r28.start;
              r28 = r29 - r28;
              r21.length = r28;
              r28 = r17[2];
              r28 = r28.route;
              if (r28 === r19) { block = 1075; continue; }
              r28 = {route: null};
              r29 = r17[2];
              r29 = r29.route;
              r28.route = r29;
              block = 1077; continue;
            case 1075:
              handler = 1166;
              r28 = {};
            case 1077:
              handler = 1166;
              r35 = r21;
              r34 = r28;
              r28 = H.spread(r35, r34);
              r36 = void 0;
              r35 = r25;
              r34 = r24;
              r33 = r23;
              r32 = r22;
              r31 = r27;
              r30 = r21;
              r22 = Reflect.apply(r26, r36, [r35, r34, r33, r32, r31, r30]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1138:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 1157:
              handler = 1166;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1166:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[5];
              if (r20 === r21) { block = 1192; continue; }
              r1[7] = r5;
              block = 87; continue;
            case 1192:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1201:
              handler = -1;
              if (r3 === r5) { block = 1233; continue; }
              if (r3 === r4) { block = 1221; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1221:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1233:
              handler = -1;
              throw r0;
            case 1235:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F38943
  function make38943(env) {
    return H.capture(function fn38943(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r5 = r3.start;
      r2 = env;
      r2 = r2[0];
      r4 = r2.start;
      r0 = r5 <= r4;
      if (r0) {
        r3 = r3.end;
        r2 = r2.start;
        r0 = r3 > r2;
      }
      return r0;
    }, env);
  }

  // F38944 · ?anon_0_
  function make38944(env) {
    return H.capture(function fn38944(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 1440; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1403; continue; }
              handler = 1392;
              r2 = r4;
              r1[4] = r4;
              r8 = r1[3];
              r5 = 0;
              if (r5 === r8) { block = 1237; continue; }
              r5 = 1;
              if (r5 === r8) { block = 750; continue; }
              if (r4 === r8) { block = 695; continue; }
              if (r6 === r8) { block = 325; continue; }
              r7 = 4;
              if (r7 === r8) { block = 145; continue; }
              if (r3 === r5) { block = 136; continue; }
              if (r3 === r4) { block = 117; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 117:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 136:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 145:
              handler = 1392;
              if (r3 === r5) { block = 316; continue; }
              if (r3 === r4) { block = 297; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r9 = r8[0];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7.p;
              r11 = r7[3];
              r10 = r11.onLanded;
              r7 = null;
              r7 = r10 == r7;
              if (r7) { block = 267; continue; }
              r12 = r1[1];
              r7 = r1[2];
              r9 = {start: null, end: null};
              r13 = r7.p;
              r7 = r13[1];
              r7 = r7.start;
              r9.start = r7;
              r7 = r12[3];
              r9.end = r7;
              r7 = {written: true, wanted: null, assertOwner: null};
              r13 = r13[1];
              r7.wanted = r13;
              r12 = r12[0];
              r7.assertOwner = r12;
              r8 = Reflect.apply(r10, r11, [r9, r7]);
            case 267:
              handler = 1392;
              r7 = 5;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 297:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 316:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 325:
              handler = 1392;
              if (r3 === r5) { block = 686; continue; }
              if (r3 === r4) { block = 667; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r8[2] = r0;
              r8 = r8[0];
              r12 = void 0;
              r8 = Reflect.apply(r8, r12, []);
              r7 = r7.p;
              r8 = r7[3];
              r7 = r8.guard;
              r9 = null;
              if (r7 == r9) { block = 385; continue; }
              r7 = Reflect.apply(r7, r8, []);
            case 385:
              handler = 1392;
              r8 = r1[1];
              r7 = r1[2];
              r9 = globalThis;
              r13 = H.globalValue("Math");
              r11 = r13.min;
              r7 = r7.p;
              r9 = r7[3];
              r10 = r9.totalBytes;
              r9 = r7[1];
              r14 = r9.start;
              r9 = r8[2];
              r9 = r14 + r9;
              r9 = Reflect.apply(r11, r13, [r10, r9]);
              r8[3] = r9;
              r8 = r8[3];
              r7 = r7[1];
              r7 = r7.start;
              if (r8 > r7) { block = 483; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 483:
              handler = 1392;
              r14 = r1[1];
              r8 = r1[2];
              r7 = r8.p;
              r10 = r7[3];
              r8 = r8.p.p;
              r11 = r8[0];
              r9 = r8[1];
              r9 = r9[6];
              r9 = Reflect.apply(r11, r12, [r9]);
              r13 = r9.mergeReady;
              r11 = r14[1];
              r9 = {start: null, end: null};
              r15 = r7[1];
              r15 = r15.start;
              r9.start = r15;
              r14 = r14[3];
              r9.end = r14;
              r9 = Reflect.apply(r13, r12, [r11, r9]);
              r10.ready = r9;
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[7];
              r8 = Reflect.apply(r9, r12, [r8]);
              r11 = r8.saveDeliverableResume;
              r8 = r7[3];
              r19 = r8.key;
              r8 = r7[3];
              r18 = r8.filePath;
              r8 = r7[3];
              r17 = r8.totalBytes;
              r7 = r7[3];
              r16 = r7.ready;
              r20 = void 0;
              r8 = Reflect.apply(r11, r20, [r19, r18, r17, r16]);
              r7 = 4;
              r1[3] = r7;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 667:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 686:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 695:
              handler = 1392;
              if (r3 === r5) { block = 741; continue; }
              if (r3 === r4) { block = 722; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 722:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 741:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 750:
              handler = 1392;
              if (r3 === r5) { block = 1228; continue; }
              if (r3 === r4) { block = 1209; continue; }
              r8 = r1[1];
              r7 = r1[2];
              r8[1] = r0;
              r7 = r7.p;
              r9 = r7[3];
              r8 = r8[1];
              r9.ready = r8;
              r9 = r7[3];
              r7 = r9.guard;
              r8 = null;
              if (r7 == r8) { block = 814; continue; }
              r7 = Reflect.apply(r7, r9, []);
            case 814:
              handler = 1392;
              r10 = r1[1];
              r9 = r1[2];
              r11 = r10[0];
              r7 = void 0;
              r11 = Reflect.apply(r11, r7, []);
              r11 = r9.p.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[6];
              r11 = Reflect.apply(r12, r7, [r11]);
              r12 = r11.readyCovers;
              r11 = r10[1];
              r9 = r9.p;
              r10 = r9[1];
              r10 = r10.start;
              r9 = r9[1];
              r9 = r9.end;
              r10 = Reflect.apply(r12, r7, [r11, r10, r9]);
              r9 = r1[2];
              r9 = r9.p;
              if (r10) { block = 1087; continue; }
              r10 = r9[0];
              r11 = r10.totalBytes;
              r10 = r9[3];
              r10 = r10.totalBytes;
              if (!(r11 === r10)) { block = 1056; continue; }
              r10 = r1[2];
              r10 = r10.p;
              r11 = r10[0];
              r11 = r11.rangeStart;
              r10 = r10[1];
              r10 = r10.start;
              if (!(r11 === r10)) { block = 1056; continue; }
              r10 = r1[2];
              r11 = r10.p.p;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[4];
              r11 = Reflect.apply(r12, r7, [r11]);
              r13 = r11.writeDeliverableRange;
              r10 = r10.p;
              r11 = r10[3];
              r12 = r11.api;
              r11 = r10[0];
              r10 = r10[3];
              r10 = r10.filePath;
              r11 = Reflect.apply(r13, r7, [r12, r11, r10]);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r10 = {value: null, done: false};
              r10.value = r11;
              return r10;
            case 1056:
              handler = 1392;
              r10 = globalThis;
              r12 = H.globalValue("Error");
              r11 = void 0;
              r19 = "progressive range changed during download";
              r20 = r11;
              r10 = Reflect.construct(r12, [r19]);
              r10 = H.isObject(r10) ? r10 : r11;
              throw r10;
            case 1087:
              handler = 1392;
              r11 = r9[3];
              r10 = r11.onLanded;
              r8 = r10 == r8;
              r7 = void 0;
              if (r8) { block = 1182; continue; }
              r12 = r1[1];
              r8 = r1[2];
              r9 = {start: null, end: null};
              r13 = r8.p;
              r8 = r13[1];
              r8 = r8.start;
              r9.start = r8;
              r8 = r13[1];
              r8 = r8.end;
              r9.end = r8;
              r8 = {written: false, wanted: null, assertOwner: null};
              r13 = r13[1];
              r8.wanted = r13;
              r12 = r12[0];
              r8.assertOwner = r12;
              r7 = Reflect.apply(r10, r11, [r9, r8]);
            case 1182:
              handler = 1392;
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1209:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1228:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1237:
              handler = 1392;
              r5 = 1;
              if (r3 === r5) { block = 1383; continue; }
              if (r3 === r4) { block = 1364; continue; }
              r7 = env.p;
              r1[2] = r7;
              r10 = H.scope(null);
              r1[1] = r10;
              r9 = r1[0];
              r10[0] = r9;
              r8 = void 0;
              r10[1] = r8;
              r10[2] = r8;
              r10[3] = r8;
              r7 = r7.p;
              r11 = r7[3];
              r10 = r11.guard;
              r12 = null;
              if (r10 == r12) { block = 1314; continue; }
              r10 = Reflect.apply(r10, r11, []);
            case 1314:
              handler = 1392;
              r8 = Reflect.apply(r9, r8, []);
              r9 = r7[3];
              r8 = r9.reload;
              r7 = r7[2];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 1364:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1383:
              handler = 1392;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 1392:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 1403:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1438; continue; }
              if (r3 === r4) { block = 1426; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1426:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1438:
              handler = -1;
              throw r0;
            case 1440:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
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

  return make1846(void 0);
};
