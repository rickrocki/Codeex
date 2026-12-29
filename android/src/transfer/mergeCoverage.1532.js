// Metro 1532 · mergeCoverage
module.exports = function(H) {
  // F1533
  function make1533(env) {
    return H.capture(function module1532(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make11119(scope);
      const fn_mergeCoverage = make11120(void 0);
      scope[9] = fn_mergeCoverage;
      scope[10] = make11122(scope);
      scope[11] = make11124(scope);
      scope[12] = make11126(scope);
      scope[13] = make11128(scope);
      scope[14] = make11130(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DELIVERABLE_CHUNK_BYTES = void 0;
      exports.DELIVERABLE_SEGMENT_BYTES = void 0;
      exports.contiguousCoverage = make11121(void 0);
      exports.encryptedSegmentBytes = make11131(scope);
      exports.forgetDeliverableResume = make11129(scope);
      exports.hasPendingDeliverableResume = make11127(scope);
      exports.mergeCoverage = fn_mergeCoverage;
      exports.prepareDeliverableResume = make11123(scope);
      exports.saveDeliverableResume = make11125(scope);
      exports.withDeliverableFile = make11118(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.DELIVERABLE_CHUNK_BYTES = 65536;
      scope[4] = 65536;
      exports.DELIVERABLE_SEGMENT_BYTES = 2097152;
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      const global_Map3 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map3, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[7] = value13;
      return void 0;
    }, env);
  }

  // F11118 · withDeliverableFile
  function make11118(env) {
    return H.capture(function withDeliverableFile(arg1, arg2, arg3) {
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

  // F11119 · _withDeliverableFile
  function make11119(env) {
    return H.capture(function _withDeliverableFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22972(r4);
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

  // F11120 · mergeCoverage
  function make11120(env) {
    return H.capture(function mergeCoverage(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = void 0;
              r7 = void 0;
              r6 = void 0;
              r0 = [];
              r3 = [];
              r13 = 0;
              r14 = arg1;
              r15 = r3;
              r2 = H.append(r15, r14, r13);
              r1 = arg2;
              H.own(r3, r2, r1, true);
              r2 = r3.sort;
              r1 = make22973(r5);
              r1 = Reflect.apply(r2, r3, [r1]);
              r4 = r1;
              r2 = H.begin(r4);
              r3 = globalThis;
              r1 = 1;
            case 60:
              handler = -1;
              r8 = r4;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 188; continue; }
              handler = 181;
              r7 = r8;
              r8 = r0.length;
              r8 = r8 - r1;
              r8 = r0[r8];
              r6 = r8;
              if (!r8) { block = 116; continue; }
              r8 = r7;
              r9 = r8.start;
              r8 = r6;
              r8 = r8.end;
              if (r9 <= r8) { block = 140; continue; }
            case 116:
              handler = 181;
              r9 = r0.push;
              r8 = {};
              r14 = r7;
              r15 = r8;
              r10 = H.spread(r15, r14);
              r8 = Reflect.apply(r9, r0, [r8]);
              block = 179; continue;
            case 140:
              handler = 181;
              r9 = r6;
              r12 = H.globalValue("Math");
              r11 = r12.max;
              r10 = r9.end;
              r8 = r7;
              r8 = r8.end;
              r8 = Reflect.apply(r11, r12, [r10, r8]);
              r9.end = r8;
            case 179:
              handler = 181;
              block = 60; continue;
            case 181:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 188:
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

  // F11121 · contiguousCoverage
  function make11121(env) {
    return H.capture(function contiguousCoverage(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = void 0;
              r5 = void 0;
              r0 = 0;
              r3 = arg1;
              r2 = H.begin(r3);
              r1 = globalThis;
            case 14:
              handler = -1;
              r6 = r3;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 88; continue; }
              handler = 81;
              r5 = r6;
              r7 = r6.start;
              r6 = r0;
              if (r7 > r6) { block = 73; continue; }
              r9 = H.globalValue("Math");
              r8 = r9.max;
              r7 = r0;
              r6 = r5;
              r6 = r6.end;
              r0 = Reflect.apply(r8, r9, [r7, r6]);
              block = 14; continue;
            case 73:
              handler = -1;
              r1 = r2;
              H.close(r1, false);
              block = 88; continue;
            case 81:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 88:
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

  // F11122 · valid
  function make11122(env) {
    return H.capture(function valid(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r5 = arg3;
      r2[0] = r5;
      r0 = null;
      r0 = r3 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r3.key;
      }
      r1 = arg2;
      r1 = r4 === r1;
      if (r1) {
        r4 = r3.total;
        r1 = r4 === r5;
      }
      if (r1) {
        r4 = globalThis;
        r6 = H.globalValue("Array");
        r5 = r6.isArray;
        r4 = r3.ready;
        r1 = Reflect.apply(r5, r6, [r4]);
      }
      if (r1) {
        r4 = r3.ready;
        r3 = r4.every;
        r2 = make22974(r2);
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F11123 · prepareDeliverableResume
  function make11123(env) {
    return H.capture(function prepareDeliverableResume(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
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

  // F11124 · _prepareDeliverableResume
  function make11124(env) {
    return H.capture(function _prepareDeliverableResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22975(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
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

  // F11125 · saveDeliverableResume
  function make11125(env) {
    return H.capture(function saveDeliverableResume(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[12];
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

  // F11126 · _saveDeliverableResume
  function make11126(env) {
    return H.capture(function _saveDeliverableResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22976(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[12] = r2;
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

  // F11127 · hasPendingDeliverableResume
  function make11127(env) {
    return H.capture(function hasPendingDeliverableResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F11128 · _hasPendingDeliverableResume
  function make11128(env) {
    return H.capture(function _hasPendingDeliverableResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22977(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F11129 · forgetDeliverableResume
  function make11129(env) {
    return H.capture(function forgetDeliverableResume(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[14];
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

  // F11130 · _forgetDeliverableResume
  function make11130(env) {
    return H.capture(function _forgetDeliverableResume() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22978(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[14] = r2;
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

  // F11131 · encryptedSegmentBytes
  function make11131(env) {
    return H.capture(function encryptedSegmentBytes(arg1) {
      const global_Math = H.globalValue("Math");
      const get_floor = global_Math.floor;
      const value = env[4];
      const value2 = arg1 / value;
      const value3 = Reflect.apply(get_floor, global_Math, [value2]);
      const value4 = value3 + 1;
      const value5 = value4 * 32;
      return arg1 + value5;
    }, env);
  }

  // F22972
  function make22972(env) {
    return H.capture(function fn22972(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make31898(scope));
    }, env);
  }

  // F22973
  function make22973(env) {
    return H.capture(function fn22973(arg1, arg2) {
      const get_start = arg1.start;
      const get_start2 = arg2.start;
      return get_start - get_start2;
    }, env);
  }

  // F22974
  function make22974(env) {
    return H.capture(function fn22974(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = arg1;
      r6 = globalThis;
      r8 = H.globalValue("Number");
      r7 = r8.isSafeInteger;
      r4 = r5.start;
      r4 = Reflect.apply(r7, r8, [r4]);
      if (r4) {
        r8 = H.globalValue("Number");
        r7 = r8.isSafeInteger;
        r6 = r5.end;
        r4 = Reflect.apply(r7, r8, [r6]);
      }
      if (r4) {
        r6 = r5.start;
        r0 = 0;
        r4 = r6 >= r0;
      }
      if (r4) {
        r6 = r5.start;
        r7 = env.p;
        r2 = r7[4];
        r1 = r6 % r2;
        r0 = 0;
        r4 = r1 === r0;
      }
      if (r4) {
        r7 = r5.end;
        r6 = r5.start;
        r4 = r7 > r6;
      }
      r6 = env;
      if (r4) {
        r8 = r5.end;
        r7 = r6[0];
        r4 = r8 <= r7;
      }
      if (r4) {
        r7 = r5.end;
        r6 = r6[0];
        r2 = r7 === r6;
        if (!(r2)) {
          r5 = r5.end;
          r6 = env.p;
          r3 = r6[4];
          r1 = r5 % r3;
          r0 = 0;
          r2 = r1 === r0;
        }
        r4 = r2;
      }
      return r4;
    }, env);
  }

  // F22975
  function make22975(env) {
    return H.capture(function fn22975(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make31899(scope));
    }, env);
  }

  // F22976
  function make22976(env) {
    return H.capture(function fn22976(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[7] = 0;
      scope[8] = 0;
      return H.generator(make31900(scope));
    }, env);
  }

  // F22977
  function make22977(env) {
    return H.capture(function fn22977(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31901(scope));
    }, env);
  }

  // F22978
  function make22978(env) {
    return H.capture(function fn22978(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31902(scope));
    }, env);
  }

  // F31898 · ?anon_0_
  function make31898(env) {
    return H.capture(function fn31898(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 795; continue; }
              r0 = arg2;
              r3 = arg1;
              r15 = r2;
              r7 = 3;
              r14 = 0;
              r13 = globalThis;
              r5 = 1;
              r12 = env.p;
              r11 = void 0;
              r10 = null;
              r9 = true;
              r8 = false;
              if (r15 === r7) { block = 761; continue; }
            case 57:
              handler = 726;
              r2 = r4;
              r1[9] = r4;
              r15 = r1[8];
              if (r14 === r15) { block = 489; continue; }
              if (r5 === r15) { block = 384; continue; }
              if (r4 === r15) { block = 299; continue; }
              if (r3 === r5) { block = 290; continue; }
              if (r3 === r4) { block = 195; continue; }
              r1[7] = r14;
              r15 = r1[4];
              r16 = r1[5];
              r15[6] = r8;
              r17 = r15[3];
              r17 = Reflect.apply(r17, r11, []);
              r18 = r16[7];
              r17 = r18.get;
              r16 = r15[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15[5];
              if (!(r16 === r15)) { block = 176; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r17 = r16[7];
              r16 = r17.delete;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 176:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 195:
              handler = 726;
              r1[7] = r14;
              r15 = r1[4];
              r16 = r1[5];
              r15[6] = r8;
              r17 = r15[3];
              r17 = Reflect.apply(r17, r11, []);
              r18 = r16[7];
              r17 = r18.get;
              r16 = r15[0];
              r16 = Reflect.apply(r17, r18, [r16]);
              r15 = r15[5];
              if (!(r16 === r15)) { block = 271; continue; }
              r15 = r1[4];
              r16 = r1[5];
              r17 = r16[7];
              r16 = r17.delete;
              r15 = r15[0];
              r15 = Reflect.apply(r16, r17, [r15]);
            case 271:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 290:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 299:
              handler = 726;
              r16 = r1[4];
              r17 = r1[5];
              r15 = r1[6];
              r6 = r15;
              r1[7] = r14;
              r16[6] = r8;
              r18 = r16[3];
              r18 = Reflect.apply(r18, r11, []);
              r19 = r17[7];
              r18 = r19.get;
              r17 = r16[0];
              r17 = Reflect.apply(r18, r19, [r17]);
              r16 = r16[5];
              if (!(r17 === r16)) { block = 382; continue; }
              r16 = r1[4];
              r17 = r1[5];
              r18 = r17[7];
              r17 = r18.delete;
              r16 = r16[0];
              r16 = Reflect.apply(r17, r18, [r16]);
            case 382:
              handler = 726;
              throw r15;
            case 384:
              handler = 726;
              if (r3 === r5) { block = 480; continue; }
              if (r3 === r4) { block = 461; continue; }
              r15 = r1[4];
              r15[6] = r9;
              r16 = make36618(r15);
              r15[7] = r16;
              r1[7] = r5;
              r16 = r15[7];
              r16 = Reflect.apply(r16, r11, []);
              r16 = r15[1];
              r15 = r15[7];
              r16 = Reflect.apply(r16, r11, [r15]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 461:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 480:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 489:
              handler = 726;
              if (r3 === r5) { block = 717; continue; }
              if (r3 === r4) { block = 698; continue; }
              r1[5] = r12;
              r15 = H.scope(r12);
              r1[4] = r15;
              r19 = r1[0];
              r15[0] = r19;
              r16 = r1[1];
              r15[1] = r16;
              r16 = r1[2];
              r15[2] = r16;
              r15[3] = r11;
              r15[4] = r11;
              r15[5] = r11;
              r15[6] = r11;
              r15[7] = r11;
              r17 = r12[7];
              r16 = r17.get;
              r16 = Reflect.apply(r16, r17, [r19]);
              r1[3] = r16;
              if (!(r16 == r10)) { block = 603; continue; }
              r17 = H.globalValue("Promise");
              r16 = r17.resolve;
              r16 = Reflect.apply(r16, r17, []);
              r1[3] = r16;
            case 603:
              handler = 726;
              r16 = r1[3];
              r20 = H.globalValue("Promise");
              r18 = void 0;
              r22 = make36616(r15);
              r23 = r18;
              r17 = Reflect.construct(r20, [r22]);
              r17 = H.isObject(r17) ? r17 : r18;
              r15[4] = r17;
              r18 = r16.then;
              r17 = make36617(r15);
              r18 = Reflect.apply(r18, r16, [r17]);
              r15[5] = r18;
              r17 = r12[7];
              r15 = r17.set;
              r15 = Reflect.apply(r15, r17, [r19, r18]);
              r1[8] = r5;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r15 = {value: null, done: false};
              r15.value = r16;
              return r15;
            case 698:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r15 = {value: null, done: true};
              r15.value = r0;
              return r15;
            case 717:
              handler = 726;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 726:
              handler = -1;
              r15 = caught;
              r6 = r15;
              r1[6] = r15;
              r15 = r1[7];
              if (r14 === r15) { block = 752; continue; }
              r1[8] = r4;
              block = 57; continue;
            case 752:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 761:
              handler = -1;
              if (r3 === r5) { block = 793; continue; }
              if (r3 === r4) { block = 781; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 781:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 793:
              handler = -1;
              throw r0;
            case 795:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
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

  // F31899 · ?anon_0_
  function make31899(env) {
    return H.capture(function fn31899(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1284; continue; }
              r0 = arg2;
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r19 = 4;
              r18 = 7;
              r5 = 1;
              r17 = 0;
              r16 = env.p;
              r15 = void 0;
              r14 = globalThis;
              r13 = 6;
              r12 = "utf8";
              r11 = "";
              r10 = 5;
              r9 = ".resume.json";
              r8 = 8;
              if (r6 === r7) { block = 1250; continue; }
            case 82:
              handler = 1196;
              r2 = r4;
              r1[10] = r4;
              r6 = r1[9];
              if (r17 === r6) { block = 1068; continue; }
              if (r5 === r6) { block = 681; continue; }
              if (r4 === r6) { block = 664; continue; }
              if (r7 === r6) { block = 594; continue; }
              if (r19 === r6) { block = 585; continue; }
              if (r10 === r6) { block = 464; continue; }
              if (r13 === r6) { block = 216; continue; }
              if (r18 === r6) { block = 189; continue; }
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 157; continue; }
              r1[8] = r17;
              block = 193; continue;
            case 157:
              handler = 1196;
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 180:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 189:
              handler = 1196;
              r1[8] = r17;
            case 193:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r20 = [];
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 216:
              handler = 1196;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 432; continue; }
              r21 = r1[3];
              r6 = r1[7];
              r20 = r0.size;
              r20 = Reflect.apply(r21, r15, [r20]);
              r6[4] = r20;
              r20 = r6[3];
              r21 = r20.ready;
              r20 = r21.every;
              r6 = make36619(r6);
              r6 = Reflect.apply(r20, r21, [r6]);
              if (r6) { block = 290; continue; }
              r1[8] = r17;
              block = 878; continue;
            case 290:
              handler = 1196;
              r6 = r1[7];
              r20 = r1[6];
              r21 = r6[3];
              r24 = r21.ready;
              r23 = r24.reduce;
              r22 = [];
              r21 = r6.p;
              r21 = make36620(r21);
              r21 = Reflect.apply(r23, r24, [r21, r22]);
              r6[5] = r21;
              r23 = r20[5];
              r22 = r23.set;
              r21 = r6[1];
              r20 = {key: null, total: null, ready: null};
              r24 = r6[0];
              r20.key = r24;
              r24 = r6[2];
              r20.total = r24;
              r24 = r6[5];
              r20.ready = r24;
              r20 = Reflect.apply(r22, r23, [r21, r20]);
              r21 = r6[5];
              r20 = r21.map;
              r6 = make36621(r15);
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r20;
              return r6;
            case 432:
              handler = 1196;
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 455:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 464:
              handler = 1196;
              if (r3 === r5) { block = 576; continue; }
              if (r3 === r4) { block = 557; continue; }
              r6 = r1[7];
              r20 = r1[6];
              r1[8] = r7;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.unlink;
              r22 = r6[1];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r11, [r22, r9]);
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[9] = r8;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 557:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 576:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 585:
              handler = 1196;
              r1[8] = r17;
              block = 878; continue;
            case 594:
              handler = 1196;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 632; continue; }
              r21 = r1[4];
              r6 = r1[5];
              r20 = r1[7];
              r6 = Reflect.apply(r21, r6, [r0]);
              r20[3] = r6;
              r1[8] = r17;
              block = 837; continue;
            case 632:
              handler = 1196;
              r1[8] = r17;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 655:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 664:
              handler = 1196;
              r6 = r1[7];
              r1[8] = r17;
              r6[3] = r15;
              block = 837; continue;
            case 681:
              handler = 1196;
              if (r3 === r5) { block = 1059; continue; }
              if (r3 === r4) { block = 1040; continue; }
              r6 = r1[7];
              r20 = r1[6];
              r22 = r20[5];
              r21 = r22.get;
              r20 = r6[1];
              r20 = Reflect.apply(r21, r22, [r20]);
              r6[3] = r20;
              r6 = r6[3];
              if (r6) { block = 837; continue; }
              r6 = r1[7];
              r20 = r1[6];
              r1[8] = r5;
              r21 = H.globalValue("JSON");
              r1[5] = r21;
              r21 = r21.parse;
              r1[4] = r21;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.readFile;
              r22 = r6[1];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r11, [r22, r9]);
              r20 = Reflect.apply(r20, r21, [r6, r12]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 837:
              handler = 1196;
              r6 = r1[7];
              r20 = r6[3];
              if (!r20) { block = 878; continue; }
              r20 = r1[6];
              r22 = r20[10];
              r21 = r6[3];
              r20 = r6[0];
              r6 = r6[2];
              r6 = Reflect.apply(r22, r15, [r21, r20, r6]);
              if (r6) { block = 962; continue; }
            case 878:
              handler = 1196;
              r6 = r1[7];
              r20 = r1[6];
              r23 = r20[5];
              r22 = r23.delete;
              r21 = r6[1];
              r21 = Reflect.apply(r22, r23, [r21]);
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.writeFile;
              r6 = r6[1];
              r20 = Reflect.apply(r20, r21, [r6, r11, r12]);
              r1[9] = r10;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 962:
              handler = 1196;
              r6 = r1[7];
              r20 = r1[6];
              r1[8] = r4;
              r21 = H.globalValue("Number");
              r1[3] = r21;
              r20 = r20[3];
              r20 = r20.default;
              r21 = r20.fs;
              r20 = r21.stat;
              r6 = r6[1];
              r20 = Reflect.apply(r20, r21, [r6]);
              r1[9] = r13;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 1040:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1059:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1068:
              handler = 1196;
              if (r3 === r5) { block = 1187; continue; }
              if (r3 === r4) { block = 1168; continue; }
              r1[6] = r16;
              r6 = H.scope(r16);
              r1[7] = r6;
              r20 = r1[0];
              r6[0] = r20;
              r21 = r1[1];
              r6[1] = r21;
              r20 = r1[2];
              r6[2] = r20;
              r6[3] = r15;
              r6[4] = r15;
              r6[5] = r15;
              r20 = r16[6];
              r6 = r20.get;
              r20 = Reflect.apply(r6, r20, [r21]);
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r20;
              return r6;
            case 1168:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 1187:
              handler = 1196;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 1196:
              handler = -1;
              r6 = caught;
              r20 = r1[8];
              if (r17 === r20) { block = 1241; continue; }
              if (r5 === r20) { block = 1232; continue; }
              if (r4 === r20) { block = 1223; continue; }
              r1[9] = r18;
              block = 82; continue;
            case 1223:
              handler = -1;
              r1[9] = r19;
              block = 82; continue;
            case 1232:
              handler = -1;
              r1[9] = r4;
              block = 82; continue;
            case 1241:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 1250:
              handler = -1;
              if (r3 === r5) { block = 1282; continue; }
              if (r3 === r4) { block = 1270; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1270:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1282:
              handler = -1;
              throw r0;
            case 1284:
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

  // F31900 · ?anon_0_
  function make31900(env) {
    return H.capture(function fn31900(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 540; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 503; continue; }
              handler = 492;
              r2 = r4;
              r1[8] = r4;
              r7 = r1[7];
              r5 = 0;
              if (r5 === r7) { block = 174; continue; }
              r5 = 1;
              if (r3 === r5) { block = 165; continue; }
              if (r3 === r4) { block = 146; continue; }
              r5 = r1[5];
              r7 = r1[6];
              r9 = r7[6];
              r8 = r9.get;
              r7 = r5[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r5 = r5[2];
              if (!(r7 === r5)) { block = 127; continue; }
              r5 = r1[5];
              r7 = r1[6];
              r8 = r7[6];
              r7 = r8.delete;
              r5 = r5[0];
              r5 = Reflect.apply(r7, r8, [r5]);
            case 127:
              handler = 492;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 146:
              handler = 492;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 165:
              handler = 492;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 174:
              handler = 492;
              r5 = 1;
              if (r3 === r5) { block = 483; continue; }
              if (r3 === r4) { block = 464; continue; }
              r8 = env.p;
              r1[6] = r8;
              r9 = H.scope(r8);
              r1[5] = r9;
              r13 = r1[0];
              r10 = r1[1];
              r9[0] = r10;
              r11 = r1[2];
              r16 = r1[3];
              r14 = void 0;
              r9[1] = r14;
              r9[2] = r14;
              r12 = {key: null, total: null, ready: null};
              r12.key = r13;
              r12.total = r11;
              r15 = r16.map;
              r7 = make36622(r14);
              r7 = Reflect.apply(r15, r16, [r7]);
              r12.ready = r7;
              r9[1] = r12;
              r7 = r8[10];
              r7 = Reflect.apply(r7, r14, [r12, r13, r11]);
              if (r7) { block = 325; continue; }
              r7 = globalThis;
              r13 = H.globalValue("Error");
              r11 = void 0;
              r19 = "invalid authenticated file coverage";
              r20 = r11;
              r7 = Reflect.construct(r13, [r19]);
              r7 = H.isObject(r7) ? r7 : r11;
              throw r7;
            case 325:
              handler = 492;
              r11 = r8[5];
              r7 = r11.set;
              r7 = Reflect.apply(r7, r11, [r10, r12]);
              r11 = r8[6];
              r7 = r11.get;
              r11 = Reflect.apply(r7, r11, [r10]);
              r1[4] = r11;
              r7 = null;
              if (!(r11 == r7)) { block = 385; continue; }
              r7 = globalThis;
              r11 = H.globalValue("Promise");
              r7 = r11.resolve;
              r7 = Reflect.apply(r7, r11, []);
              r1[4] = r7;
            case 385:
              handler = 492;
              r12 = r1[4];
              r11 = r12.then;
              r7 = r8[2];
              r13 = r7.default;
              r7 = make36623(r9);
              r7 = Reflect.apply(r13, r14, [r7]);
              r7 = Reflect.apply(r11, r12, [r7]);
              r9[2] = r7;
              r9 = r8[6];
              r8 = r9.set;
              r8 = Reflect.apply(r8, r9, [r10, r7]);
              r1[7] = r5;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 464:
              handler = 492;
              r2 = r6;
              r1[8] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 483:
              handler = 492;
              r2 = r6;
              r1[8] = r6;
              throw r0;
            case 492:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[8] = r6;
              throw r5;
            case 503:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 538; continue; }
              if (r3 === r4) { block = 526; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 526:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 538:
              handler = -1;
              throw r0;
            case 540:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F31901 · ?anon_0_
  function make31901(env) {
    return H.capture(function fn31901(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 499; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r5 = 1;
              r10 = globalThis;
              r9 = ".resume.json";
              r8 = "";
              if (r6 === r7) { block = 465; continue; }
            case 59:
              handler = 437;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 338; continue; }
              if (r5 === r6) { block = 167; continue; }
              if (r4 === r6) { block = 144; continue; }
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 112; continue; }
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 112:
              handler = 437;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 135:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 144:
              handler = 437;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: false, done: true};
              return r6;
            case 167:
              handler = 437;
              if (r3 === r5) { block = 329; continue; }
              if (r3 === r4) { block = 310; continue; }
              r6 = r1[1];
              r13 = r1[2];
              r14 = r13[5];
              r13 = r14.has;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              if (r6) { block = 295; continue; }
              r6 = r1[1];
              r13 = r1[2];
              r1[3] = r5;
              r13 = r13[3];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.stat;
              r15 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r8, [r15, r9]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 295:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: true, done: true};
              return r6;
            case 310:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 329:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 338:
              handler = 437;
              if (r3 === r5) { block = 428; continue; }
              if (r3 === r4) { block = 409; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r13 = r11[6];
              r6 = r13.get;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 409:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 428:
              handler = 437;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 437:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 456; continue; }
              r1[4] = r4;
              block = 59; continue;
            case 456:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 465:
              handler = -1;
              if (r3 === r5) { block = 497; continue; }
              if (r3 === r4) { block = 485; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 485:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 497:
              handler = -1;
              throw r0;
            case 499:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F31902 · ?anon_0_
  function make31902(env) {
    return H.capture(function fn31902(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 465; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = env.p;
              r5 = 1;
              r10 = globalThis;
              r9 = ".resume.json";
              r8 = "";
              if (r6 === r7) { block = 431; continue; }
            case 59:
              handler = 403;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 304; continue; }
              if (r5 === r6) { block = 154; continue; }
              if (r4 === r6) { block = 131; continue; }
              if (r3 === r5) { block = 122; continue; }
              if (r3 === r4) { block = 99; continue; }
              r1[3] = r12;
              block = 135; continue;
            case 99:
              handler = 403;
              r1[3] = r12;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 122:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 131:
              handler = 403;
              r1[3] = r12;
            case 135:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 154:
              handler = 403;
              if (r3 === r5) { block = 295; continue; }
              if (r3 === r4) { block = 276; continue; }
              r6 = r1[1];
              r13 = r1[2];
              r14 = r13[5];
              r13 = r14.delete;
              r6 = r6[0];
              r6 = Reflect.apply(r13, r14, [r6]);
              r6 = r1[1];
              r13 = r1[2];
              r1[3] = r5;
              r13 = r13[3];
              r13 = r13.default;
              r14 = r13.fs;
              r13 = r14.unlink;
              r15 = r6[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r6 = Reflect.apply(r6, r8, [r15, r9]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 276:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 295:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 304:
              handler = 403;
              if (r3 === r5) { block = 394; continue; }
              if (r3 === r4) { block = 375; continue; }
              r1[2] = r11;
              r6 = H.scope(null);
              r1[1] = r6;
              r14 = r1[0];
              r6[0] = r14;
              r13 = r11[6];
              r6 = r13.get;
              r13 = Reflect.apply(r6, r13, [r14]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 375:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 394:
              handler = 403;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 403:
              handler = -1;
              r6 = caught;
              r13 = r1[3];
              if (r12 === r13) { block = 422; continue; }
              r1[4] = r4;
              block = 59; continue;
            case 422:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 431:
              handler = -1;
              if (r3 === r5) { block = 463; continue; }
              if (r3 === r4) { block = 451; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 451:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 463:
              handler = -1;
              throw r0;
            case 465:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F36616
  function make36616(env) {
    return H.capture(function fn36616(arg1) {
      env[3] = arg1;
      return void 0;
    }, env);
  }

  // F36617
  function make36617(env) {
    return H.capture(function fn36617() {
      return env[4];
    }, env);
  }

  // F36618 · assertOwner
  function make36618(env) {
    return H.capture(function assertOwner() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r0 = r2[6];
      if (r0) {
        r3 = r2[2];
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
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[3];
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

  // F36619
  function make36619(env) {
    return H.capture(function fn36619(arg1) {
      const get_end = arg1.end;
      const value = env[4];
      return get_end <= value;
    }, env);
  }

  // F36620
  function make36620(env) {
    return H.capture(function fn36620(arg1, arg2) {
      const value = env[9];
      return value(arg1, arg2);
    }, env);
  }

  // F36621
  function make36621(env) {
    return H.capture(function fn36621(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F36622
  function make36622(env) {
    return H.capture(function fn36622(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  // F36623
  function make36623(env) {
    return H.capture(function fn36623() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make38294(scope));
    }, env);
  }

  // F38294 · ?anon_0_
  function make38294(env) {
    return H.capture(function fn38294() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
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
              if (r0 === r4) { block = 357; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r14 = 0;
              r13 = env.p;
              r12 = r13.p;
              r11 = globalThis;
              r10 = ".resume.json";
              r9 = "";
              r8 = "utf8";
              if (r6 === r7) { block = 323; continue; }
            case 69:
              handler = 295;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r14 === r6) { block = 157; continue; }
              if (r5 === r6) { block = 134; continue; }
              if (r3 === r5) { block = 125; continue; }
              if (r3 === r4) { block = 102; continue; }
              r1[2] = r14;
              block = 138; continue;
            case 102:
              handler = 295;
              r1[2] = r14;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 125:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 134:
              handler = 295;
              r1[2] = r14;
            case 138:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 157:
              handler = 295;
              if (r3 === r5) { block = 286; continue; }
              if (r3 === r4) { block = 267; continue; }
              r1[2] = r5;
              r6 = r12[3];
              r6 = r6.default;
              r17 = r6.fs;
              r16 = r17.writeFile;
              r15 = r13[0];
              r6 = H.globalValue("HermesInternal");
              r6 = r6.concat;
              r15 = Reflect.apply(r6, r9, [r15, r10]);
              r19 = H.globalValue("JSON");
              r18 = r19.stringify;
              r6 = r13[1];
              r6 = Reflect.apply(r18, r19, [r6]);
              r15 = Reflect.apply(r16, r17, [r15, r6, r8]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r15;
              return r6;
            case 267:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 286:
              handler = 295;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 295:
              handler = -1;
              r6 = caught;
              r15 = r1[2];
              if (r14 === r15) { block = 314; continue; }
              r1[1] = r5;
              block = 69; continue;
            case 314:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 323:
              handler = -1;
              if (r3 === r5) { block = 355; continue; }
              if (r3 === r4) { block = 343; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 343:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 355:
              handler = -1;
              throw r0;
            case 357:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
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

  return make1533(void 0);
};
