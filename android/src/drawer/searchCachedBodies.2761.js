// Metro 2761 · searchCachedBodies
module.exports = function(H) {
  // F2762
  function make2762(env) {
    return H.capture(function module2761(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make18242(scope);
      scope[6] = make18243(scope);
      scope[9] = make18244(scope);
      scope[10] = make18246(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make18247(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "MIN_BODY_QUERY_LENGTH", value2]);
      exports.searchCachedBodies = make18245(scope);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      const value6 = dependencies[1];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[3];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      scope[4] = "@dsh/conversation-cache/v1/";
      scope[7] = 4;
      const global_Map = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[8] = value10;
      return void 0;
    }, env);
  }

  // F18242 · messageText
  function make18242(env) {
    return H.capture(function messageText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r1 = arg1;
              r0 = void 0;
              r5 = void 0;
              r3 = r6[0];
              r8 = r3;
              r2 = r6[1];
              r7 = r2;
              r2 = r2[4];
              r2 = Reflect.apply(r3, r0, [r2]);
              r2 = r2.isRecord;
              r2 = Reflect.apply(r2, r0, [r1]);
              if (r2) { block = 53; continue; }
              r2 = "";
              return r2;
            case 53:
              handler = -1;
              r2 = [];
              r3 = r1.text;
              if (!(typeof r3 === "string")) { block = 119; continue; }
              r3 = r1.text;
              if (!r3) { block = 119; continue; }
              r4 = r2.push;
              r9 = r8;
              r3 = r7;
              r3 = r3[5];
              r3 = Reflect.apply(r9, r0, [r3]);
              r9 = r3.stripPhotoCaptionLines;
              r3 = r1.text;
              r3 = Reflect.apply(r9, r0, [r3]);
              r3 = Reflect.apply(r4, r2, [r3]);
            case 119:
              handler = -1;
              r1 = r1.blocks;
              r3 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r3 = Reflect.apply(r3, r4, [r1]);
              if (!r3) { block = 313; continue; }
              r4 = r1;
              r3 = H.begin(r4);
              r1 = "text";
            case 159:
              handler = -1;
              r9 = r4;
              step = H.next(r3); if (step) { r10 = step.value; } else { r3 = r10 = void 0; };
              r9 = r3;
              if (r9 === r0) { block = 313; continue; }
              handler = 306;
              r5 = r10;
              r11 = r6[0];
              r8 = r11;
              r9 = r6[1];
              r7 = r9;
              r9 = r9[4];
              r9 = Reflect.apply(r11, r0, [r9]);
              r9 = r9.isRecord;
              r9 = Reflect.apply(r9, r0, [r10]);
              if (r9) { block = 218; continue; }
              block = 159; continue;
            case 218:
              handler = 306;
              r9 = r5;
              r9 = r9.type;
              if (!(r9 === r1)) { block = 301; continue; }
              r9 = r5;
              r9 = r9.text;
              if (!(typeof r9 === "string")) { block = 301; continue; }
              r9 = r5;
              r9 = r9.text;
              if (!r9) { block = 301; continue; }
              r10 = r2.push;
              r11 = r8;
              r9 = r7;
              r9 = r9[5];
              r9 = Reflect.apply(r11, r0, [r9]);
              r11 = r9.stripPhotoCaptionLines;
              r9 = r5;
              r9 = r9.text;
              r9 = Reflect.apply(r11, r0, [r9]);
              r9 = Reflect.apply(r10, r2, [r9]);
            case 301:
              handler = 306;
              block = 159; continue;
            case 306:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 313:
              handler = -1;
              r1 = r2.filter;
              r0 = make28923(r0);
              r2 = Reflect.apply(r1, r2, [r0]);
              r1 = r2.join;
              r0 = "\n";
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

  // F18243 · cacheEntryOf
  function make18243(env) {
    return H.capture(function cacheEntryOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r4 = r5.slice;
            r3 = env;
            r3 = r3[4];
            r3 = r3.length;
            r5 = Reflect.apply(r4, r5, [r3]);
            r4 = r5.split;
            r3 = "/";
            r3 = Reflect.apply(r4, r5, [r3]);
            r1 = void 0;
            r4 = make28924(r1);
            r5 = r3.length;
            r0 = 3;
            if (r5 === r0) { block = 174; continue; }
            r5 = r3.length;
            r0 = 4;
            if (!(r5 === r0)) { block = 82; continue; }
            r6 = r3[3];
            r5 = "meta";
            if (r6 === r5) { block = 170; continue; }
          case 82:
            r5 = r3.length;
            r0 = 5;
            if (!(r5 === r0)) { block = 137; continue; }
            r6 = r3[3];
            r5 = "chunk";
            if (!(r6 === r5)) { block = 137; continue; }
            r7 = new RegExp("^\\d+$", "");
            r6 = r7.test;
            r5 = r3[4];
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 141; continue; }
          case 137:
            r2 = null;
            return r2;
          case 141:
            r5 = r3[2];
            r7 = Reflect.apply(r4, r1, [r5]);
            r5 = null;
            if (!r7) { block = 168; continue; }
            r6 = {sessionId: null, chunk: true};
            r6.sessionId = r7;
            r5 = r6;
          case 168:
            return r5;
          case 170:
            r2 = null;
            return r2;
          case 174:
            r3 = r3[2];
            r5 = Reflect.apply(r4, r1, [r3]);
            r3 = null;
            if (!r5) { block = 205; continue; }
            r4 = {sessionId: null, chunk: false};
            r4.sessionId = r5;
            r3 = r4;
          case 205:
            return r3;
        }
      }
    }, env);
  }

  // F18244 · rememberResult
  function make18244(env) {
    return H.capture(function rememberResult(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r3 = r2[8];
      r5 = r3.set;
      r4 = arg2;
      r1 = arg1;
      r1 = Reflect.apply(r5, r3, [r1, r4]);
      r1 = r3.size;
      r0 = r2[7];
      if (!(r1 <= r0)) {
        r1 = r3.keys;
        r2 = Reflect.apply(r1, r3, []);
        r1 = r2.next;
        r1 = Reflect.apply(r1, r2, []);
        r2 = r1.done;
        if (!(r2)) {
          r2 = r3.delete;
          r1 = r1.value;
          r1 = Reflect.apply(r2, r3, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F18245 · searchCachedBodies
  function make18245(env) {
    return H.capture(function searchCachedBodies(arg1) {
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

  // F18246 · _searchCachedBodies
  function make18246(env) {
    return H.capture(function _searchCachedBodies() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make28925(r4);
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

  // F18247 · get
  function make18247(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.MIN_BODY_QUERY_LENGTH;
    }, env);
  }

  // F28923
  function make28923(env) {
    return H.capture(function fn28923(arg1) {
      return arg1 !== "";
    }, env);
  }

  // F28924 · decode
  function make28924(env) {
    return H.capture(function decode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 20;
              r2 = arg1;
              r0 = globalThis;
              r1 = H.globalValue("decodeURIComponent");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              handler = -1;
              return r0;
            case 20:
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

  // F28925
  function make28925(env) {
    return H.capture(function fn28925(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make35076(scope));
    }, env);
  }

  // F35076 · ?anon_0_
  function make35076(env) {
    return H.capture(function fn35076(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, step;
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
              if (r0 === r4) { block = 1858; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 5;
              r17 = 6;
              r16 = 7;
              r15 = 4;
              r14 = 0;
              r13 = globalThis;
              r12 = void 0;
              r11 = "|";
              r10 = env.p;
              r9 = false;
              r8 = true;
              if (r19 === r7) { block = 1824; continue; }
            case 73:
              handler = 1737;
              r2 = r4;
              r1[10] = r4;
              r19 = r1[9];
              if (r14 === r19) { block = 1335; continue; }
              if (r5 === r19) { block = 1304; continue; }
              if (r4 === r19) { block = 953; continue; }
              if (r7 === r19) { block = 872; continue; }
              if (r15 === r19) { block = 170; continue; }
              if (r18 === r19) { block = 150; continue; }
              if (r17 === r19) { block = 144; continue; }
              r19 = r1[7];
              r6 = r19;
              r1[8] = r7;
              r20 = r1[3];
              H.close(r20, true);
              throw r19;
            case 144:
              handler = 1737;
              r1[8] = r14;
              block = 218; continue;
            case 150:
              handler = 1737;
              r19 = r1[7];
              r6 = r19;
              r1[8] = r14;
              r20 = r1[1];
              H.close(r20, true);
              throw r19;
            case 170:
              handler = 1737;
              if (r3 === r5) { block = 863; continue; }
              if (r3 === r4) { block = 840; continue; }
              r19 = r1[5];
              r19[7] = r0;
              r1[8] = r14;
              r19 = r19[6];
              r1[2] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[2] = r20;
              r1[1] = r19;
            case 218:
              handler = 1737;
              r20 = r1[2];
              r19 = r1[1];
              step = H.next(r19); if (step) { r20 = step.value; } else { r19 = r20 = void 0; };
              r1[1] = r19;
              if (r19 === r12) { block = 884; continue; }
              r19 = r1[5];
              r1[8] = r7;
              r19[8] = r20;
              r21 = r19[7];
              r20 = r19[8];
              r20 = r21[r20];
              r19[9] = r20;
              r19 = r19[9];
              if (!(typeof r19 === "string")) { block = 831; continue; }
              r19 = r1[5];
              r20 = r19[9];
              if (!r20) { block = 831; continue; }
              r20 = r1[6];
              r21 = r20[6];
              r20 = r19[8];
              r20 = Reflect.apply(r21, r12, [r20]);
              r19[10] = r20;
              r19 = r19[10];
              if (r19) { block = 329; continue; }
              r1[8] = r14;
              block = 218; continue;
            case 329:
              handler = 1737;
              r19 = r1[5];
              r19[11] = r12;
              r1[8] = r15;
              r22 = H.globalValue("JSON");
              r21 = r22.parse;
              r20 = r19[9];
              r20 = Reflect.apply(r21, r22, [r20]);
              r19[12] = r20;
              r19 = r19[10];
              r20 = r19.chunk;
              r19 = r1[5];
              r19 = r19[12];
              if (r20) { block = 393; continue; }
              r20 = r19.items;
              block = 396; continue;
            case 393:
              handler = 1737;
              r20 = r19;
            case 396:
              handler = 1737;
              r19 = r1[5];
              r19[11] = r20;
              r1[8] = r7;
              r21 = H.globalValue("Array");
              r20 = r21.isArray;
              r19 = r19[11];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 440; continue; }
              r1[8] = r14;
              block = 218; continue;
            case 440:
              handler = 1737;
              r19 = r1[5];
              r19[13] = r14;
              r20 = "";
              r19[14] = r20;
              r19 = r19[11];
              r1[4] = r19;
              r20 = r19;
              r19 = H.begin(r20);
              r1[4] = r20;
              r1[3] = r19;
            case 478:
              handler = 1737;
              r20 = r1[4];
              r19 = r1[3];
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r1[3] = r19;
              if (r19 === r12) { block = 658; continue; }
              r19 = r1[5];
              r20 = r1[6];
              r1[8] = r18;
              r19[15] = r21;
              r21 = r20[5];
              r20 = r19[15];
              r20 = Reflect.apply(r21, r12, [r20]);
              r19[16] = r20;
              r19 = r19[16];
              if (!r19) { block = 575; continue; }
              r19 = r1[5];
              r21 = r19[16];
              r20 = r21.toLowerCase;
              r21 = Reflect.apply(r20, r21, []);
              r20 = r21.includes;
              r19 = r19[0];
              r19 = Reflect.apply(r20, r21, [r19]);
              if (r19) { block = 581; continue; }
            case 575:
              handler = 1737;
              r1[8] = r7;
              block = 478; continue;
            case 581:
              handler = 1737;
              r20 = r1[5];
              r19 = r20[13];
              r19 = r19 + r5;
              r20[13] = r19;
              r19 = r20[14];
              if (r19) { block = 649; continue; }
              r19 = r1[6];
              r21 = r19[0];
              r19 = r19[1];
              r19 = r19[0];
              r19 = Reflect.apply(r21, r12, [r19]);
              r22 = r19.snippetAround;
              r21 = r20[16];
              r19 = r20[0];
              r19 = Reflect.apply(r22, r12, [r21, r19]);
              r20[14] = r19;
            case 649:
              handler = 1737;
              r1[8] = r7;
              block = 478; continue;
            case 658:
              handler = 1737;
              r19 = r1[5];
              r20 = r19[13];
              if (r20 === r14) { block = 822; continue; }
              r22 = r19[2];
              r21 = r22.get;
              r20 = r19[10];
              r20 = r20.sessionId;
              r20 = Reflect.apply(r21, r22, [r20]);
              r19[17] = r20;
              r20 = r19[17];
              r19 = r1[5];
              if (r20) { block = 759; continue; }
              r23 = r19[2];
              r22 = r23.set;
              r20 = r19[10];
              r21 = r20.sessionId;
              r20 = {count: null, snippet: null};
              r24 = r19[13];
              r20.count = r24;
              r24 = r19[14];
              r20.snippet = r24;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              block = 813; continue;
            case 759:
              handler = 1737;
              r21 = r19[17];
              r22 = r21.count;
              r20 = r19[13];
              r20 = r22 + r20;
              r21.count = r20;
              r19 = r19[17];
              r19 = r19.snippet;
              if (r19) { block = 813; continue; }
              r19 = r1[5];
              r20 = r19[17];
              r19 = r19[14];
              r20.snippet = r19;
            case 813:
              handler = 1737;
              r1[8] = r14;
              block = 218; continue;
            case 822:
              handler = 1737;
              r1[8] = r14;
              block = 218; continue;
            case 831:
              handler = 1737;
              r1[8] = r14;
              block = 218; continue;
            case 840:
              handler = 1737;
              r1[8] = r14;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 863:
              handler = 1737;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 872:
              handler = 1737;
              r19 = r1[5];
              r1[8] = r14;
              r19[4] = r8;
            case 884:
              handler = 1737;
              r20 = r1[5];
              r19 = r1[6];
              r21 = r20[5];
              r22 = r19[0];
              r19 = r19[1];
              r19 = r19[4];
              r19 = Reflect.apply(r22, r12, [r19]);
              r19 = r19.BYTES_BATCH;
              r19 = r21 + r19;
              r20[5] = r19;
              r19 = r1[5];
              r20 = r19[5];
              r19 = r19[3];
              r19 = r19.length;
              if (r20 < r19) { block = 1116; continue; }
              block = 1056; continue;
            case 953:
              handler = 1737;
              if (r3 === r5) { block = 1295; continue; }
              if (r3 === r4) { block = 1272; continue; }
              r20 = r1[5];
              r21 = r0.filter;
              r19 = r20.p;
              r19 = make37844(r19);
              r21 = Reflect.apply(r21, r0, [r19]);
              r19 = r21.sort;
              r19 = Reflect.apply(r19, r21, []);
              r20[3] = r19;
              r1[8] = r14;
              r19 = r1[5];
              r19 = r19[3];
              r19 = r19.length;
              if (r19 === r14) { block = 1245; continue; }
              r19 = r1[5];
              r19[4] = r9;
              r19[5] = r14;
              r20 = r19[5];
              r19 = r19[3];
              r19 = r19.length;
              if (r20 < r19) { block = 1116; continue; }
            case 1056:
              handler = 1737;
              r19 = r1[5];
              r20 = r19[4];
              if (r20) { block = 1089; continue; }
              r20 = r1[6];
              r21 = r20[9];
              r20 = r19[1];
              r19 = r19[2];
              r19 = Reflect.apply(r21, r12, [r20, r19]);
            case 1089:
              handler = 1737;
              r19 = r1[5];
              r20 = r19[2];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1116:
              handler = 1737;
              r19 = r1[5];
              r20 = r1[6];
              r23 = r19[3];
              r22 = r23.slice;
              r21 = r19[5];
              r24 = r19[5];
              r25 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r25, r12, [r20]);
              r20 = r20.BYTES_BATCH;
              r20 = r24 + r20;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r19[6] = r20;
              r19[7] = r12;
              r19 = r1[5];
              r20 = r1[6];
              r1[8] = r4;
              r20 = r20[3];
              r21 = r20.default;
              r20 = r21.getMany;
              r19 = r19[6];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[9] = r15;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 1245:
              handler = 1737;
              r19 = r1[5];
              r20 = r19[2];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1272:
              handler = 1737;
              r1[8] = r14;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1295:
              handler = 1737;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1304:
              handler = 1737;
              r19 = r1[5];
              r1[8] = r14;
              r20 = r19[2];
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1335:
              handler = 1737;
              if (r3 === r5) { block = 1728; continue; }
              if (r3 === r4) { block = 1709; continue; }
              r1[6] = r10;
              r23 = H.scope(r10);
              r1[5] = r23;
              r20 = r1[0];
              r23[0] = r12;
              r23[1] = r12;
              r23[2] = r12;
              r23[3] = r12;
              r23[4] = r12;
              r23[5] = r12;
              r23[6] = r12;
              r23[7] = r12;
              r23[8] = r12;
              r23[9] = r12;
              r23[10] = r12;
              r23[11] = r12;
              r23[12] = r12;
              r23[13] = r12;
              r23[14] = r12;
              r23[15] = r12;
              r23[16] = r12;
              r23[17] = r12;
              r19 = r20.trim;
              r20 = Reflect.apply(r19, r20, []);
              r19 = r20.toLowerCase;
              r20 = Reflect.apply(r19, r20, []);
              r23[0] = r20;
              r21 = r20.length;
              r22 = r10[0];
              r19 = r10[1];
              r19 = r19[0];
              r19 = Reflect.apply(r22, r12, [r19]);
              r19 = r19.MIN_BODY_QUERY_LENGTH;
              if (r21 < r19) { block = 1669; continue; }
              r21 = r10[0];
              r19 = r10[1];
              r19 = r19[6];
              r19 = Reflect.apply(r21, r12, [r19]);
              r19 = r19.conversationCacheRevision;
              r19 = Reflect.apply(r19, r12, []);
              r19 = r19 + r11;
              r21 = r19 + r20;
              r23[1] = r21;
              r20 = r10[8];
              r19 = r20.get;
              r21 = Reflect.apply(r19, r20, [r21]);
              r19 = H.globalValue("Map");
              r20 = void 0;
              if (r21) { block = 1636; continue; }
              r28 = r20;
              r22 = Reflect.construct(r19, []);
              r22 = H.isObject(r22) ? r22 : r20;
              r23[2] = r22;
              r22 = [];
              r23[3] = r22;
              r1[8] = r5;
              r22 = r10[3];
              r23 = r22.default;
              r22 = r23.getAllKeys;
              r23 = Reflect.apply(r22, r23, []);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1636:
              handler = 1737;
              r28 = r20;
              r27 = r21;
              r19 = Reflect.construct(r19, [r27]);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r20 = H.isObject(r19) ? r19 : r20;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1669:
              handler = 1737;
              r19 = H.globalValue("Map");
              r20 = void 0;
              r28 = r20;
              r19 = Reflect.construct(r19, []);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r20 = H.isObject(r19) ? r19 : r20;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 1709:
              handler = 1737;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 1728:
              handler = 1737;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1737:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[7] = r19;
              r19 = r1[8];
              if (r14 === r19) { block = 1815; continue; }
              if (r5 === r19) { block = 1806; continue; }
              if (r4 === r19) { block = 1797; continue; }
              if (r7 === r19) { block = 1788; continue; }
              if (r15 === r19) { block = 1779; continue; }
              r1[9] = r16;
              block = 73; continue;
            case 1779:
              handler = -1;
              r1[9] = r17;
              block = 73; continue;
            case 1788:
              handler = -1;
              r1[9] = r18;
              block = 73; continue;
            case 1797:
              handler = -1;
              r1[9] = r7;
              block = 73; continue;
            case 1806:
              handler = -1;
              r1[9] = r5;
              block = 73; continue;
            case 1815:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1824:
              handler = -1;
              if (r3 === r5) { block = 1856; continue; }
              if (r3 === r4) { block = 1844; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1844:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1856:
              handler = -1;
              throw r0;
            case 1858:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37844
  function make37844(env) {
    return H.capture(function fn37844(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[4];
      return Reflect.apply(get_startsWith, arg1, [value]);
    }, env);
  }

  return make2762(void 0);
};
