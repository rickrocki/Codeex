// Metro 2515 · isHostUnreachable
module.exports = function(H) {
  // F2516
  function make2516(env) {
    return H.capture(function module2515(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make17215(scope);
      scope[5] = make17216(scope);
      scope[6] = make17217(scope);
      scope[7] = make17218(void 0);
      scope[8] = make17220(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isHostUnreachable = make17214(scope);
      exports.loadMessagesFromHistoryBlob = make17219(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 12000;
      return void 0;
    }, env);
  }

  // F17214 · isHostUnreachable
  function make17214(env) {
    return H.capture(function isHostUnreachable(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[2];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.ApiError;
      r1 = r2 instanceof r3;
      r0 = true;
      if (r1) {
        r3 = r2.code;
        r2 = "timeout";
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  // F17215 · fetchJson
  function make17215(env) {
    return H.capture(function fetchJson(arg1, arg2) {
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

  // F17216 · _fetchJson
  function make17216(env) {
    return H.capture(function _fetchJson() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27678(r4);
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

  // F17217 · blobBases
  function make17217(env) {
    return H.capture(function blobBases(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r4 = r1.channelMode;
              r3 = void 0;
              r2 = r4 === r3;
              if (r2) { block = 26; continue; }
              r0 = "auto";
              r2 = r4 === r0;
            case 26:
              handler = -1;
              if (r2) { block = 37; continue; }
              r0 = "wan";
              r2 = r4 === r0;
            case 37:
              handler = -1;
              r0 = [];
              if (r2) { block = 46; continue; }
              return r0;
            case 46:
              handler = -1;
              r4 = env;
              r2 = H.scope(null);
              r2[0] = r0;
              r2 = make27679(r2);
              r5 = r4[0];
              r4 = r4[1];
              r4 = r4[3];
              r4 = Reflect.apply(r5, r3, [r4]);
              r4 = r4.routableRelayAddresses;
              r6 = Reflect.apply(r4, r3, [r1]);
              r4 = r6;
              r5 = H.begin(r4);
            case 98:
              handler = -1;
              r6 = r4;
              step = H.next(r5); if (step) { r6 = step.value; } else { r5 = r6 = void 0; };
              r7 = r5;
              if (r7 === r3) { block = 126; continue; }
              handler = 119;
              r6 = Reflect.apply(r2, r3, [r6]);
              block = 98; continue;
            case 119:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 126:
              handler = -1;
              r1 = r1.baseUrl;
              r1 = Reflect.apply(r2, r3, [r1]);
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

  // F17218 · toMessagesPage
  function make17218(env) {
    return H.capture(function toMessagesPage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r3 = void 0;
              r1 = void 0;
              r2 = void 0;
              r8 = void 0;
              if (!r6) { block = 279; continue; }
              if (!(typeof r6 === "object")) { block = 279; continue; }
              r7 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r0 = r6.messages;
              r0 = Reflect.apply(r4, r5, [r0]);
              if (r0) { block = 57; continue; }
              r4 = [];
              block = 62; continue;
            case 57:
              handler = -1;
              r4 = r6.messages;
            case 62:
              handler = -1;
              r9 = r6.seq;
              r5 = 0;
              r0 = 0;
              if (!(typeof r9 === "number")) { block = 110; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r9 = r6.seq;
              r9 = Reflect.apply(r10, r11, [r9]);
              r0 = 0;
              if (!r9) { block = 110; continue; }
              r0 = r6.seq;
            case 110:
              handler = -1;
              r1 = r0;
              r0 = r4;
              r6 = H.begin(r0);
            case 119:
              handler = -1;
              r9 = r0;
              step = H.next(r6); if (step) { r9 = step.value; } else { r6 = r9 = void 0; };
              r10 = r6;
              if (r10 === r3) { block = 215; continue; }
              handler = 208;
              r9 = r9.seq;
              r8 = r9;
              if (!(typeof r9 === "number")) { block = 206; continue; }
              r11 = H.globalValue("Number");
              r10 = r11.isFinite;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
              if (!r9) { block = 206; continue; }
              r10 = r8;
              r9 = r1;
              if (!(r10 > r9)) { block = 184; continue; }
              r1 = r8;
            case 184:
              handler = 208;
              r9 = r2;
              if (r9 === r3) { block = 201; continue; }
              r10 = r8;
              r9 = r2;
              if (!(r10 < r9)) { block = 204; continue; }
            case 201:
              handler = 208;
              r2 = r8;
            case 204:
              handler = 208;
              block = 119; continue;
            case 206:
              handler = 208;
              block = 119; continue;
            case 208:
              handler = -1;
              r0 = caught;
              H.close(r6, true);
              throw r0;
            case 215:
              handler = -1;
              r0 = {items: null, hasMore: null, lastSeq: null};
              r0.items = r4;
              r4 = r4.length;
              r4 = r4 > r5;
              r0.hasMore = r4;
              r0.lastSeq = r1;
              r1 = r2;
              if (r1 === r3) { block = 265; continue; }
              r1 = {oldestSeq: null};
              r1.oldestSeq = r2;
              block = 267; continue;
            case 265:
              handler = -1;
              r1 = {};
            case 267:
              handler = -1;
              r13 = r0;
              r12 = r1;
              r1 = H.spread(r13, r12);
              return r0;
            case 279:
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

  // F17219 · loadMessagesFromHistoryBlob
  function make17219(env) {
    return H.capture(function loadMessagesFromHistoryBlob(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[8];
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

  // F17220 · _loadMessagesFromHistoryBlob
  function make17220(env) {
    return H.capture(function _loadMessagesFromHistoryBlob() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27680(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[8] = r2;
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

  // F27678
  function make27678(env) {
    return H.capture(function fn27678(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[6] = 0;
      scope[5] = 0;
      return H.generator(make34438(scope));
    }, env);
  }

  // F27679 · push
  function make27679(env) {
    return H.capture(function push(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = arg1;
      if (!(!(typeof r2 === "string"))) {
        r1 = r2.trim;
        r4 = Reflect.apply(r1, r2, []);
        r3 = r4.replace;
        r2 = "";
        r1 = new RegExp("\\/+$", "");
        r3 = Reflect.apply(r3, r4, [r1, r2]);
        if (r3) {
          r1 = env;
          r2 = r1[0];
          r1 = r2.includes;
          r1 = Reflect.apply(r1, r2, [r3]);
          if (!(r1)) {
            r1 = r2.push;
            r1 = Reflect.apply(r1, r2, [r3]);
            r0 = void 0;
            return r0;
          }
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27680
  function make27680(env) {
    return H.capture(function fn27680(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make34439(scope));
    }, env);
  }

  // F34438 · ?anon_0_
  function make34438(env) {
    return H.capture(function fn34438(arg1, arg2) {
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
              if (r0 === r4) { block = 781; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = void 0;
              r11 = globalThis;
              r10 = env.p;
              r8 = 4;
              if (r14 === r7) { block = 747; continue; }
            case 54:
              handler = 699;
              r2 = r4;
              r1[6] = r4;
              r14 = r1[3];
              if (r13 === r14) { block = 468; continue; }
              if (r5 === r14) { block = 429; continue; }
              if (r4 === r14) { block = 384; continue; }
              if (r7 === r14) { block = 205; continue; }
              if (r3 === r5) { block = 196; continue; }
              if (r3 === r4) { block = 147; continue; }
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 128; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 128:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 147:
              handler = 699;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 177; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 177:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 196:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 205:
              handler = 699;
              if (r3 === r5) { block = 375; continue; }
              if (r3 === r4) { block = 326; continue; }
              r14 = r1[2];
              r14[2] = r0;
              r14 = r14[2];
              r14 = r14.ok;
              if (r14) { block = 281; continue; }
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 266; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 266:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 281:
              handler = 699;
              r14 = r1[2];
              r15 = r14[2];
              r14 = r15.json;
              r15 = Reflect.apply(r14, r15, []);
              r1[3] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 326:
              handler = 699;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 356; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 356:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 375:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 384:
              handler = 699;
              r1[5] = r13;
              r14 = r1[2];
              r15 = r14[1];
              if (!r15) { block = 414; continue; }
              r15 = H.globalValue("clearTimeout");
              r14 = r14[1];
              r14 = Reflect.apply(r15, r12, [r14]);
            case 414:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 429:
              handler = 699;
              r15 = r1[2];
              r14 = r1[4];
              r6 = r14;
              r1[5] = r13;
              r16 = r15[1];
              if (!r16) { block = 466; continue; }
              r16 = H.globalValue("clearTimeout");
              r15 = r15[1];
              r15 = Reflect.apply(r16, r12, [r15]);
            case 466:
              handler = 699;
              throw r14;
            case 468:
              handler = 699;
              if (r3 === r5) { block = 690; continue; }
              if (r3 === r4) { block = 671; continue; }
              r15 = H.scope(null);
              r1[2] = r15;
              r16 = r1[0];
              r17 = r1[1];
              r15[0] = r12;
              r15[1] = r12;
              r15[2] = r12;
              r14 = r11.AbortController;
              r19 = null;
              if (!(typeof r14 === "function")) { block = 549; continue; }
              r14 = H.globalValue("AbortController");
              r18 = void 0;
              r24 = r18;
              r14 = Reflect.construct(r14, []);
              r19 = H.isObject(r14) ? r14 : r18;
            case 549:
              handler = 699;
              r15[0] = r19;
              r14 = null;
              if (!r19) { block = 579; continue; }
              r21 = H.globalValue("setTimeout");
              r20 = r10[3];
              r18 = make37601(r15);
              r14 = Reflect.apply(r21, r12, [r18, r20]);
            case 579:
              handler = 699;
              r15[1] = r14;
              r1[5] = r4;
              r15 = H.globalValue("fetch");
              r14 = {headers: null};
              r14.headers = r17;
              if (r19) { block = 610; continue; }
              r17 = {};
              block = 628; continue;
            case 610:
              handler = 699;
              r18 = {signal: null};
              r19 = r19.signal;
              r18.signal = r19;
              r17 = r18;
            case 628:
              handler = 699;
              r23 = r14;
              r22 = r17;
              r17 = H.spread(r23, r22);
              r15 = Reflect.apply(r15, r12, [r16, r14]);
              r1[3] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 671:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 690:
              handler = 699;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 699:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[4] = r14;
              r14 = r1[5];
              if (r13 === r14) { block = 738; continue; }
              if (r5 === r14) { block = 729; continue; }
              r1[3] = r4;
              block = 54; continue;
            case 729:
              handler = -1;
              r1[3] = r5;
              block = 54; continue;
            case 738:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 747:
              handler = -1;
              if (r3 === r5) { block = 779; continue; }
              if (r3 === r4) { block = 767; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 767:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 779:
              handler = -1;
              throw r0;
            case 781:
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

  // F34439 · ?anon_0_
  function make34439(env) {
    return H.capture(function fn34439(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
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
              if (r0 === r4) { block = 906; continue; }
              r0 = arg2;
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = "";
              r10 = void 0;
              r9 = "messages";
              r8 = env.p;
              if (r14 === r7) { block = 872; continue; }
            case 59:
              handler = 824;
              r2 = r4;
              r1[9] = r4;
              r14 = r1[8];
              if (r13 === r14) { block = 453; continue; }
              if (r5 === r14) { block = 433; continue; }
              if (r4 === r14) { block = 97; continue; }
              r1[7] = r5;
              block = 329; continue;
            case 97:
              handler = 824;
              if (r3 === r5) { block = 424; continue; }
              if (r3 === r4) { block = 394; continue; }
              r14 = r1[4];
              r14[5] = r0;
              r15 = r14[5];
              if (!r15) { block = 385; continue; }
              r15 = r14[5];
              if (!(typeof r15 === "object")) { block = 385; continue; }
              r15 = r14[5];
              r15 = r15.cipher;
              r14[6] = r15;
              r14 = r14[6];
              if (!(typeof r14 === "string")) { block = 376; continue; }
              r14 = r1[4];
              r15 = r14[6];
              if (!r15) { block = 376; continue; }
              r15 = r1[5];
              r1[7] = r4;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[5];
              r16 = Reflect.apply(r17, r10, [r16]);
              r17 = r16.utf8Text;
              r18 = r15[0];
              r16 = r15[1];
              r16 = r16[5];
              r16 = Reflect.apply(r18, r10, [r16]);
              r18 = r16.base64UrlToBytes;
              r16 = r14[6];
              r16 = Reflect.apply(r18, r10, [r16]);
              r16 = Reflect.apply(r17, r10, [r16]);
              r14[7] = r16;
              r17 = r15[0];
              r16 = r15[1];
              r16 = r16[6];
              r16 = Reflect.apply(r17, r10, [r16]);
              r19 = r16.openHistoryBlob;
              r23 = r14[1];
              r21 = r14[0];
              r20 = r14[7];
              r24 = void 0;
              r22 = r9;
              r16 = Reflect.apply(r19, r24, [r23, r22, r21, r20]);
              r14[8] = r16;
              r16 = r15[7];
              r15 = r14[8];
              r15 = Reflect.apply(r16, r10, [r15]);
              r14[9] = r15;
              r14 = r14[9];
              if (r14) { block = 338; continue; }
              r1[7] = r5;
            case 329:
              handler = 824;
              r1[7] = r13;
              block = 679; continue;
            case 338:
              handler = 824;
              r14 = r1[4];
              r15 = r14[9];
              r1[7] = r13;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r15;
              return r14;
            case 376:
              handler = 824;
              r1[7] = r13;
              block = 679; continue;
            case 385:
              handler = 824;
              r1[7] = r13;
              block = 679; continue;
            case 394:
              handler = 824;
              r1[7] = r13;
              r14 = r1[2];
              H.close(r14, false);
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 424:
              handler = 824;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 433:
              handler = 824;
              r14 = r1[6];
              r6 = r14;
              r1[7] = r13;
              r15 = r1[2];
              H.close(r15, true);
              throw r14;
            case 453:
              handler = 824;
              if (r3 === r5) { block = 815; continue; }
              if (r3 === r4) { block = 796; continue; }
              r1[5] = r8;
              r16 = H.scope(null);
              r1[4] = r16;
              r14 = r1[0];
              r17 = r1[1];
              r16[0] = r17;
              r16[1] = r10;
              r16[2] = r10;
              r16[3] = r10;
              r16[4] = r10;
              r16[5] = r10;
              r16[6] = r10;
              r16[7] = r10;
              r16[8] = r10;
              r16[9] = r10;
              r15 = r14.session;
              r15 = r15.historyKey;
              r16[1] = r15;
              if (r15) { block = 562; continue; }
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              return r15;
            case 562:
              handler = 824;
              r15 = r14.headers;
              r15 = Reflect.apply(r15, r14, []);
              r16[2] = r15;
              r18 = r8[0];
              r15 = r8[1];
              r15 = r15[4];
              r15 = Reflect.apply(r18, r10, [r15]);
              r18 = r15.API_BASE;
              r19 = r8[0];
              r15 = r8[1];
              r15 = r15[4];
              r15 = Reflect.apply(r19, r10, [r15]);
              r15 = r15.historyBlobPath;
              r17 = Reflect.apply(r15, r10, [r9, r17]);
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r11, [r18, r17]);
              r16[3] = r15;
              r15 = r8[6];
              r14 = r14.session;
              r14 = Reflect.apply(r15, r10, [r14]);
              r1[3] = r14;
              r15 = r14;
              r14 = H.begin(r15);
              r1[3] = r15;
              r1[2] = r14;
            case 679:
              handler = 824;
              r15 = r1[3];
              r14 = r1[2];
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r1[2] = r14;
              if (r14 === r10) { block = 781; continue; }
              r14 = r1[4];
              r15 = r1[5];
              r1[7] = r5;
              r14[4] = r16;
              r16 = r15[4];
              r18 = r14[4];
              r17 = r14[3];
              r15 = H.globalValue("HermesInternal");
              r15 = r15.concat;
              r15 = Reflect.apply(r15, r11, [r18, r17]);
              r14 = r14[2];
              r15 = Reflect.apply(r16, r10, [r15, r14]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 781:
              handler = 824;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              return r14;
            case 796:
              handler = 824;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 815:
              handler = 824;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 824:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[6] = r14;
              r14 = r1[7];
              if (r13 === r14) { block = 863; continue; }
              if (r5 === r14) { block = 854; continue; }
              r1[8] = r7;
              block = 59; continue;
            case 854:
              handler = -1;
              r1[8] = r5;
              block = 59; continue;
            case 863:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 872:
              handler = -1;
              if (r3 === r5) { block = 904; continue; }
              if (r3 === r4) { block = 892; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 892:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 904:
              handler = -1;
              throw r0;
            case 906:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F37601
  function make37601(env) {
    return H.capture(function fn37601() {
      const value = env[0];
      const get_abort = value.abort;
      return Reflect.apply(get_abort, value, []);
    }, env);
  }

  return make2516(void 0);
};
