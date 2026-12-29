// Metro 1259 · clearTransferLedger
module.exports = function(H) {
  // F1260
  function make1260(env) {
    return H.capture(function module1259(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make9712(scope);
      scope[16] = make9713(scope);
      scope[17] = make9714(scope);
      scope[18] = make9715(scope);
      scope[19] = make9716(scope);
      scope[20] = make9717(scope);
      scope[22] = make9722(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearTransferLedger = make9723(scope);
      const global_Object2 = H.globalValue("Object");
      const get_defineProperty2 = global_Object2.defineProperty;
      const value2 = {enumerable: true, get: null};
      value2.get = make9724(scope);
      Reflect.apply(get_defineProperty2, global_Object2, [exports, "emptyTransferLedger", value2]);
      exports.noteTransfer = make9720(scope);
      exports.readDeviceTransferLedger = make9721(scope);
      exports.recordTransferBytes = make9718(scope);
      exports.setLedgerActiveDevice = make9719(scope);
      const value3 = dependencies[1];
      const imported = metroRequire(value3);
      const get_default = imported.default;
      const value4 = dependencies[2];
      const imported2 = metroRequire(value4);
      const value5 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value5;
      scope[5] = "dsh.transfer-ledger.v1:";
      scope[6] = "dsh.mobile.active-device.v1";
      scope[7] = 30000;
      scope[8] = 1000;
      const global_Map = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[9] = value7;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[10] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[11] = value11;
      const value12 = [];
      scope[12] = value12;
      scope[13] = null;
      scope[14] = null;
      const global_Promise = H.globalValue("Promise");
      const get_resolve = global_Promise.resolve;
      const value13 = Reflect.apply(get_resolve, global_Promise, []);
      scope[15] = value13;
      return void 0;
    }, env);
  }

  // F9712 · getStorage
  function make9712(env) {
    return H.capture(function getStorage() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r5 = void 0;
              r4 = void 0;
              r2 = r1[3];
              r0 = r2;
              if (!(r2 === r5)) { block = 89; continue; }
              handler = 70;
              r3 = r1[0];
              r2 = r1[1];
              r2 = r2[3];
              r2 = Reflect.apply(r3, r5, [r2]);
              r4 = r2;
              if (!r2) { block = 61; continue; }
              r3 = r4;
              r3 = r3.default;
              r5 = null;
              if (!(r3 == r5)) { block = 58; continue; }
              r3 = r4;
            case 58:
              handler = 70;
              r2 = r3;
            case 61:
              handler = 70;
              r0 = r2;
              r1[3] = r2;
              block = 80; continue;
            case 70:
              handler = -1;
              r2 = caught;
              r2 = null;
              r0 = null;
              r1[3] = r2;
            case 80:
              handler = -1;
              r1 = r1[3];
              r0 = r1;
              return r1;
            case 89:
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

  // F9713 · keyFor
  function make9713(env) {
    return H.capture(function keyFor(arg1) {
      const value = env[5];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [value, arg1]);
    }, env);
  }

  // F9714 · load
  function make9714(env) {
    return H.capture(function load(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[18];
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

  // F9715 · _load
  function make9715(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22113(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[18] = r2;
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

  // F9716 · currentNet
  function make9716(env) {
    return H.capture(function currentNet() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 74;
              r0 = env;
              r1 = r0[0];
              r0 = r0[1];
              r3 = r0[4];
              r2 = void 0;
              r4 = Reflect.apply(r1, r2, [r3]);
              r0 = r0[0];
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = r0.netOfNetworkType;
              r5 = null;
              r3 = r4 == r5;
              r0 = void 0;
              if (r3) { block = 67; continue; }
              r3 = r4.currentNetworkType;
              r5 = r3 == r5;
              r0 = void 0;
              if (r5) { block = 67; continue; }
              r0 = Reflect.apply(r3, r4, []);
            case 67:
              handler = 74;
              r0 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              return r0;
            case 74:
              handler = -1;
              r0 = caught;
              r0 = "other";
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

  // F9717 · flushQueued
  function make9717(env) {
    return H.capture(function flushQueued() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r5 = void 0;
              r8 = null;
              r1[13] = r8;
              r4 = r1[12];
              r1 = r4.length;
              r3 = 0;
              if (r1 === r3) { block = 502; continue; }
              r2 = r4.splice;
              r1 = r4.length;
              r1 = Reflect.apply(r2, r4, [r3, r1]);
              r7 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r27 = r3;
              r2 = Reflect.construct(r2, []);
              r6 = H.isObject(r2) ? r2 : r3;
              r4 = r1;
              r2 = H.begin(r4);
              r3 = "|";
              r1 = "";
            case 95:
              handler = -1;
              r13 = r4;
              step = H.next(r2); if (step) { r13 = step.value; } else { r2 = r13 = void 0; };
              r14 = r2;
              if (r14 === r0) { block = 384; continue; }
              handler = 377;
              r12 = r13;
              r14 = r6.get;
              r13 = r13.deviceId;
              r15 = Reflect.apply(r14, r6, [r13]);
              if (!(r15 == r8)) { block = 155; continue; }
              r13 = H.globalValue("Map");
              r14 = void 0;
              r27 = r14;
              r13 = Reflect.construct(r13, []);
              r15 = H.isObject(r13) ? r13 : r14;
            case 155:
              handler = 377;
              r11 = r15;
              r16 = r6.set;
              r13 = r12;
              r14 = r13.deviceId;
              r14 = Reflect.apply(r16, r6, [r14, r15]);
              r14 = r13.entry;
              r26 = r14.category;
              r14 = r13.entry;
              r24 = r14.detail;
              r14 = r13.entry;
              r22 = r14.line;
              r20 = r13.net;
              r13 = H.globalValue("HermesInternal");
              r13 = r13.concat;
              r27 = r1;
              r25 = r3;
              r23 = r3;
              r21 = r3;
              r14 = Reflect.apply(r13, r27, [r26, r25, r24, r23, r22, r21, r20]);
              r10 = r14;
              r13 = r15.get;
              r13 = Reflect.apply(r13, r15, [r14]);
              r9 = r13;
              if (r13) { block = 340; continue; }
              r16 = r11;
              r15 = r16.set;
              r14 = r10;
              r13 = {entry: null, net: null, bytes: null};
              r18 = {};
              r17 = r12;
              r25 = r17.entry;
              r26 = r18;
              r19 = H.spread(r26, r25);
              r13.entry = r18;
              r18 = r17.net;
              r13.net = r18;
              r17 = r17.entry;
              r17 = r17.bytes;
              r13.bytes = r17;
              r13 = Reflect.apply(r15, r16, [r14, r13]);
              block = 372; continue;
            case 340:
              handler = 377;
              r14 = r9;
              r15 = r14.bytes;
              r13 = r12;
              r13 = r13.entry;
              r13 = r13.bytes;
              r13 = r15 + r13;
              r14.bytes = r13;
            case 372:
              handler = 377;
              block = 95; continue;
            case 377:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 384:
              handler = -1;
              r4 = H.scope(env);
              r3 = make22120(r4);
              r1 = r6;
              r2 = H.begin(r1);
            case 398:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r0) { block = 500; continue; }
              handler = 493;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r0;
              r8 = void 0;
              if (r7) { block = 440; continue; }
              r8 = r10;
            case 440:
              handler = 493;
              r4[0] = r8;
              r8 = void 0;
              if (r7) { block = 474; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r0;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 474; continue; }
              r8 = r10;
              r7 = r9;
            case 474:
              handler = 493;
              r5 = r8;
              if (r7) { block = 483; continue; }
              H.close(r6, false);
            case 483:
              handler = 493;
              r6 = r5;
              r6 = Reflect.apply(r3, r0, [r6]);
              block = 398; continue;
            case 493:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 500:
              handler = -1;
              return r0;
            case 502:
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

  // F9718 · recordTransferBytes
  function make9718(env) {
    return H.capture(function recordTransferBytes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r9 = arg1;
      if (!(r9)) {
        r1 = void 0;
        return r1;
      }
      r8 = arg2;
      r3 = globalThis;
      r6 = H.globalValue("Number");
      r5 = r6.isFinite;
      r4 = r8.bytes;
      r4 = Reflect.apply(r5, r6, [r4]);
      if (r4) {
        r4 = r8.bytes;
        r0 = 0;
        if (!(r4 <= r0)) {
          r4 = env;
          r7 = r4[12];
          r6 = r7.push;
          r5 = {deviceId: null, entry: null, net: null};
          r5.deviceId = r9;
          r5.entry = r8;
          r8 = r4[19];
          r1 = void 0;
          r8 = Reflect.apply(r8, r1, []);
          r5.net = r8;
          r5 = Reflect.apply(r6, r7, [r5]);
          r5 = r4[13];
          if (!(r5)) {
            r5 = H.globalValue("setTimeout");
            r3 = r4[20];
            r2 = r4[8];
            r3 = Reflect.apply(r5, r1, [r3, r2]);
            r4[13] = r3;
          }
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F9719 · setLedgerActiveDevice
  function make9719(env) {
    return H.capture(function setLedgerActiveDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = arg1;
      r2 = null;
      if (r1) {
        r3 = r1.trim;
        r3 = Reflect.apply(r3, r1, []);
        r2 = null;
        if (r3) {
          r2 = r1;
        }
      }
      r1 = env;
      r1[21] = r2;
      r0 = void 0;
      return r0;
    }, env);
  }

  // F9720 · noteTransfer
  function make9720(env) {
    return H.capture(function noteTransfer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = H.scope(env);
            r4 = arg1;
            r2[0] = r4;
            r4 = r3[21];
            r0 = void 0;
            if (!(r4 === r0)) { block = 103; continue; }
            r4 = r3[4];
            r7 = Reflect.apply(r4, r0, []);
            if (r7) { block = 56; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Promise");
            r4 = r5.resolve;
            r1 = null;
            r4 = Reflect.apply(r4, r5, [r1]);
            block = 125; continue;
          case 56:
            r6 = r7.getItem;
            r5 = r3[6];
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.then;
            r5 = make22121(r3);
            r7 = Reflect.apply(r6, r7, [r5]);
            r6 = r7.catch;
            r5 = make22122(r0);
            r4 = Reflect.apply(r6, r7, [r5]);
            block = 125; continue;
          case 103:
            r5 = globalThis;
            r6 = H.globalValue("Promise");
            r5 = r6.resolve;
            r3 = r3[21];
            r4 = Reflect.apply(r5, r6, [r3]);
          case 125:
            r3 = r4.then;
            r2 = make22123(r2);
            r4 = Reflect.apply(r3, r4, [r2]);
            r3 = r4.catch;
            r2 = make22124(r0);
            r2 = Reflect.apply(r3, r4, [r2]);
            return r0;
        }
      }
    }, env);
  }

  // F9721 · readDeviceTransferLedger
  function make9721(env) {
    return H.capture(function readDeviceTransferLedger(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[22];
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

  // F9722 · _readDeviceTransferLedger
  function make9722(env) {
    return H.capture(function _readDeviceTransferLedger() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22125(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[22] = r2;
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

  // F9723 · clearTransferLedger
  function make9723(env) {
    return H.capture(function clearTransferLedger(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r9 = arg1;
            r7[0] = r9;
            if (r9) { block = 17; continue; }
            r4 = void 0;
            return r4;
          case 17:
            r6 = env;
            r5 = r6[12];
            r5 = r5.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            if (!(r3 <= r0)) { block = 82; continue; }
          case 42:
            r8 = r6[12];
            r5 = r8[r0];
            r5 = r5.deviceId;
            r1 = r0;
            if (!(r5 === r9)) { block = 74; continue; }
            r5 = r8.splice;
            r5 = Reflect.apply(r5, r8, [r1, r2]);
          case 74:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 42; continue; }
          case 82:
            r8 = r6[9];
            r5 = r8.has;
            r5 = Reflect.apply(r5, r8, [r9]);
            if (r5) { block = 127; continue; }
            r11 = make22126(r7);
            r5 = r6[17];
            r4 = void 0;
            r10 = Reflect.apply(r5, r4, [r9]);
            r5 = r10.then;
            r5 = Reflect.apply(r5, r10, [r11]);
            block = 206; continue;
          case 127:
            r5 = r8.delete;
            r5 = Reflect.apply(r5, r8, [r9]);
            r8 = r6[10];
            r5 = r8.delete;
            r5 = Reflect.apply(r5, r8, [r9]);
            r9 = r6[15];
            r8 = r9.then;
            r5 = r6[2];
            r10 = r5.default;
            r4 = void 0;
            r7 = make31489(r7);
            r7 = Reflect.apply(r10, r4, [r7]);
            r10 = r5.default;
            r5 = make31490(r4);
            r5 = Reflect.apply(r10, r4, [r5]);
            r5 = Reflect.apply(r8, r9, [r7, r5]);
            r6[15] = r5;
          case 206:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F9724 · get
  function make9724(env) {
    return H.capture(function get() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      return value4.emptyTransferLedger;
    }, env);
  }

  // F22113
  function make22113(env) {
    return H.capture(function fn22113(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31484(scope));
    }, env);
  }

  // F22114
  function make22114(env) {
    return H.capture(function fn22114() {
      const scope = H.scope(env);
      env[14] = null;
      const global_Array = H.globalValue("Array");
      const get_from = global_Array.from;
      const value = env[10];
      const value2 = Reflect.apply(get_from, global_Array, [value]);
      scope[0] = value2;
      const get_clear = value.clear;
      Reflect.apply(get_clear, value, []);
      const value3 = env[15];
      const get_then = value3.then;
      const value4 = env[2];
      const get_default = value4.default;
      const value5 = make31485(scope);
      const value6 = get_default(value5);
      const get_default2 = value4.default;
      const value7 = make31486(void 0);
      const value8 = get_default2(value7);
      const value9 = Reflect.apply(get_then, value3, [value6, value8]);
      env[15] = value9;
      return void 0;
    }, env);
  }

  // F22115 · settle
  function make22115(env) {
    return H.capture(function settle(arg1) {
    }, env);
  }

  // F22116
  function make22116(env) {
    return H.capture(function fn22116() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r7 = r4[2];
      r3 = env.p;
      r6 = r3[9];
      r2 = r6.get;
      r5 = r4[0];
      r2 = Reflect.apply(r2, r6, [r5]);
      r0 = null;
      if (!(!(r2 == r0))) {
        r9 = r3[0];
        r8 = r3[1];
        r8 = r8[0];
        r0 = void 0;
        r8 = Reflect.apply(r9, r0, [r8]);
        r8 = r8.emptyTransferLedger;
        r2 = Reflect.apply(r8, r0, []);
      }
      if (!(typeof r7 === "function")) {
        r11 = "Trying to call a non-function";
        r7 = H.invalid(r11);
      }
      r4 = r4[1];
      r0 = void 0;
      r4 = Reflect.apply(r4, r0, [r2]);
      if (!(r4 === r2)) {
        r2 = r6.set;
        r2 = Reflect.apply(r2, r6, [r5, r4]);
        r4 = r3[10];
        r2 = r4.add;
        r2 = Reflect.apply(r2, r4, [r5]);
        r2 = r3[14];
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r1 = r3[7];
          r2 = make22114(r3);
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[14] = r2;
        }
      }
      return r0;
    }, env);
  }

  // F22117
  function make22117(env) {
    return H.capture(function fn22117(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r2 = r5[2];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r2 = arg1;
      r3 = r5[1];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r2]);
      if (!(r6 === r2)) {
        r3 = env.p;
        r4 = r3[9];
        r2 = r4.set;
        r5 = r5[0];
        r2 = Reflect.apply(r2, r4, [r5, r6]);
        r4 = r3[10];
        r2 = r4.add;
        r2 = Reflect.apply(r2, r4, [r5]);
        r2 = r3[14];
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("setTimeout");
          r1 = r3[7];
          r2 = make22114(r3);
          r2 = Reflect.apply(r4, r0, [r2, r1]);
          r3[14] = r2;
        }
      }
      return r0;
    }, env);
  }

  // F22118
  function make22118(env) {
    return H.capture(function fn22118() {
      return void 0;
    }, env);
  }

  // F22119
  function make22119(env) {
    return H.capture(function fn22119() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[11];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[3];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F22120 · _loop
  function make22120(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env.p;
            r2 = H.scope(r3);
            r4 = arg1;
            r2[0] = r4;
            r4 = env;
            r5 = r4[0];
            r4 = make31487(r2);
            r7 = H.scope(r3);
            r7[0] = r5;
            r7[1] = r4;
            r6 = r3[9];
            r2 = r6.get;
            r2 = Reflect.apply(r2, r6, [r5]);
            r8 = make22115(r7);
            r7[2] = r8;
            if (r2) { block = 177; continue; }
            r10 = r3[11];
            r8 = r10.get;
            r9 = Reflect.apply(r8, r10, [r5]);
            if (r9) { block = 160; continue; }
            r8 = r3[17];
            r0 = void 0;
            r12 = Reflect.apply(r8, r0, [r5]);
            r11 = r12.then;
            r8 = make22117(r7);
            r12 = Reflect.apply(r11, r12, [r8]);
            r11 = r12.catch;
            r8 = make22118(r0);
            r11 = Reflect.apply(r11, r12, [r8]);
            r7[3] = r11;
            r8 = r10.set;
            r8 = Reflect.apply(r8, r10, [r5, r11]);
            r10 = r11.then;
            r8 = make22119(r7);
            r8 = Reflect.apply(r10, r11, [r8]);
            block = 247; continue;
          case 160:
            r8 = r9.then;
            r7 = make22116(r7);
            r7 = Reflect.apply(r8, r9, [r7]);
            block = 247; continue;
          case 177:
            r1 = void 0;
            r4 = Reflect.apply(r4, r1, [r2]);
            if (r4 === r2) { block = 247; continue; }
            r2 = r6.set;
            r2 = Reflect.apply(r2, r6, [r5, r4]);
            r4 = r3[10];
            r2 = r4.add;
            r2 = Reflect.apply(r2, r4, [r5]);
            r2 = r3[14];
            if (r2) { block = 247; continue; }
            r2 = globalThis;
            r4 = H.globalValue("setTimeout");
            r0 = r3[7];
            r2 = make22114(r3);
            r2 = Reflect.apply(r4, r1, [r2, r0]);
            r3[14] = r2;
          case 247:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22121
  function make22121(env) {
    return H.capture(function fn22121(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r2 = arg1;
      r1 = null;
      if (r2) {
        r3 = r2.trim;
        r3 = Reflect.apply(r3, r2, []);
        r1 = null;
        if (r3) {
          r1 = r2;
        }
      }
      r2 = env;
      r2[21] = r1;
      return r1;
    }, env);
  }

  // F22122
  function make22122(env) {
    return H.capture(function fn22122() {
      return null;
    }, env);
  }

  // F22123
  function make22123(env) {
    return H.capture(function fn22123(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r9 = arg1;
      if (r9) {
        r3 = env;
        r8 = r3[0];
        if (r9) {
          r3 = globalThis;
          r6 = H.globalValue("Number");
          r5 = r6.isFinite;
          r4 = r8.bytes;
          r4 = Reflect.apply(r5, r6, [r4]);
          if (r4) {
            r4 = r8.bytes;
            r0 = 0;
            if (!(r4 <= r0)) {
              r4 = env.p;
              r7 = r4[12];
              r6 = r7.push;
              r5 = {deviceId: null, entry: null, net: null};
              r5.deviceId = r9;
              r5.entry = r8;
              r8 = r4[19];
              r1 = void 0;
              r8 = Reflect.apply(r8, r1, []);
              r5.net = r8;
              r5 = Reflect.apply(r6, r7, [r5]);
              r5 = r4[13];
              if (!(r5)) {
                r5 = H.globalValue("setTimeout");
                r3 = r4[20];
                r2 = r4[8];
                r3 = Reflect.apply(r5, r1, [r3, r2]);
                r4[13] = r3;
              }
            }
          }
        }
      }
      r2 = void 0;
      return r2;
    }, env);
  }

  // F22124
  function make22124(env) {
    return H.capture(function fn22124() {
      return void 0;
    }, env);
  }

  // F22125
  function make22125(env) {
    return H.capture(function fn22125(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make31488(scope));
    }, env);
  }

  // F22126 · apply
  function make22126(env) {
    return H.capture(function apply() {
      const get_p = env.p;
      const value = get_p[9];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      const value3 = get_p[10];
      const get_delete2 = value3.delete;
      Reflect.apply(get_delete2, value3, [value2]);
      const value4 = get_p[15];
      const get_then = value4.then;
      const value5 = get_p[2];
      const get_default = value5.default;
      const value6 = make31489(env);
      const value7 = get_default(value6);
      const get_default2 = value5.default;
      const value8 = make31490(void 0);
      const value9 = get_default2(value8);
      const value10 = Reflect.apply(get_then, value4, [value7, value9]);
      get_p[15] = value10;
      return void 0;
    }, env);
  }

  // F31484 · ?anon_0_
  function make31484(env) {
    return H.capture(function fn31484(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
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
              if (r0 === r4) { block = 472; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = null;
              r8 = env.p;
              if (r6 === r7) { block = 438; continue; }
            case 51:
              handler = 410;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r11 === r6) { block = 130; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              r16 = r0;
              if (!(r3 === r4)) { block = 215; continue; }
              r1[3] = r11;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 410;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 116:
              handler = 410;
              r6 = r1[1];
              r1[3] = r11;
              r6[1] = r9;
              block = 230; continue;
            case 130:
              handler = 410;
              if (r3 === r5) { block = 401; continue; }
              if (r3 === r4) { block = 382; continue; }
              r1[2] = r8;
              r13 = H.scope(null);
              r1[1] = r13;
              r15 = r1[0];
              r13[0] = r15;
              r13[1] = r10;
              r13[2] = r10;
              r14 = r8[9];
              r12 = r14.get;
              r12 = Reflect.apply(r12, r14, [r15]);
              if (r12) { block = 363; continue; }
              r13[1] = r9;
              r13 = r8[4];
              r14 = Reflect.apply(r13, r10, []);
              r1[3] = r5;
              r16 = null;
              if (r14) { block = 316; continue; }
            case 215:
              handler = 410;
              r13 = r1[1];
              r13[1] = r16;
              r1[3] = r11;
              r6 = r13;
            case 230:
              handler = 410;
              r13 = r1[2];
              r17 = r13[0];
              r16 = r13[1];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r10, [r16]);
              r17 = r16.parseTransferLedger;
              r16 = r6[1];
              r16 = Reflect.apply(r17, r10, [r16]);
              r6[2] = r16;
              r18 = r13[9];
              r17 = r18.set;
              r16 = r6[0];
              r13 = r6[2];
              r13 = Reflect.apply(r17, r18, [r16, r13]);
              r13 = r6[2];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 316:
              handler = 410;
              r13 = r14.getItem;
              r6 = r8[16];
              r6 = Reflect.apply(r6, r10, [r15]);
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 363:
              handler = 410;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r12;
              return r6;
            case 382:
              handler = 410;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 401:
              handler = 410;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 410:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 429; continue; }
              r1[4] = r5;
              block = 51; continue;
            case 429:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 438:
              handler = -1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 458; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 458:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 470:
              handler = -1;
              throw r0;
            case 472:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31485
  function make31485(env) {
    return H.capture(function fn31485() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make36411(scope));
    }, env);
  }

  // F31486
  function make31486(env) {
    return H.capture(function fn31486() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make36412(scope));
    }, env);
  }

  // F31487
  function make31487(env) {
    return H.capture(function fn31487(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = arg1;
              r1 = env;
              r2 = r1[0];
              r1 = r2.values;
              r1 = Reflect.apply(r1, r2, []);
              r5 = r1;
              r2 = H.begin(r5);
              r4 = env.p;
              r3 = void 0;
              r1 = globalThis;
            case 32:
              handler = -1;
              r6 = r5;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 143; continue; }
              handler = 136;
              r8 = r4[0];
              r7 = r4[1];
              r7 = r7[0];
              r7 = Reflect.apply(r8, r3, [r7]);
              r10 = r7.appendTransferBytes;
              r9 = r0;
              r8 = H.globalValue("Date");
              r7 = r8.now;
              r8 = Reflect.apply(r7, r8, []);
              r7 = {};
              r14 = r6.entry;
              r15 = r7;
              r11 = H.spread(r15, r14);
              r11 = r6.bytes;
              H.own(r7, "bytes", r11);
              r12 = r6.net;
              r16 = void 0;
              r15 = r9;
              r14 = r8;
              r13 = r7;
              r0 = Reflect.apply(r10, r16, [r15, r14, r13, r12]);
              block = 32; continue;
            case 136:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 143:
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

  // F31488 · ?anon_0_
  function make31488(env) {
    return H.capture(function fn31488(arg1) {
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
              if (r0 === r4) { block = 305; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 268; continue; }
              handler = 257;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 159; continue; }
              r5 = 1;
              if (r3 === r5) { block = 150; continue; }
              if (r3 === r4) { block = 131; continue; }
              r5 = r1[1];
              r5[0] = r0;
              r7 = {days: null};
              r5 = r5[0];
              r9 = r5.days;
              r8 = r9.map;
              r5 = void 0;
              r5 = make36413(r5);
              r5 = Reflect.apply(r8, r9, [r5]);
              r7.days = r5;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 131:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 150:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 159:
              handler = 257;
              r5 = 1;
              if (r3 === r5) { block = 248; continue; }
              if (r3 === r4) { block = 229; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r9 = r1[0];
              r8 = void 0;
              r7[0] = r8;
              r7 = env.p;
              r7 = r7[17];
              r7 = Reflect.apply(r7, r8, [r9]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 229:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 248:
              handler = 257;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 257:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 268:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 303; continue; }
              if (r3 === r4) { block = 291; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 291:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 303:
              handler = -1;
              throw r0;
            case 305:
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

  // F31489
  function make31489(env) {
    return H.capture(function fn31489() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[0] = 0;
      scope[2] = 0;
      return H.generator(make36414(scope));
    }, env);
  }

  // F31490
  function make31490(env) {
    return H.capture(function fn31490() {
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make36415(scope));
    }, env);
  }

  // F36411 · ?anon_0_
  function make36411(env) {
    return H.capture(function fn36411() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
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
              if (r0 === r4) { block = 566; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r12 === r7) { block = 532; continue; }
            case 53:
              handler = 484;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 159; continue; }
              if (r5 === r12) { block = 139; continue; }
              if (r4 === r12) { block = 129; continue; }
              if (r3 === r5) { block = 120; continue; }
              if (r3 === r4) { block = 90; continue; }
              r1[5] = r5;
              block = 133; continue;
            case 90:
              handler = 484;
              r1[5] = r11;
              r12 = r1[0];
              H.close(r12, false);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 120:
              handler = 484;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 129:
              handler = 484;
              r1[5] = r5;
            case 133:
              handler = 484;
              r1[5] = r11;
              block = 255; continue;
            case 139:
              handler = 484;
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r13 = r1[0];
              H.close(r13, true);
              throw r12;
            case 159:
              handler = 484;
              if (r3 === r5) { block = 475; continue; }
              if (r3 === r4) { block = 456; continue; }
              r1[3] = r9;
              r13 = H.scope(null);
              r1[2] = r13;
              r13[0] = r10;
              r13[1] = r10;
              r13[2] = r10;
              r12 = r8[4];
              r12 = Reflect.apply(r12, r10, []);
              r13[0] = r12;
              if (r12) { block = 233; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 233:
              handler = 484;
              r12 = r9[0];
              r1[1] = r12;
              r13 = r12;
              r12 = H.begin(r13);
              r1[1] = r13;
              r1[0] = r12;
            case 255:
              handler = 484;
              r13 = r1[1];
              r12 = r1[0];
              step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
              r1[0] = r12;
              if (r12 === r10) { block = 437; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r1[5] = r5;
              r12[1] = r14;
              r13 = r13.p;
              r15 = r13[9];
              r14 = r15.get;
              r13 = r12[1];
              r13 = Reflect.apply(r14, r15, [r13]);
              r12[2] = r13;
              r12 = r12[2];
              if (r12) { block = 333; continue; }
              r1[5] = r11;
              block = 255; continue;
            case 333:
              handler = 484;
              r12 = r1[2];
              r13 = r1[3];
              r1[5] = r4;
              r15 = r12[0];
              r14 = r15.setItem;
              r16 = r13.p;
              r17 = r16[16];
              r13 = r12[1];
              r13 = Reflect.apply(r17, r10, [r13]);
              r17 = r16[0];
              r16 = r16[1];
              r16 = r16[0];
              r16 = Reflect.apply(r17, r10, [r16]);
              r16 = r16.serializeTransferLedger;
              r12 = r12[2];
              r12 = Reflect.apply(r16, r10, [r12]);
              r13 = Reflect.apply(r14, r15, [r13, r12]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r13;
              return r12;
            case 437:
              handler = 484;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: void 0, done: true};
              return r12;
            case 456:
              handler = 484;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 475:
              handler = 484;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 484:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 523; continue; }
              if (r5 === r12) { block = 514; continue; }
              r1[6] = r4;
              block = 53; continue;
            case 514:
              handler = -1;
              r1[6] = r5;
              block = 53; continue;
            case 523:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 532:
              handler = -1;
              if (r3 === r5) { block = 564; continue; }
              if (r3 === r4) { block = 552; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 552:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 564:
              handler = -1;
              throw r0;
            case 566:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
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

  // F36412 · ?anon_0_
  function make36412(env) {
    return H.capture(function fn36412() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36413
  function make36413(env) {
    return H.capture(function fn36413(arg1) {
      const value = {day: null, categories: null, details: null, nets: null};
      const get_day = arg1.day;
      value.day = get_day;
      const value2 = {};
      const get_categories = arg1.categories;
      H.spread(value2, get_categories);
      value.categories = value2;
      const value3 = {};
      const get_details = arg1.details;
      H.spread(value3, get_details);
      value.details = value3;
      const value4 = {};
      const get_nets = arg1.nets;
      H.spread(value4, get_nets);
      value.nets = value4;
      return value;
    }, env);
  }

  // F36414 · ?anon_0_
  function make36414(env) {
    return H.capture(function fn36414() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 324; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = void 0;
              r9 = env.p;
              r8 = r9.p;
              if (r6 === r7) { block = 290; continue; }
            case 53:
              handler = 262;
              r2 = r4;
              r1[0] = r4;
              r6 = r1[1];
              if (r11 === r6) { block = 141; continue; }
              if (r5 === r6) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 86; continue; }
              r1[2] = r11;
              block = 122; continue;
            case 86:
              handler = 262;
              r1[2] = r11;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 109:
              handler = 262;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 118:
              handler = 262;
              r1[2] = r11;
            case 122:
              handler = 262;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 141:
              handler = 262;
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 234; continue; }
              r6 = r8[4];
              r13 = Reflect.apply(r6, r10, []);
              if (r13) { block = 179; continue; }
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 179:
              handler = 262;
              r1[2] = r5;
              r12 = r13.removeItem;
              r14 = r8[16];
              r6 = r9[0];
              r6 = Reflect.apply(r14, r10, [r6]);
              r12 = Reflect.apply(r12, r13, [r6]);
              r1[1] = r4;
              r2 = r5;
              r1[0] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 234:
              handler = 262;
              r2 = r7;
              r1[0] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 253:
              handler = 262;
              r2 = r7;
              r1[0] = r7;
              throw r0;
            case 262:
              handler = -1;
              r6 = caught;
              r12 = r1[2];
              if (r11 === r12) { block = 281; continue; }
              r1[1] = r5;
              block = 53; continue;
            case 281:
              handler = -1;
              r2 = r7;
              r1[0] = r7;
              throw r6;
            case 290:
              handler = -1;
              if (r3 === r5) { block = 322; continue; }
              if (r3 === r4) { block = 310; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 310:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 322:
              handler = -1;
              throw r0;
            case 324:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36415 · ?anon_0_
  function make36415(env) {
    return H.capture(function fn36415() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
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
              if (r0 === r4) { block = 149; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 112; continue; }
              handler = 101;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 92; continue; }
              if (r3 === r4) { block = 73; continue; }
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 73:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 92:
              handler = 101;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 101:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 112:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 147; continue; }
              if (r3 === r4) { block = 135; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 135:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 147:
              handler = -1;
              throw r0;
            case 149:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r7 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r7);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1260(void 0);
};
