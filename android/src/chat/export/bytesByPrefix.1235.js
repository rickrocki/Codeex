// Metro 1235 · bytesByPrefix
module.exports = function(H) {
  // F1236
  function make1236(env) {
    return H.capture(function module1235(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[6] = make9481(scope);
      scope[7] = make9483(void 0);
      scope[9] = make9485(scope);
      scope[10] = make9488(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.BYTES_BATCH = void 0;
      exports.bytesByPrefix = make9484(scope);
      exports.enqueueWrite = make9482(scope);
      exports.identitySegment = make9479(scope);
      exports.isRecord = make9480(void 0);
      exports.removeByKey = make9486(scope);
      exports.removeByPrefix = make9487(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[2] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[3] = value11;
      const global_Map3 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map3, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[4] = value13;
      const global_Set = H.globalValue("Set");
      const value14 = Reflect.construct(global_Set, []);
      const value15 = H.isObject(value14) ? value14 : void 0;
      scope[5] = value15;
      exports.BYTES_BATCH = 8;
      scope[8] = 8;
      return void 0;
    }, env);
  }

  // F9479 · identitySegment
  function make9479(env) {
    return H.capture(function identitySegment(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = arg1;
      r6 = r4.deviceId;
      r2 = null;
      r3 = r6 == r2;
      r1 = void 0;
      r10 = void 0;
      if (!(r3)) {
        r5 = r6.trim;
        r10 = Reflect.apply(r5, r6, []);
      }
      if (!(r10)) {
        r10 = "legacy-device";
      }
      r5 = r4.instanceId;
      r2 = r5 == r2;
      r6 = void 0;
      if (!(r2)) {
        r4 = r5.trim;
        r6 = Reflect.apply(r4, r5, []);
      }
      if (!(r6)) {
        r6 = "legacy-instance";
      }
      r4 = env;
      r5 = globalThis;
      r7 = H.globalValue("HermesInternal");
      r9 = r7.concat;
      r8 = "\u0001";
      r7 = "";
      r8 = Reflect.apply(r9, r7, [r10, r8, r6]);
      r7 = r4[2];
      r4 = r7.get;
      r4 = Reflect.apply(r4, r7, [r8]);
      r9 = r6;
      if (!(!(r4 === r1))) {
        r6 = H.globalValue("encodeURIComponent");
        r10 = Reflect.apply(r6, r1, [r10]);
        r6 = "/";
        r6 = r10 + r6;
        r5 = H.globalValue("encodeURIComponent");
        r5 = Reflect.apply(r5, r1, [r9]);
        r5 = r6 + r5;
        r6 = r7.size;
        r0 = 64;
        if (!(!(r6 >= r0))) {
          r6 = r7.clear;
          r6 = Reflect.apply(r6, r7, []);
        }
        r6 = r7.set;
        r6 = Reflect.apply(r6, r7, [r8, r5]);
        return r5;
      }
      return r4;
    }, env);
  }

  // F9480 · isRecord
  function make9480(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r2 = globalThis;
      r1 = H.globalValue("Boolean");
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4]);
      if (r1) {
        r1 = typeof r4 === "object";
      }
      if (r1) {
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F9481 · generationOf
  function make9481(env) {
    return H.capture(function generationOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[4];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = 0;
      }
      return r1;
    }, env);
  }

  // F9482 · enqueueWrite
  function make9482(env) {
    return H.capture(function enqueueWrite(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r6 = arg1;
      r3 = r4[4];
      r2 = r3.get;
      r5 = Reflect.apply(r2, r3, [r6]);
      if (!(r5)) {
        r5 = 0;
      }
      r2 = arg2;
      r3 = H.scope(env);
      r3[0] = r6;
      r3[1] = r5;
      r3[2] = r2;
      r7 = r4[3];
      r2 = r7.get;
      r8 = Reflect.apply(r2, r7, [r6]);
      if (!(r8)) {
        r2 = globalThis;
        r5 = H.globalValue("Promise");
        r2 = r5.resolve;
        r8 = Reflect.apply(r2, r5, []);
      }
      r5 = r8.catch;
      r1 = void 0;
      r2 = make22009(r1);
      r8 = Reflect.apply(r5, r8, [r2]);
      r5 = r8.then;
      r2 = r4[0];
      r9 = r2.default;
      r2 = make22010(r3);
      r2 = Reflect.apply(r9, r1, [r2]);
      r8 = Reflect.apply(r5, r8, [r2]);
      r5 = r8.catch;
      r2 = make22011(r1);
      r2 = Reflect.apply(r5, r8, [r2]);
      r3[3] = r2;
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r6, r2]);
      r5 = r4[5];
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r6]);
      r4 = r2.then;
      r3 = make22012(r3);
      r3 = Reflect.apply(r4, r2, [r3]);
      return r2;
    }, env);
  }

  // F9483 · utf8Bytes
  function make9483(env) {
    return H.capture(function utf8Bytes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = arg1;
            r18 = r19.length;
            r8 = 0;
            r17 = r8 < r18;
            r6 = 1;
            r9 = 2;
            r10 = 4;
            r11 = 3;
            r12 = 56319;
            r13 = 55296;
            r14 = 2048;
            r15 = 128;
            r2 = 0;
            r3 = 0;
            if (!r17) { block = 153; continue; }
          case 54:
            r18 = r19.charCodeAt;
            r18 = Reflect.apply(r18, r19, [r2]);
            r4 = r2;
            r5 = r3;
            if (r18 < r15) { block = 127; continue; }
            if (r18 < r14) { block = 118; continue; }
            if (!(r18 >= r13)) { block = 100; continue; }
            if (!(r18 <= r12)) { block = 100; continue; }
            r7 = r4 + r6;
            r18 = r19.length;
            if (r7 < r18) { block = 109; continue; }
          case 100:
            r0 = r5 + r11;
            r1 = r4;
            block = 134; continue;
          case 109:
            r0 = r5 + r10;
            r1 = r7;
            block = 134; continue;
          case 118:
            r0 = r5 + r9;
            r1 = r4;
            block = 134; continue;
          case 127:
            r0 = r5 + r6;
            r1 = r4;
          case 134:
            r2 = r1 + r6;
            r18 = r19.length;
            r3 = r0;
            r8 = r3;
            if (r2 < r18) { block = 54; continue; }
          case 153:
            return r8;
        }
      }
    }, env);
  }

  // F9484 · bytesByPrefix
  function make9484(env) {
    return H.capture(function bytesByPrefix(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F9485 · _bytesByPrefix
  function make9485(env) {
    return H.capture(function _bytesByPrefix() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22013(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F9486 · removeByKey
  function make9486(env) {
    return H.capture(function removeByKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r2 = H.scope(env);
      r6 = arg1;
      r2[0] = r6;
      r7 = r4[4];
      r3 = r7.get;
      r3 = Reflect.apply(r3, r7, [r6]);
      if (!(r3)) {
        r3 = 0;
      }
      r0 = 1;
      r5 = r3 + r0;
      r3 = r7.set;
      r3 = Reflect.apply(r3, r7, [r6, r5]);
      r3 = H.scope(env);
      r3[0] = r6;
      r3[1] = r5;
      r2 = make22014(r2);
      r3[2] = r2;
      r1 = void 0;
      r3[3] = r1;
      r7 = r4[3];
      r2 = r7.get;
      r8 = Reflect.apply(r2, r7, [r6]);
      if (!(r8)) {
        r2 = globalThis;
        r5 = H.globalValue("Promise");
        r2 = r5.resolve;
        r8 = Reflect.apply(r2, r5, []);
      }
      r5 = r8.catch;
      r2 = make22009(r1);
      r8 = Reflect.apply(r5, r8, [r2]);
      r5 = r8.then;
      r2 = r4[0];
      r9 = r2.default;
      r2 = make22010(r3);
      r2 = Reflect.apply(r9, r1, [r2]);
      r8 = Reflect.apply(r5, r8, [r2]);
      r5 = r8.catch;
      r2 = make22011(r1);
      r2 = Reflect.apply(r5, r8, [r2]);
      r3[3] = r2;
      r5 = r7.set;
      r5 = Reflect.apply(r5, r7, [r6, r2]);
      r5 = r4[5];
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r6]);
      r4 = r2.then;
      r3 = make22012(r3);
      r3 = Reflect.apply(r4, r2, [r3]);
      return r2;
    }, env);
  }

  // F9487 · removeByPrefix
  function make9487(env) {
    return H.capture(function removeByPrefix(arg1) {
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

  // F9488 · _removeByPrefix
  function make9488(env) {
    return H.capture(function _removeByPrefix() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22015(r4);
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

  // F22009
  function make22009(env) {
    return H.capture(function fn22009() {
      return void 0;
    }, env);
  }

  // F22010
  function make22010(env) {
    return H.capture(function fn22010() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      return H.generator(make31428(scope));
    }, env);
  }

  // F22011
  function make22011(env) {
    return H.capture(function fn22011() {
      return void 0;
    }, env);
  }

  // F22012
  function make22012(env) {
    return H.capture(function fn22012() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = env.p;
      r4 = r1[3];
      r5 = r4.get;
      r3 = r2[0];
      r5 = Reflect.apply(r5, r4, [r3]);
      r2 = r2[3];
      if (!(!(r5 === r2))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
        r2 = r1[5];
        r1 = r2.delete;
        r1 = Reflect.apply(r1, r2, [r3]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22013
  function make22013(env) {
    return H.capture(function fn22013(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make31429(scope));
    }, env);
  }

  // F22014
  function make22014(env) {
    return H.capture(function fn22014() {
      const get_p = env.p;
      const value = get_p[1];
      const get_default = value.default;
      const get_removeItem = get_default.removeItem;
      const value2 = env[0];
      return Reflect.apply(get_removeItem, get_default, [value2]);
    }, env);
  }

  // F22015
  function make22015(env) {
    return H.capture(function fn22015(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make31430(scope));
    }, env);
  }

  // F31428 · ?anon_0_
  function make31428(env) {
    return H.capture(function fn31428() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 285; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 248; continue; }
              handler = 237;
              r2 = r4;
              r1[0] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 114:
              handler = 237;
              r5 = 1;
              if (r3 === r5) { block = 228; continue; }
              if (r3 === r4) { block = 209; continue; }
              r7 = env.p;
              r10 = r7[1];
              r8 = r7.p;
              r11 = r8[6];
              r9 = r7[0];
              r8 = void 0;
              r9 = Reflect.apply(r11, r8, [r9]);
              if (!(r10 === r9)) { block = 190; continue; }
              r7 = r7[2];
              r7 = Reflect.apply(r7, r8, []);
              r1[1] = r5;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 190:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 209:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 228:
              handler = 237;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 237:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 248:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 283; continue; }
              if (r3 === r4) { block = 271; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 271:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 283:
              handler = -1;
              throw r0;
            case 285:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r12 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r12);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31429 · ?anon_0_
  function make31429(env) {
    return H.capture(function fn31429(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 1282; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 4;
              r13 = 6;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = 5;
              r8 = globalThis;
              if (r15 === r7) { block = 1248; continue; }
            case 60:
              handler = 1187;
              r2 = r4;
              r1[10] = r4;
              r15 = r1[9];
              if (r12 === r15) { block = 1028; continue; }
              if (r5 === r15) { block = 1005; continue; }
              if (r4 === r15) { block = 612; continue; }
              if (r7 === r15) { block = 402; continue; }
              if (r14 === r15) { block = 382; continue; }
              if (r9 === r15) { block = 130; continue; }
              r15 = r1[7];
              r6 = r15;
              r1[8] = r5;
              r16 = r1[3];
              H.close(r16, true);
              throw r15;
            case 130:
              handler = 1187;
              if (r3 === r5) { block = 373; continue; }
              if (r3 === r4) { block = 350; continue; }
              r15 = r1[5];
              r15[9] = r0;
              r15[10] = r12;
              r15 = r15[7];
              r1[4] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[4] = r16;
              r1[3] = r15;
            case 178:
              handler = 1187;
              r16 = r1[4];
              r15 = r1[3];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[3] = r15;
              if (r15 === r10) { block = 277; continue; }
              r15 = r1[5];
              r1[8] = r7;
              r15[11] = r16;
              r17 = r15[9];
              r16 = r15[11];
              r16 = r17[r16];
              r15[12] = r16;
              r15 = r15[12];
              if (!(typeof r15 === "string")) { block = 271; continue; }
              r16 = r1[5];
              r15 = r1[6];
              r17 = r16[10];
              r18 = r15[7];
              r15 = r16[12];
              r15 = Reflect.apply(r18, r10, [r15]);
              r15 = r17 + r15;
              r16[10] = r15;
            case 271:
              handler = 1187;
              r1[8] = r5;
              block = 178; continue;
            case 277:
              handler = 1187;
              r15 = r1[5];
              r17 = H.globalValue("Math");
              r16 = r17.round;
              r19 = r15[10];
              r18 = r15[7];
              r18 = r18.length;
              r18 = r19 / r18;
              r15 = r15[1];
              r15 = r15.length;
              r15 = r18 * r15;
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 350:
              handler = 1187;
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 373:
              handler = 1187;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 382:
              handler = 1187;
              r15 = r1[7];
              r6 = r15;
              r1[8] = r5;
              r16 = r1[1];
              H.close(r16, true);
              throw r15;
            case 402:
              handler = 1187;
              if (r3 === r5) { block = 603; continue; }
              if (r3 === r4) { block = 580; continue; }
              r15 = r1[5];
              r15[2] = r0;
              r15[3] = r12;
              r15 = r15[1];
              r1[2] = r15;
              r16 = r15;
              r15 = H.begin(r16);
              r1[2] = r16;
              r1[1] = r15;
            case 450:
              handler = 1187;
              r16 = r1[2];
              r15 = r1[1];
              step = H.next(r15); if (step) { r16 = step.value; } else { r15 = r16 = void 0; };
              r1[1] = r15;
              if (r15 === r10) { block = 549; continue; }
              r15 = r1[5];
              r1[8] = r4;
              r15[4] = r16;
              r17 = r15[2];
              r16 = r15[4];
              r16 = r17[r16];
              r15[5] = r16;
              r15 = r15[5];
              if (!(typeof r15 === "string")) { block = 543; continue; }
              r16 = r1[5];
              r15 = r1[6];
              r17 = r16[3];
              r18 = r15[7];
              r15 = r16[5];
              r15 = Reflect.apply(r18, r10, [r15]);
              r15 = r17 + r15;
              r16[3] = r15;
            case 543:
              handler = 1187;
              r1[8] = r5;
              block = 450; continue;
            case 549:
              handler = 1187;
              r15 = r1[5];
              r16 = r15[3];
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r16;
              return r15;
            case 580:
              handler = 1187;
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 603:
              handler = 1187;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 612:
              handler = 1187;
              if (r3 === r5) { block = 996; continue; }
              if (r3 === r4) { block = 973; continue; }
              r15 = r1[5];
              r17 = r0.filter;
              r16 = make36368(r15);
              r16 = Reflect.apply(r17, r0, [r16]);
              r15[1] = r16;
              r15 = r15[1];
              r15 = r15.length;
              if (r15 === r12) { block = 950; continue; }
              r16 = r1[5];
              r15 = r1[6];
              r16 = r16[1];
              r16 = r16.length;
              r15 = r15[8];
              if (r16 <= r15) { block = 891; continue; }
              r16 = r1[5];
              r15 = r1[6];
              r17 = r16[1];
              r18 = r17.length;
              r17 = r15[8];
              r17 = r18 / r17;
              r16[6] = r17;
              r17 = [];
              r16[7] = r17;
              r16[8] = r12;
              r16 = r16[8];
              r15 = r15[8];
              if (!(r16 < r15)) { block = 832; continue; }
            case 746:
              handler = 1187;
              r15 = r1[5];
              r17 = r15[7];
              r16 = r17.push;
              r18 = r15[1];
              r20 = H.globalValue("Math");
              r19 = r20.floor;
              r21 = r15[8];
              r15 = r15[6];
              r15 = r21 * r15;
              r15 = Reflect.apply(r19, r20, [r15]);
              r15 = r18[r15];
              r15 = Reflect.apply(r16, r17, [r15]);
              r16 = r1[5];
              r15 = r16[8];
              r15 = r15 + r5;
              r16[8] = r15;
              r15 = r1[6];
              r16 = r16[8];
              r15 = r15[8];
              if (r16 < r15) { block = 746; continue; }
            case 832:
              handler = 1187;
              r15 = r1[5];
              r16 = r1[6];
              r16 = r16[1];
              r17 = r16.default;
              r16 = r17.getMany;
              r15 = r15[7];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[9] = r9;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 891:
              handler = 1187;
              r15 = r1[5];
              r16 = r1[6];
              r16 = r16[1];
              r17 = r16.default;
              r16 = r17.getMany;
              r15 = r15[1];
              r16 = Reflect.apply(r16, r17, [r15]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 950:
              handler = 1187;
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: 0, done: true};
              return r15;
            case 973:
              handler = 1187;
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 996:
              handler = 1187;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1005:
              handler = 1187;
              r1[8] = r12;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: 0, done: true};
              return r15;
            case 1028:
              handler = 1187;
              if (r3 === r5) { block = 1178; continue; }
              if (r3 === r4) { block = 1159; continue; }
              r1[6] = r11;
              r15 = H.scope(null);
              r1[5] = r15;
              r16 = r1[0];
              r15[0] = r16;
              r15[1] = r10;
              r15[2] = r10;
              r15[3] = r10;
              r15[4] = r10;
              r15[5] = r10;
              r15[6] = r10;
              r15[7] = r10;
              r15[8] = r10;
              r15[9] = r10;
              r15[10] = r10;
              r15[11] = r10;
              r15[12] = r10;
              r1[8] = r5;
              r15 = r11[1];
              r16 = r15.default;
              r15 = r16.getAllKeys;
              r16 = Reflect.apply(r15, r16, []);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 1159:
              handler = 1187;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 1178:
              handler = 1187;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1187:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[7] = r15;
              r15 = r1[8];
              if (r12 === r15) { block = 1239; continue; }
              if (r5 === r15) { block = 1230; continue; }
              if (r4 === r15) { block = 1221; continue; }
              r1[9] = r13;
              block = 60; continue;
            case 1221:
              handler = -1;
              r1[9] = r14;
              block = 60; continue;
            case 1230:
              handler = -1;
              r1[9] = r5;
              block = 60; continue;
            case 1239:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1248:
              handler = -1;
              if (r3 === r5) { block = 1280; continue; }
              if (r3 === r4) { block = 1268; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1268:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1280:
              handler = -1;
              throw r0;
            case 1282:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31430 · ?anon_0_
  function make31430(env) {
    return H.capture(function fn31430(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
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
              if (r0 === r4) { block = 785; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r14 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = globalThis;
              r11 = 4;
              r10 = env.p;
              r9 = void 0;
              r8 = 5;
              if (r14 === r7) { block = 751; continue; }
            case 57:
              handler = 703;
              r2 = r4;
              r1[8] = r4;
              r14 = r1[7];
              if (r13 === r14) { block = 381; continue; }
              if (r5 === r14) { block = 361; continue; }
              if (r4 === r14) { block = 338; continue; }
              if (r7 === r14) { block = 295; continue; }
              if (r11 === r14) { block = 140; continue; }
              if (r3 === r5) { block = 131; continue; }
              if (!(r3 === r4)) { block = 195; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 131:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 140:
              handler = 703;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 263; continue; }
              r14 = r1[3];
              r14[1] = r0;
              r17 = r14[1];
              r16 = r17.filter;
              r15 = make36369(r14);
              r15 = Reflect.apply(r16, r17, [r15]);
              r14[2] = r15;
              r14 = r14[2];
              r14 = r14.length;
              if (r14 > r13) { block = 204; continue; }
            case 195:
              handler = 703;
              r1[6] = r13;
              block = 342; continue;
            case 204:
              handler = 703;
              r14 = r1[3];
              r15 = r1[4];
              r15 = r15[1];
              r16 = r15.default;
              r15 = r16.removeMany;
              r14 = r14[2];
              r15 = Reflect.apply(r15, r16, [r14]);
              r1[7] = r8;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 263:
              handler = 703;
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 286:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 295:
              handler = 703;
              if (r3 === r5) { block = 329; continue; }
              if (!(r3 === r4)) { block = 581; continue; }
              r1[6] = r13;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 329:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 338:
              handler = 703;
              r1[6] = r13;
            case 342:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: void 0, done: true};
              return r14;
            case 361:
              handler = 703;
              r14 = r1[5];
              r6 = r14;
              r1[6] = r13;
              r15 = r1[1];
              H.close(r15, true);
              throw r14;
            case 381:
              handler = 703;
              if (r3 === r5) { block = 694; continue; }
              if (r3 === r4) { block = 675; continue; }
              r1[4] = r10;
              r15 = H.scope(null);
              r1[3] = r15;
              r14 = r1[0];
              r15[0] = r14;
              r15[1] = r9;
              r15[2] = r9;
              r16 = [];
              r21 = r10[5];
              r15 = [];
              r22 = r15;
              r20 = 0;
              r17 = H.append(r22, r21, r20);
              r1[2] = r15;
              r17 = r15;
              r15 = H.begin(r17);
              r1[2] = r17;
              r1[1] = r15;
            case 464:
              handler = 703;
              r17 = r1[2];
              r15 = r1[1];
              step = H.next(r15); if (step) { r18 = step.value; } else { r15 = r18 = void 0; };
              r1[1] = r15;
              if (r15 === r9) { block = 568; continue; }
              r1[6] = r5;
              r15 = r18.startsWith;
              r15 = Reflect.apply(r15, r18, [r14]);
              if (r15) { block = 507; continue; }
              r1[6] = r13;
              block = 464; continue;
            case 507:
              handler = 703;
              r19 = r10[4];
              r17 = r19.set;
              r15 = r10[6];
              r15 = Reflect.apply(r15, r9, [r18]);
              r15 = r15 + r5;
              r15 = Reflect.apply(r17, r19, [r18, r15]);
              r17 = r10[3];
              r15 = r17.get;
              r17 = Reflect.apply(r15, r17, [r18]);
              if (!r17) { block = 562; continue; }
              r15 = r16.push;
              r15 = Reflect.apply(r15, r16, [r17]);
            case 562:
              handler = 703;
              r1[6] = r13;
              block = 464; continue;
            case 568:
              handler = 703;
              r1[6] = r4;
              r14 = r16.length;
              if (r14 > r13) { block = 631; continue; }
            case 581:
              handler = 703;
              r14 = r1[4];
              r14 = r14[1];
              r15 = r14.default;
              r14 = r15.getAllKeys;
              r15 = Reflect.apply(r14, r15, []);
              r1[7] = r11;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 631:
              handler = 703;
              r15 = H.globalValue("Promise");
              r14 = r15.all;
              r15 = Reflect.apply(r14, r15, [r16]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r14 = {value: null, done: false};
              r14.value = r15;
              return r14;
            case 675:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r14 = {value: null, done: true};
              r14.value = r0;
              return r14;
            case 694:
              handler = 703;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 703:
              handler = -1;
              r14 = caught;
              r6 = r14;
              r1[5] = r14;
              r14 = r1[6];
              if (r13 === r14) { block = 742; continue; }
              if (r5 === r14) { block = 733; continue; }
              r1[7] = r4;
              block = 57; continue;
            case 733:
              handler = -1;
              r1[7] = r5;
              block = 57; continue;
            case 742:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 751:
              handler = -1;
              if (r3 === r5) { block = 783; continue; }
              if (r3 === r4) { block = 771; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 771:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 783:
              handler = -1;
              throw r0;
            case 785:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36368
  function make36368(env) {
    return H.capture(function fn36368(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[0];
      return Reflect.apply(get_startsWith, arg1, [value]);
    }, env);
  }

  // F36369
  function make36369(env) {
    return H.capture(function fn36369(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[0];
      return Reflect.apply(get_startsWith, arg1, [value]);
    }, env);
  }

  return make1236(void 0);
};
