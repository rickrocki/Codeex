// Metro 1546 · AdaptiveImage
module.exports = function(H) {
  // F1547
  function make1547(env) {
    return H.capture(function module1546(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11211(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      scope[4] = imported4;
      scope[5] = 300000;
      scope[6] = 30000;
      scope[7] = 256;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[8] = value8;
      const global_Map2 = H.globalValue("Map");
      const value9 = Reflect.construct(global_Map2, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[9] = value10;
      return void 0;
    }, env);
  }

  // F11211 · AdaptiveImage
  function make11211(env) {
    return H.capture(function AdaptiveImage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r15 = arg1;
            r13 = r6[0];
            r5 = r6[1];
            r7 = r5[5];
            r2 = void 0;
            r7 = Reflect.apply(r13, r2, [r7]);
            r7 = r7.c;
            r0 = 23;
            r7 = Reflect.apply(r7, r2, [r0]);
            r8 = r7[0];
            if (!(r8 === r15)) { block = 60; continue; }
            r9 = r7[1];
            r10 = r7[2];
            r8 = r7[3];
            block = 128; continue;
          case 60:
            r12 = r15.source;
            r14 = r15.style;
            r23 = {};
            r1 = null;
            r21 = Object.setPrototypeOf({source: 0, style: 0}, r1);
            r22 = r15;
            r11 = H.spread(r23, r22, r21);
            r0 = 0;
            r7[r0] = r15;
            r0 = 1;
            r7[r0] = r11;
            r0 = 2;
            r7[r0] = r12;
            r0 = 3;
            r7[r0] = r14;
            r8 = r14;
            r10 = r12;
            r9 = r11;
          case 128:
            r16 = H.scope(env);
            r11 = r7[4];
            if (!(r11 === r10)) { block = 156; continue; }
            r18 = r7[5];
            r16[0] = r18;
            r19 = r7[6];
            block = 281; continue;
          case 156:
            r12 = "";
            r11 = r12;
            if (!r10) { block = 215; continue; }
            r11 = r12;
            if (!(typeof r10 === "object")) { block = 215; continue; }
            r14 = "uri";
            r1 = r14 in r10;
            r11 = r12;
            if (!r1) { block = 215; continue; }
            r15 = r10.uri;
            r14 = r12;
            if (!(typeof r15 === "string")) { block = 212; continue; }
            r14 = r10.uri;
          case 212:
            r11 = r14;
          case 215:
            r16[0] = r11;
            r1 = r11 !== r12;
            if (!r1) { block = 254; continue; }
            r12 = r5[4];
            r12 = Reflect.apply(r13, r2, [r12]);
            r12 = r12.classifyAddress;
            r14 = Reflect.apply(r12, r2, [r11]);
            r12 = "local";
            r1 = r14 === r12;
          case 254:
            r0 = 4;
            r7[r0] = r10;
            r0 = 5;
            r7[r0] = r11;
            r0 = 6;
            r7[r0] = r1;
            r19 = r1;
            r18 = r11;
          case 281:
            r16[1] = r19;
            r12 = r6[2];
            r11 = r12.useState;
            r1 = null;
            r14 = Reflect.apply(r11, r2, [r1]);
            r17 = r14;
            r11 = H.begin(r17);
            r14 = r17;
            step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
            r15 = r11;
            r3 = r15 === r2;
            r15 = void 0;
            if (r3) { block = 329; continue; }
            r15 = r14;
          case 329:
            r14 = void 0;
            if (r3) { block = 359; continue; }
            step = H.next(r11); if (step) { r17 = step.value; } else { r11 = r17 = void 0; };
            r20 = r11;
            r4 = r20 === r2;
            r14 = void 0;
            r3 = r4;
            if (r4) { block = 359; continue; }
            r14 = r17;
            r3 = r4;
          case 359:
            r16[2] = r14;
            if (r3) { block = 369; continue; }
            H.close(r11, false);
          case 369:
            r11 = r18;
            if (!r19) { block = 399; continue; }
            r14 = null;
            if (!r15) { block = 396; continue; }
            r17 = r15.uri;
            r14 = null;
            if (!(r17 === r18)) { block = 396; continue; }
            r14 = r15.url;
          case 396:
            r11 = r14;
          case 399:
            r14 = r7[7];
            if (!(r14 === r19)) { block = 425; continue; }
            r14 = r7[8];
            if (!(r14 === r18)) { block = 425; continue; }
            r15 = r7[9];
            r14 = r7[10];
            block = 476; continue;
          case 425:
            r16 = make23053(r16);
            r17 = [];
            r17[0] = r19;
            r17[1] = r18;
            r0 = 7;
            r7[r0] = r19;
            r0 = 8;
            r7[r0] = r18;
            r0 = 9;
            r7[r0] = r16;
            r0 = 10;
            r7[r0] = r17;
            r14 = r17;
            r15 = r16;
          case 476:
            r12 = r12.useEffect;
            r12 = Reflect.apply(r12, r2, [r15, r14]);
            if (r11 === r1) { block = 760; continue; }
            r12 = r7[14];
            if (!(r12 === r11)) { block = 508; continue; }
            r12 = r7[15];
            block = 550; continue;
          case 508:
            r5 = r5[6];
            r5 = Reflect.apply(r13, r2, [r5]);
            r13 = r5.imageSourceUri;
            r5 = "android";
            r5 = Reflect.apply(r13, r2, [r11, r5]);
            r0 = 14;
            r7[r0] = r11;
            r0 = 15;
            r7[r0] = r5;
            r12 = r5;
          case 550:
            r5 = r7[16];
            if (!(r5 === r12)) { block = 572; continue; }
            r5 = r7[17];
            if (!(r5 === r10)) { block = 572; continue; }
            r11 = r7[18];
            block = 648; continue;
          case 572:
            r5 = r10;
            if (!r10) { block = 624; continue; }
            r5 = r10;
            if (!(typeof r10 === "object")) { block = 624; continue; }
            r13 = "uri";
            r1 = r13 in r10;
            r5 = r10;
            if (!r1) { block = 624; continue; }
            r13 = {};
            r23 = r13;
            r22 = r10;
            r14 = H.spread(r23, r22);
            H.own(r13, "uri", r12);
            r5 = r13;
          case 624:
            r0 = 16;
            r7[r0] = r12;
            r0 = 17;
            r7[r0] = r10;
            r0 = 18;
            r7[r0] = r5;
            r11 = r5;
          case 648:
            r5 = r7[19];
            if (!(r5 === r11)) { block = 678; continue; }
            r5 = r7[20];
            if (!(r5 === r9)) { block = 678; continue; }
            r5 = r7[21];
            if (!(r5 === r8)) { block = 678; continue; }
            r5 = r7[22];
            block = 758; continue;
          case 678:
            r10 = r6[4];
            r13 = r10.jsx;
            r10 = r6[3];
            r12 = r10.Image;
            r10 = {};
            r23 = r10;
            r22 = r9;
            r14 = H.spread(r23, r22);
            H.own(r10, "source", r11);
            H.own(r10, "style", r8);
            r10 = Reflect.apply(r13, r2, [r12, r10]);
            r0 = 19;
            r7[r0] = r11;
            r0 = 20;
            r7[r0] = r9;
            r0 = 21;
            r7[r0] = r8;
            r0 = 22;
            r7[r0] = r10;
            r5 = r10;
          case 758:
            return r5;
          case 760:
            r10 = r7[11];
            r5 = r9.pointerEvents;
            if (!(r10 === r5)) { block = 787; continue; }
            r5 = r7[12];
            if (!(r5 === r8)) { block = 787; continue; }
            r5 = r7[13];
            block = 859; continue;
          case 787:
            r10 = r6[4];
            r11 = r10.jsx;
            r6 = r6[3];
            r10 = r6.View;
            r6 = {style: null, pointerEvents: null};
            r6.style = r8;
            r12 = r9.pointerEvents;
            r6.pointerEvents = r12;
            r6 = Reflect.apply(r11, r2, [r10, r6]);
            r9 = r9.pointerEvents;
            r0 = 11;
            r7[r0] = r9;
            r0 = 12;
            r7[r0] = r8;
            r0 = 13;
            r7[r0] = r6;
            r5 = r6;
          case 859:
            return r5;
        }
      }
    }, env);
  }

  // F23050
  function make23050(env) {
    return H.capture(function fn23050(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.kind;
            r2 = "direct";
            r0 = r3 === r2;
            if (r0) { block = 32; continue; }
            r3 = r4.kind;
            r2 = "tunnel";
            r0 = r3 === r2;
          case 32:
            r3 = env;
            if (r0) { block = 44; continue; }
            r2 = r3[0];
            block = 49; continue;
          case 44:
            r2 = r4.url;
          case 49:
            r4 = env.p;
            r7 = r3[0];
            r3 = r4[8];
            r6 = r3.set;
            r5 = {url: null, at: null, ttl: null};
            r5.url = r2;
            r8 = globalThis;
            r9 = H.globalValue("Date");
            r8 = r9.now;
            r8 = Reflect.apply(r8, r9, []);
            r5.at = r8;
            if (r0) { block = 109; continue; }
            r0 = r4[6];
            block = 113; continue;
          case 109:
            r0 = r4[5];
          case 113:
            r5.ttl = r0;
            r5 = Reflect.apply(r6, r3, [r7, r5]);
            r3 = r3.size;
            r0 = r4[7];
            r1 = void 0;
            if (!(r3 > r0)) { block = 192; continue; }
          case 138:
            r3 = r4[8];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r1) { block = 192; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r0 = r4[7];
            if (r3 > r0) { block = 138; continue; }
          case 192:
            return r2;
        }
      }
    }, env);
  }

  // F23051
  function make23051(env) {
    return H.capture(function fn23051() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env.p;
            r2 = env;
            r2 = r2[0];
            r3 = r4[8];
            r6 = r3.set;
            r5 = {url: null, at: null, ttl: null};
            r5.url = r2;
            r7 = globalThis;
            r8 = H.globalValue("Date");
            r7 = r8.now;
            r7 = Reflect.apply(r7, r8, []);
            r5.at = r7;
            r0 = r4[6];
            r5.ttl = r0;
            r5 = Reflect.apply(r6, r3, [r2, r5]);
            r3 = r3.size;
            r0 = r4[7];
            r1 = void 0;
            if (!(r3 > r0)) { block = 137; continue; }
          case 83:
            r3 = r4[8];
            r5 = r3.keys;
            r6 = Reflect.apply(r5, r3, []);
            r5 = r6.next;
            r5 = Reflect.apply(r5, r6, []);
            r6 = r5.value;
            if (r6 === r1) { block = 137; continue; }
            r5 = r3.delete;
            r5 = Reflect.apply(r5, r3, [r6]);
            r3 = r3.size;
            r0 = r4[7];
            if (r3 > r0) { block = 83; continue; }
          case 137:
            return r2;
        }
      }
    }, env);
  }

  // F23052
  function make23052(env) {
    return H.capture(function fn23052() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F23053 · t2
  function make23053(env) {
    return H.capture(function t2() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = r2[1];
            if (r1) { block = 14; continue; }
            r0 = void 0;
            return r0;
          case 14:
            r1 = H.scope(env);
            r0 = true;
            r1[0] = r0;
            r4 = env.p;
            r5 = r2[0];
            r6 = H.scope(r4);
            r6[0] = r5;
            r9 = r4[0];
            r7 = r4[1];
            r2 = r7[4];
            r0 = void 0;
            r2 = Reflect.apply(r9, r0, [r2]);
            r2 = r2.classifyAddress;
            r3 = Reflect.apply(r2, r0, [r5]);
            r2 = "local";
            if (!(r3 === r2)) { block = 260; continue; }
            r3 = r4[8];
            r2 = r3.get;
            r2 = Reflect.apply(r2, r3, [r5]);
            if (!r2) { block = 135; continue; }
            r8 = r2.at;
            r3 = r2.ttl;
            r10 = r8 + r3;
            r3 = globalThis;
            r11 = H.globalValue("Date");
            r8 = r11.now;
            r8 = Reflect.apply(r8, r11, []);
            if (r10 > r8) { block = 237; continue; }
          case 135:
            r8 = r4[9];
            r4 = r8.get;
            r4 = Reflect.apply(r4, r8, [r5]);
            if (r4) { block = 278; continue; }
            r7 = r7[4];
            r7 = Reflect.apply(r9, r0, [r7]);
            r7 = r7.resolveLocalAddress;
            r10 = Reflect.apply(r7, r0, [r5]);
            r9 = r10.then;
            r7 = make23050(r6);
            r10 = Reflect.apply(r9, r10, [r7]);
            r9 = r10.catch;
            r7 = make23051(r6);
            r9 = Reflect.apply(r9, r10, [r7]);
            r7 = r9.finally;
            r6 = make23052(r6);
            r6 = Reflect.apply(r7, r9, [r6]);
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r5, r6]);
            r4 = r6;
            block = 278; continue;
          case 237:
            r6 = H.globalValue("Promise");
            r3 = r6.resolve;
            r2 = r2.url;
            r4 = Reflect.apply(r3, r6, [r2]);
            block = 278; continue;
          case 260:
            r2 = globalThis;
            r3 = H.globalValue("Promise");
            r2 = r3.resolve;
            r4 = Reflect.apply(r2, r3, [r5]);
          case 278:
            r3 = r4.then;
            r2 = make31962(r1);
            r2 = Reflect.apply(r3, r4, [r2]);
            r1 = make31963(r1);
            return r1;
        }
      }
    }, env);
  }

  // F31962
  function make31962(env) {
    return H.capture(function fn31962(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r0 = r1[0];
      if (r0) {
        r3 = arg1;
        r4 = env.p;
        r2 = r4[2];
        r1 = {uri: null, url: null};
        r4 = r4[0];
        r1.uri = r4;
        r1.url = r3;
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F31963
  function make31963(env) {
    return H.capture(function fn31963() {
      env[0] = false;
      return void 0;
    }, env);
  }

  return make1547(void 0);
};
