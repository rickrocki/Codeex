// Metro 2150 · hasNativeStreamProtocol
module.exports = function(H) {
  // F2151
  function make2151(env) {
    return H.capture(function module2150(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[2] = make15120(scope);
      const fn_hasNativeStreamProtocol = make15122(scope);
      scope[3] = fn_hasNativeStreamProtocol;
      scope[8] = make15124(void 0);
      scope[9] = make15125(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.NATIVE_STREAM_EVENTS = void 0;
      exports.canNativeStream = make15121(scope);
      exports.hasNativeRequestStream = make15123(scope);
      exports.hasNativeStreamProtocol = fn_hasNativeStreamProtocol;
      exports.openNativeStream = make15126(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      const value3 = {open: "dsh.stream.open", message: "dsh.stream.message", error: "dsh.stream.error", close: "dsh.stream.close"};
      exports.NATIVE_STREAM_EVENTS = value3;
      scope[1] = value3;
      scope[4] = 0;
      const global_Map = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[5] = value5;
      scope[6] = null;
      const value6 = [];
      scope[7] = value6;
      return void 0;
    }, env);
  }

  // F15120 · streamModule
  function make15120(env) {
    return H.capture(function streamModule() {
      var r0, r1, r2, r3;
      r2 = env;
      r2 = r2[0];
      r2 = r2.NativeModules;
      r3 = r2.DSHStream;
      if (!(r3)) {
        r0 = null;
        return r0;
      }
      r2 = r3.start;
      r0 = typeof r2 === "function";
      if (!(!(typeof r2 === "function"))) {
        r2 = r3.stop;
        r0 = typeof r2 === "function";
      }
      r2 = null;
      if (r0) {
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F15121 · canNativeStream
  function make15121(env) {
    return H.capture(function canNativeStream() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[0];
      r3 = r3.NativeModules;
      r5 = r3.DSHStream;
      r1 = null;
      r3 = null;
      if (r5) {
        r4 = r5.start;
        r0 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.stop;
          r0 = typeof r4 === "function";
        }
        r4 = null;
        if (r0) {
          r4 = r5;
        }
        r3 = r4;
      }
      r1 = r3 !== r1;
      return r1;
    }, env);
  }

  // F15122 · hasNativeStreamProtocol
  function make15122(env) {
    return H.capture(function hasNativeStreamProtocol() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[0];
      r3 = r3.NativeModules;
      r5 = r3.DSHStream;
      r0 = null;
      r3 = null;
      if (r5) {
        r4 = r5.start;
        r1 = typeof r4 === "function";
        if (!(!(typeof r4 === "function"))) {
          r4 = r5.stop;
          r1 = typeof r4 === "function";
        }
        r4 = null;
        if (r1) {
          r4 = r5;
        }
        r3 = r4;
      }
      r0 = r3 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3.startDecoded;
      }
      r0 = typeof r4 === "function";
      if (!(!(typeof r4 === "function"))) {
        r3 = r3.acknowledge;
        r0 = typeof r3 === "function";
      }
      return r0;
    }, env);
  }

  // F15123 · hasNativeRequestStream
  function make15123(env) {
    return H.capture(function hasNativeRequestStream() {
      var r0, r1, r2, r3, r4, r5;
      r3 = env;
      r3 = r3[0];
      r3 = r3.NativeModules;
      r5 = r3.DSHStream;
      r1 = null;
      r4 = null;
      if (r5) {
        r3 = r5.start;
        r0 = typeof r3 === "function";
        if (!(!(typeof r3 === "function"))) {
          r3 = r5.stop;
          r0 = typeof r3 === "function";
        }
        r3 = null;
        if (r0) {
          r3 = r5;
        }
        r4 = r3;
      }
      r1 = r4 == r1;
      r3 = void 0;
      if (!(r1)) {
        r3 = r4.startRequest;
      }
      r1 = typeof r3 === "function";
      return r1;
    }, env);
  }

  // F15124 · noteInboundFrame
  function make15124(env) {
    return H.capture(function noteInboundFrame(arg1, arg2) {
      return void 0;
    }, env);
  }

  // F15125 · observe
  function make15125(env) {
    return H.capture(function observe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r6 = arg1;
            r2[0] = r6;
            r4 = r3[6];
            if (!(r4 === r6)) { block = 39; continue; }
            r4 = r3[7];
            r4 = r4.length;
            r0 = 0;
            if (r4 > r0) { block = 181; continue; }
          case 39:
            r7 = r3[7];
            r5 = r7.forEach;
            r1 = void 0;
            r4 = make25694(r1);
            r4 = Reflect.apply(r5, r7, [r4]);
            r3[6] = r6;
            r4 = r3[0];
            r4 = r4.NativeEventEmitter;
            r5 = void 0;
            r10 = r5;
            r9 = r6;
            r4 = Reflect.construct(r4, [r9]);
            r7 = H.isObject(r4) ? r4 : r5;
            r2[1] = r7;
            r4 = make25695(r3);
            r2[2] = r4;
            r4 = globalThis;
            r6 = H.globalValue("Object");
            r5 = r6.entries;
            r4 = r3[1];
            r6 = Reflect.apply(r5, r6, [r4]);
            r5 = r6.map;
            r4 = make25696(r2);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[7] = r4;
            r3 = r4.push;
            r6 = r7.addListener;
            r5 = "dsh.stream.batch";
            r2 = make25697(r2);
            r2 = Reflect.apply(r6, r7, [r5, r2]);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r1;
          case 181:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F15126 · openNativeStream
  function make15126(env) {
    return H.capture(function openNativeStream(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r1 = H.scope(env);
              r9 = arg1;
              r1[0] = r9;
              r0 = r5[2];
              r2 = void 0;
              r3 = Reflect.apply(r0, r2, []);
              r1[1] = r3;
              r0 = globalThis;
              if (r3) { block = 61; continue; }
              r7 = H.globalValue("Error");
              r6 = void 0;
              r16 = "native stream is not available";
              r17 = r6;
              r4 = Reflect.construct(r7, [r16]);
              r4 = H.isObject(r4) ? r4 : r6;
              throw r4;
            case 61:
              handler = -1;
              r6 = H.globalValue("Date");
              r4 = r6.now;
              r10 = Reflect.apply(r4, r6, []);
              r6 = r5[4];
              r4 = 1;
              r8 = r6 + r4;
              r5[4] = r8;
              r4 = H.globalValue("HermesInternal");
              r7 = r4.concat;
              r6 = "-";
              r4 = "dsh-stream-";
              r4 = Reflect.apply(r7, r4, [r10, r6, r8]);
              r1[2] = r4;
              r6 = r5[9];
              r6 = Reflect.apply(r6, r2, [r3]);
              r7 = r5[5];
              r6 = r7.set;
              r6 = Reflect.apply(r6, r7, [r4, r9]);
              r6 = false;
              r1[3] = r6;
              handler = 671;
              r7 = r9.plaintext;
              r6 = true;
              if (r7 === r6) { block = 540; continue; }
              r6 = r9.cipher;
              if (!r6) { block = 216; continue; }
              r6 = r9.body;
              if (!(r6 === r2)) { block = 356; continue; }
              r6 = r9.method;
              if (r6 === r2) { block = 216; continue; }
              r7 = r9.method;
              r6 = "GET";
              if (!(r7 === r6)) { block = 356; continue; }
            case 216:
              handler = 671;
              r5 = r5[3];
              r5 = Reflect.apply(r5, r2, []);
              if (r5) { block = 254; continue; }
              r7 = r3.start;
              r6 = r9.url;
              r5 = r9.headers;
              r5 = Reflect.apply(r7, r3, [r4, r6, r5]);
              block = 640; continue;
            case 254:
              handler = 671;
              r8 = r3.startDecoded;
              r7 = r9.url;
              r14 = r9.headers;
              r11 = H.globalValue("JSON");
              r10 = r11.stringify;
              r5 = {};
              r15 = r9.cipher;
              r16 = r5;
              r12 = H.spread(r16, r15);
              r15 = r9.liveness;
              r16 = r5;
              r12 = H.spread(r16, r15);
              r12 = r9.replacing;
              H.own(r5, "replacing", r12);
              r12 = r9.settledScope;
              H.own(r5, "settledScope", r12);
              r13 = Reflect.apply(r10, r11, [r5]);
              r17 = r3;
              r16 = r4;
              r15 = r7;
              r5 = Reflect.apply(r8, r17, [r16, r15, r14, r13]);
              block = 640; continue;
            case 356:
              handler = 671;
              r5 = r3.startRequest;
              if (!(typeof r5 === "function")) { block = 511; continue; }
              r6 = r3.startRequest;
              r8 = H.globalValue("JSON");
              r7 = r8.stringify;
              r5 = {url: null, method: null, body: null, headers: null, plaintext: false};
              r10 = r9.url;
              r5.url = r10;
              r10 = r9.method;
              r11 = null;
              if (!(r10 == r11)) { block = 423; continue; }
              r10 = "GET";
            case 423:
              handler = 671;
              r5.method = r10;
              r10 = r9.body;
              r5.body = r10;
              r10 = r9.headers;
              r5.headers = r10;
              r15 = r9.cipher;
              r16 = r5;
              r10 = H.spread(r16, r15);
              r15 = r9.liveness;
              r16 = r5;
              r10 = H.spread(r16, r15);
              r10 = r9.replacing;
              H.own(r5, "replacing", r10);
              r10 = r9.settledScope;
              H.own(r5, "settledScope", r10);
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = Reflect.apply(r6, r3, [r4, r5]);
              block = 640; continue;
            case 511:
              handler = 671;
              r7 = H.globalValue("Error");
              r6 = void 0;
              r16 = "native stream encrypted request is not available";
              r17 = r6;
              r5 = Reflect.construct(r7, [r16]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            case 540:
              handler = 671;
              r5 = r3.startRequest;
              if (!(typeof r5 === "function")) { block = 642; continue; }
              r6 = r3.startRequest;
              r8 = H.globalValue("JSON");
              r7 = r8.stringify;
              r5 = {url: null, method: null, body: null, headers: null, plaintext: true};
              r10 = r9.url;
              r5.url = r10;
              r10 = r9.method;
              r11 = null;
              if (!(r10 == r11)) { block = 607; continue; }
              r10 = "GET";
            case 607:
              handler = 671;
              r5.method = r10;
              r10 = r9.body;
              r5.body = r10;
              r9 = r9.headers;
              r5.headers = r9;
              r5 = Reflect.apply(r7, r8, [r5]);
              r5 = Reflect.apply(r6, r3, [r4, r5]);
            case 640:
              handler = 671;
              block = 727; continue;
            case 642:
              handler = 671;
              r7 = H.globalValue("Error");
              r6 = void 0;
              r16 = "native stream plaintext request is not available";
              r17 = r6;
              r5 = Reflect.construct(r7, [r16]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            case 671:
              handler = -1;
              r6 = caught;
              r5 = H.globalValue("Error");
              r5 = r6 instanceof r5;
              if (r5) { block = 699; continue; }
              r5 = H.globalValue("String");
              r5 = Reflect.apply(r5, r2, [r6]);
              block = 704; continue;
            case 699:
              handler = -1;
              r5 = r6.message;
            case 704:
              handler = -1;
              r1[4] = r5;
              r6 = H.globalValue("setTimeout");
              r5 = 0;
              r0 = make25698(r1);
              r0 = Reflect.apply(r6, r2, [r0, r5]);
            case 727:
              handler = -1;
              r0 = {id: null, setActive: null, close: null};
              r0.id = r4;
              r3 = r3.setActive;
              r2 = void 0;
              if (!(typeof r3 === "function")) { block = 762; continue; }
              r2 = make25699(r1);
            case 762:
              handler = -1;
              r0.setActive = r2;
              r1 = make25700(r1);
              r0.close = r1;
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

  // F25694
  function make25694(env) {
    return H.capture(function fn25694(arg1) {
      const get_remove = arg1.remove;
      return Reflect.apply(get_remove, arg1, []);
    }, env);
  }

  // F25695 · dispatch
  function make25695(env) {
    return H.capture(function dispatch(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r6 = arg1;
              r1 = arg2;
              r0 = void 0;
              r7 = void 0;
              r3 = r2[8];
              r3 = Reflect.apply(r3, r0, [r6, r1]);
              r8 = r2[5];
              r4 = r8.get;
              r2 = globalThis;
              r9 = H.globalValue("String");
              r5 = null;
              r10 = r1 == r5;
              r3 = void 0;
              if (r10) { block = 57; continue; }
              r3 = r1.streamId;
            case 57:
              handler = -1;
              if (!(r3 == r5)) { block = 65; continue; }
              r3 = "";
            case 65:
              handler = -1;
              r3 = Reflect.apply(r9, r0, [r3]);
              r4 = Reflect.apply(r4, r8, [r3]);
              if (r4) { block = 80; continue; }
              return r0;
            case 80:
              handler = -1;
              r3 = "open";
              if (r6 === r3) { block = 426; continue; }
              r3 = "close";
              if (r6 === r3) { block = 410; continue; }
              r3 = "error";
              if (r6 === r3) { block = 244; continue; }
              r8 = r1.frames;
              if (!(r8 == r5)) { block = 134; continue; }
              r3 = [];
              r3[0] = r1;
              r8 = r3;
            case 134:
              handler = -1;
              r3 = r8;
              r6 = H.begin(r3);
            case 140:
              handler = -1;
              r8 = r3;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r0) { block = 477; continue; }
              handler = 237;
              r7 = r8;
              r8 = r8.payload;
              if (!(r8 === r0)) { block = 211; continue; }
              r8 = r7;
              r8 = r8.data;
              if (!(typeof r8 === "string")) { block = 235; continue; }
              r9 = r4.onMessage;
              if (r9 == r5) { block = 235; continue; }
              r8 = r7;
              r8 = r8.data;
              r8 = Reflect.apply(r9, r4, [r8]);
              block = 235; continue;
            case 211:
              handler = 237;
              r9 = r4.onPayload;
              if (r9 == r5) { block = 235; continue; }
              r8 = r7;
              r8 = r8.payload;
              r8 = Reflect.apply(r9, r4, [r8]);
            case 235:
              handler = 237;
              block = 140; continue;
            case 237:
              handler = -1;
              r3 = caught;
              H.close(r6, true);
              throw r3;
            case 244:
              handler = -1;
              r6 = H.globalValue("Number");
              r3 = r1.status;
              r7 = Reflect.apply(r6, r0, [r3]);
              if (r7) { block = 265; continue; }
              r7 = 0;
            case 265:
              handler = -1;
              r6 = r4.onError;
              if (r6 == r5) { block = 477; continue; }
              r3 = {status: null, xhrStatus: null, message: null};
              r3.status = r7;
              r3.xhrStatus = r7;
              r8 = H.globalValue("String");
              r7 = r1.message;
              if (r7) { block = 316; continue; }
              r7 = "stream failed";
            case 316:
              handler = -1;
              r7 = Reflect.apply(r8, r0, [r7]);
              r3.message = r7;
              r7 = r1.dataCorrupt;
              if (r7) { block = 338; continue; }
              r7 = {};
              block = 348; continue;
            case 338:
              handler = -1;
              r7 = {dataCorrupt: true};
            case 348:
              handler = -1;
              r12 = r3;
              r11 = r7;
              r7 = H.spread(r12, r11);
              r7 = r1.body;
              if (typeof r7 === "string") { block = 375; continue; }
              r7 = {};
              block = 393; continue;
            case 375:
              handler = -1;
              r8 = {body: null};
              r9 = r1.body;
              r8.body = r9;
              r7 = r8;
            case 393:
              handler = -1;
              r12 = r3;
              r11 = r7;
              r7 = H.spread(r12, r11);
              r3 = Reflect.apply(r6, r4, [r3]);
              block = 477; continue;
            case 410:
              handler = -1;
              r3 = r4.onClose;
              if (r3 == r5) { block = 477; continue; }
              r3 = Reflect.apply(r3, r4, []);
              block = 477; continue;
            case 426:
              handler = -1;
              r3 = r4.onOpen;
              if (r3 == r5) { block = 477; continue; }
              r5 = H.globalValue("Number");
              r2 = r1.status;
              r2 = Reflect.apply(r5, r0, [r2]);
              if (r2) { block = 457; continue; }
              r2 = 0;
            case 457:
              handler = -1;
              r5 = r1.heartbeatExpected;
              r1 = true;
              r1 = r5 === r1;
              r1 = Reflect.apply(r3, r4, [r2, r1]);
            case 477:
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

  // F25696
  function make25696(env) {
    return H.capture(function fn25696(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      r5 = arg1;
      r4 = H.begin(r5);
      r3 = r5;
      step = H.next(r4); if (step) { r3 = step.value; } else { r4 = r3 = void 0; };
      r6 = r4;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r3;
      }
      r3 = H.scope(env);
      r3[0] = r6;
      r6 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
        r7 = r4;
        r2 = r7 === r1;
        r6 = void 0;
        r0 = r2;
        if (!(r2)) {
          r6 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = env;
      r5 = r4[1];
      r4 = r5.addListener;
      r3 = make33351(r3);
      r3 = Reflect.apply(r4, r5, [r6, r3]);
      return r3;
    }, env);
  }

  // F25697
  function make25697(env) {
    return H.capture(function fn25697(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg1;
              r4 = void 0;
              r3 = void 0;
              r1[0] = r0;
              handler = 88;
              r2 = env;
              r3 = make33352(r2);
              r5 = r0.events;
              r0 = r5;
              r2 = H.begin(r0);
            case 34:
              handler = 88;
              r5 = r0;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r5 = r2;
              if (r5 === r4) { block = 65; continue; }
              handler = 58;
              r5 = r3;
              r5 = Reflect.apply(r5, r4, [r6]);
              block = 34; continue;
            case 58:
              handler = 88;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 65:
              handler = -1;
              r0 = globalThis;
              r3 = H.globalValue("setTimeout");
              r2 = 0;
              r0 = make33353(r1);
              r0 = Reflect.apply(r3, r4, [r0, r2]);
              return r4;
            case 88:
              handler = -1;
              r0 = caught;
              r2 = globalThis;
              r3 = H.globalValue("setTimeout");
              r2 = 0;
              r1 = make33353(r1);
              r1 = Reflect.apply(r3, r4, [r1, r2]);
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F25698
  function make25698(env) {
    return H.capture(function fn25698() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = env;
      r3 = r4[0];
      r2 = r3.onError;
      r0 = null;
      if (!(r2 == r0)) {
        r1 = {status: 0, xhrStatus: 0, message: null};
        r4 = r4[4];
        r1.message = r4;
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25699
  function make25699(env) {
    return H.capture(function fn25699(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[3];
              if (r1) { block = 47; continue; }
              handler = 41;
              r3 = r0[1];
              r2 = r3.setActive;
              r1 = null;
              if (r2 == r1) { block = 39; continue; }
              r1 = arg1;
              r0 = r0[2];
              r0 = Reflect.apply(r2, r3, [r0, r1]);
            case 39:
              handler = 41;
              block = 43; continue;
            case 41:
              handler = -1;
              r0 = caught;
            case 43:
              handler = -1;
              r0 = void 0;
              return r0;
            case 47:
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

  // F25700 · close
  function make25700(env) {
    return H.capture(function close() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r1 = r0[3];
              if (r1) { block = 106; continue; }
              r1 = true;
              r0[3] = r1;
              r3 = env.p;
              r1 = r3[5];
              r4 = r1.delete;
              r2 = r0[2];
              r4 = Reflect.apply(r4, r1, [r2]);
              r4 = r1.size;
              r1 = 0;
              if (!(r4 === r1)) { block = 83; continue; }
              r5 = r3[7];
              r4 = r5.forEach;
              r1 = void 0;
              r1 = make33354(r1);
              r1 = Reflect.apply(r4, r5, [r1]);
              r1 = [];
              r3[7] = r1;
              r1 = null;
              r3[6] = r1;
            case 83:
              handler = 100;
              r1 = r0[1];
              r0 = r1.stop;
              r0 = Reflect.apply(r0, r1, [r2]);
              block = 102; continue;
            case 100:
              handler = -1;
              r0 = caught;
            case 102:
              handler = -1;
              r0 = void 0;
              return r0;
            case 106:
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

  // F33351
  function make33351(env) {
    return H.capture(function fn33351(arg1) {
      const get_p = env.p;
      const value = get_p[2];
      const value2 = env[0];
      value(value2, arg1);
      return void 0;
    }, env);
  }

  // F33352 · _loop
  function make33352(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(null);
              r3 = arg1;
              r0[0] = r3;
              r1 = globalThis;
              r4 = H.globalValue("Object");
              r2 = r4.entries;
              r1 = env.p;
              r1 = r1[1];
              r2 = Reflect.apply(r2, r4, [r1]);
              r1 = r2.find;
              r0 = make37211(r0);
              r1 = Reflect.apply(r1, r2, [r0]);
              r0 = null;
              r4 = r1 == r0;
              r0 = void 0;
              r2 = void 0;
              if (r4) { block = 70; continue; }
              r2 = r1[0];
            case 70:
              handler = -1;
              if (!r2) { block = 90; continue; }
              handler = 88;
              r1 = env;
              r1 = r1[2];
              r1 = Reflect.apply(r1, r0, [r2, r3]);
              block = 90; continue;
            case 88:
              handler = -1;
              r1 = caught;
            case 90:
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

  // F33353
  function make33353(env) {
    return H.capture(function fn33353() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env.p;
      r4 = r1[0];
      r3 = r4.acknowledge;
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r2 = r2[0];
        r2 = r2.delivery;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F33354
  function make33354(env) {
    return H.capture(function fn33354(arg1) {
      const get_remove = arg1.remove;
      return Reflect.apply(get_remove, arg1, []);
    }, env);
  }

  // F37211
  function make37211(env) {
    return H.capture(function fn37211(arg1) {
      var r0, r1, r2, r3, r4, r5, step, caught;
      r3 = arg1;
      r1 = H.begin(r3);
      r0 = r3;
      step = H.next(r1); if (step) { r0 = step.value; } else { r1 = r0 = void 0; };
      r0 = r1;
      r5 = void 0;
      r0 = r0 === r5;
      r2 = void 0;
      if (!(r0)) {
        step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
        r3 = r1;
        r3 = r3 === r5;
        r2 = void 0;
        r0 = r3;
        if (!(r3)) {
          r2 = r4;
          r0 = r3;
        }
      }
      if (!(r0)) {
        r0 = r1;
        H.close(r0, false);
      }
      r0 = env;
      r0 = r0[0];
      r0 = r0.event;
      r0 = r2 === r0;
      return r0;
      r0 = caught;
      H.close(r1, true);
      throw r0;
    }, env);
  }

  return make2151(void 0);
};
