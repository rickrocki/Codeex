// Metro 2434 · useOutboxFlush
module.exports = function(H) {
  // F2435
  function make2435(env) {
    return H.capture(function module2434(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[6] = make16801(scope);
      scope[7] = make16802(scope);
      scope[8] = make16803(scope);
      scope[9] = make16804(scope);
      scope[10] = make16805(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useOutboxFlush = make16806(scope);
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
      const value6 = dependencies[0];
      const imported4 = metroRequire(value6);
      const get_default2 = imported4.default;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported4, [imported5]);
      scope[4] = value8;
      const global_Error = H.globalValue("Error");
      const value9 = H.derived(make16807(scope), global_Error);
      scope[11] = value9;
      scope[5] = value9;
      return void 0;
    }, env);
  }

  // F16801 · sendOutboxEntry
  function make16801(env) {
    return H.capture(function sendOutboxEntry(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[7];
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

  // F16802 · _sendOutboxEntry
  function make16802(env) {
    return H.capture(function _sendOutboxEntry() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27278(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[7] = r2;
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

  // F16803 · resolveOutboxApi
  function make16803(env) {
    return H.capture(function resolveOutboxApi(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = arg1;
      r3 = r4.entries;
      r7 = Reflect.apply(r3, r4, []);
      r5 = [];
      r6 = 0;
      r8 = r5;
      r0 = H.append(r8, r7, r6);
      r4 = r5.map;
      r1 = void 0;
      r3 = make27279(r1);
      r4 = Reflect.apply(r4, r5, [r3]);
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[7];
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.resolveOutboxDevice;
      r2 = arg2;
      r2 = r2.deviceId;
      r4 = Reflect.apply(r3, r1, [r4, r2]);
      if (!(r4)) {
        r2 = {api: null, legacy: false};
      } else {
        r3 = {api: null, legacy: null};
        r5 = r4.device;
        r5 = r5.api;
        r3.api = r5;
        r4 = r4.legacy;
        r3.legacy = r4;
        r2 = r3;
      }
      return r2;
    }, env);
  }

  // F16804 · applyNativeStates
  function make16804(env) {
    return H.capture(function applyNativeStates(arg1) {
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

  // F16805 · _applyNativeStates
  function make16805(env) {
    return H.capture(function _applyNativeStates() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27280(r4);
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

  // F16806 · useOutboxFlush
  function make16806(env) {
    return H.capture(function useOutboxFlush(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_useRef = value.useRef;
      const value2 = get_useRef(arg1);
      scope[1] = value2;
      value2.current = arg1;
      const get_useRef2 = value.useRef;
      const value3 = get_useRef2(null);
      scope[2] = value3;
      const get_useRef3 = value.useRef;
      const value4 = get_useRef3(null);
      scope[3] = value4;
      const get_useEffect = value.useEffect;
      const value5 = [];
      const value6 = make27281(scope);
      get_useEffect(value6, value5);
      const get_useEffect2 = value.useEffect;
      const value7 = [];
      value7[0] = arg1;
      const value8 = make27282(scope);
      get_useEffect2(value8, value7);
      return void 0;
    }, env);
  }

  // F16807 · OutboxImagesGoneError
  function make16807(env) {
    return H.capture(function OutboxImagesGoneError() {
      "use strict";
      const value = env[11];
      const value2 = H.proto(value);
      const get_target = new.target;
      return Reflect.construct(value2, arguments, get_target);
    }, env);
  }

  // F27278
  function make27278(env) {
    return H.capture(function fn27278(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[11] = 0;
      scope[12] = 0;
      scope[10] = 0;
      return H.generator(make34185(scope));
    }, env);
  }

  // F27279
  function make27279(env) {
    return H.capture(function fn27279(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r5 = r3;
      r1 = void 0;
      r0 = r5 === r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = {key: null, phoneId: null, currentInstanceId: null, api: null};
      r3.key = r5;
      r5 = r4.session;
      r5 = r5.deviceId;
      r3.phoneId = r5;
      r5 = r4.session;
      r5 = r5.instanceId;
      r3.currentInstanceId = r5;
      r3.api = r4;
      return r3;
    }, env);
  }

  // F27280
  function make27280(env) {
    return H.capture(function fn27280(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[7] = 0;
      scope[8] = 0;
      scope[6] = 0;
      return H.generator(make34186(scope));
    }, env);
  }

  // F27281
  function make27281(env) {
    return H.capture(function fn27281() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = H.scope(env);
            r3 = false;
            r4[0] = r3;
            r4[1] = r3;
            r2 = null;
            r4[2] = r2;
            r4[3] = r3;
            r4[4] = r3;
            r4[5] = r3;
            r0 = 0;
            r4[6] = r0;
            r5 = H.scope(r4);
            r6 = env.p;
            r7 = r6[2];
            r9 = r7.default;
            r1 = void 0;
            r8 = make37478(r5);
            r8 = Reflect.apply(r9, r1, [r8]);
            r5[0] = r8;
            r5 = make37479(r5);
            r4[7] = r5;
            r5 = H.scope(r4);
            r5[0] = r1;
            r8 = r7.default;
            r7 = make37480(r5);
            r7 = Reflect.apply(r8, r1, [r7]);
            r5[0] = r7;
            r5 = make37481(r5);
            r4[8] = r5;
            r7 = make34187(r4);
            r4[9] = r7;
            r8 = r6[0];
            r7 = r6[1];
            r9 = r7[14];
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.subscribeNativeOutboxSignal;
            r9 = make34188(r6);
            r9 = Reflect.apply(r10, r1, [r9]);
            r4[10] = r9;
            r9 = r7[8];
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.subscribeOutboxSignal;
            r9 = make34189(r4);
            r9 = Reflect.apply(r10, r1, [r9]);
            r4[11] = r9;
            r9 = r7[9];
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.onAppResume;
            r9 = make34190(r4);
            r9 = Reflect.apply(r10, r1, [r9]);
            r4[12] = r9;
            r9 = r7[15];
            r9 = Reflect.apply(r8, r1, [r9]);
            r10 = r9.subscribeNetworkChange;
            r9 = make34191(r4);
            r9 = Reflect.apply(r10, r1, [r9]);
            r4[13] = r9;
            r7 = r7[9];
            r7 = Reflect.apply(r8, r1, [r7]);
            r8 = r7.onAppLeave;
            r7 = make34192(r4);
            r7 = Reflect.apply(r8, r1, [r7]);
            r4[14] = r7;
            r7 = env;
            r7 = r7[2];
            r6 = make34193(r6);
            r7.current = r6;
            r6 = r4[2];
            if (r6) { block = 366; continue; }
            r6 = globalThis;
            r7 = H.globalValue("Date");
            r6 = r7.now;
            r6 = Reflect.apply(r6, r7, []);
            r4[6] = r6;
            r2 = true;
            r4[3] = r2;
            r4[4] = r3;
            r7 = Reflect.apply(r5, r1, [r2, r3]);
            r6 = r7.finally;
            r5 = make37482(r4);
            r5 = Reflect.apply(r6, r7, [r5]);
            r4[2] = r5;
            block = 386; continue;
          case 366:
            r5 = r4[3];
            if (!r5) { block = 380; continue; }
            r2 = r4[4];
            if (!r2) { block = 386; continue; }
          case 380:
            r2 = true;
            r4[5] = r2;
          case 386:
            r4 = make34194(r4);
            return r4;
        }
      }
    }, env);
  }

  // F27282
  function make27282(env) {
    return H.capture(function fn27282() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r4 = r2[0];
      r3 = r4.keys;
      r7 = Reflect.apply(r3, r4, []);
      r4 = [];
      r6 = 0;
      r8 = r4;
      r0 = H.append(r8, r7, r6);
      r3 = r4.sort;
      r5 = Reflect.apply(r3, r4, []);
      r4 = r5.join;
      r3 = "\n";
      r5 = Reflect.apply(r4, r5, [r3]);
      r4 = r2[3];
      r3 = r4.current;
      if (!(r5 === r3)) {
        r3 = r4.current;
        r4.current = r5;
        r1 = null;
        if (!(r3 === r1)) {
          r3 = r2[2];
          r2 = r3.current;
          if (!(r2 == r1)) {
            r2 = Reflect.apply(r2, r3, []);
          }
        }
        r1 = void 0;
        return r1;
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F34185 · ?anon_0_
  function make34185(env) {
    return H.capture(function fn34185(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, step;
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
              if (r0 === r4) { block = 1682; continue; }
              r0 = arg2;
              r3 = arg1;
              r20 = r2;
              r7 = 3;
              r5 = 1;
              r19 = 4;
              r18 = 0;
              r17 = void 0;
              r16 = "chat.outbox.empty";
              r15 = 7;
              r14 = 8;
              r13 = "base64";
              r12 = 6;
              r11 = "chat.outbox.imageMissing";
              r9 = env.p;
              r8 = 5;
              if (r20 === r7) { block = 1648; continue; }
            case 76:
              handler = 1587;
              r2 = r4;
              r1[12] = r4;
              r20 = r1[11];
              if (r18 === r20) { block = 675; continue; }
              if (r5 === r20) { block = 655; continue; }
              if (r4 === r20) { block = 602; continue; }
              if (r7 === r20) { block = 582; continue; }
              if (r19 === r20) { block = 531; continue; }
              if (r8 === r20) { block = 428; continue; }
              if (r12 === r20) { block = 228; continue; }
              if (r15 === r20) { block = 173; continue; }
              if (r3 === r5) { block = 164; continue; }
              if (!(r3 === r4)) { block = 181; continue; }
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 164:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 173:
              handler = 1587;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 200; continue; }
            case 181:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: void 0, done: true};
              return r20;
            case 200:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 219:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 228:
              handler = 1587;
              if (r3 === r5) { block = 419; continue; }
              if (r3 === r4) { block = 389; continue; }
              r24 = r1[7];
              r24[7] = r0;
              r1[10] = r4;
              r20 = r1[8];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[6];
              r20 = Reflect.apply(r21, r17, [r20]);
              r23 = r20.buildImageParts;
              r22 = r24[0];
              r20 = {mediaType: null, data: null, name: null};
              r21 = r24[6];
              r21 = r21.mediaType;
              r20.mediaType = r21;
              r21 = r24[7];
              r20.data = r21;
              r21 = r24[6];
              r21 = r21.name;
              r20.name = r21;
              r21 = [];
              r21[0] = r20;
              r20 = {inline: false, shouldStop: null};
              r24 = r24[2];
              r20.shouldStop = r24;
              r21 = Reflect.apply(r23, r17, [r22, r21, r20]);
              r1[11] = r8;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 389:
              handler = 1587;
              r1[10] = r18;
              r20 = r1[5];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 419:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 428:
              handler = 1587;
              if (r3 === r5) { block = 522; continue; }
              if (r3 === r4) { block = 492; continue; }
              r20 = r1[7];
              r20[8] = r0;
              r22 = r20[5];
              r21 = r22.push;
              r31 = r20[8];
              r20 = [];
              r32 = r20;
              r30 = 0;
              r23 = H.append(r32, r31, r30);
              r32 = r21;
              r31 = r20;
              r30 = r22;
              r20 = Reflect.apply(r32, r30, r31);
              r1[10] = r18;
              block = 1016; continue;
            case 492:
              handler = 1587;
              r1[10] = r18;
              r20 = r1[5];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 522:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 531:
              handler = 1587;
              r20 = r1[8];
              r1[10] = r4;
              r21 = r20[5];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.t;
              r32 = Reflect.apply(r20, r17, [r11]);
              r22 = void 0;
              r33 = void 0;
              r20 = Reflect.construct(r21, [r32]);
              throw r20;
            case 582:
              handler = 1587;
              r20 = r1[9];
              r6 = r20;
              r1[10] = r18;
              r21 = r1[5];
              H.close(r21, true);
              throw r20;
            case 602:
              handler = 1587;
              if (r3 === r5) { block = 646; continue; }
              r21 = r0;
              if (!(r3 === r4)) { block = 824; continue; }
              r1[10] = r18;
              r20 = r1[3];
              H.close(r20, false);
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 646:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 655:
              handler = 1587;
              r20 = r1[9];
              r6 = r20;
              r1[10] = r18;
              r22 = r1[3];
              H.close(r22, true);
              throw r20;
            case 675:
              handler = 1587;
              if (r3 === r5) { block = 1578; continue; }
              if (r3 === r4) { block = 1559; continue; }
              r1[8] = r9;
              r22 = H.scope(null);
              r1[7] = r22;
              r20 = r1[0];
              r22[0] = r20;
              r20 = r1[1];
              r22[1] = r20;
              r23 = r1[2];
              r22[2] = r23;
              r22[3] = r17;
              r22[4] = r17;
              r22[5] = r17;
              r22[6] = r17;
              r22[7] = r17;
              r22[8] = r17;
              r20 = r20.attachments;
              r1[4] = r20;
              r22 = r20;
              r20 = H.begin(r22);
              r1[4] = r22;
              r1[3] = r20;
            case 775:
              handler = 1587;
              r22 = r1[4];
              r20 = r1[3];
              step = H.next(r20); if (step) { r22 = step.value; } else { r20 = r22 = void 0; };
              r1[3] = r20;
              if (r20 === r17) { block = 976; continue; }
              r20 = r1[7];
              r1[10] = r5;
              r20[3] = r22;
              r20 = r20[3];
              r20 = r20.uri;
              r21 = false;
              if (r20) { block = 892; continue; }
            case 824:
              handler = 1587;
              r20 = r1[7];
              r20[4] = r21;
              r20 = r20[4];
              if (r20) { block = 886; continue; }
              r20 = r1[8];
              r21 = r20[5];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.t;
              r32 = Reflect.apply(r20, r17, [r11]);
              r22 = void 0;
              r33 = void 0;
              r20 = Reflect.construct(r21, [r32]);
              throw r20;
            case 886:
              handler = 1587;
              r1[10] = r18;
              block = 775; continue;
            case 892:
              handler = 1587;
              r20 = r1[7];
              r21 = r1[8];
              r21 = r21[4];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.exists;
              r20 = r20[3];
              r20 = r20.uri;
              r22 = Reflect.apply(r21, r22, [r20]);
              r21 = r22.catch;
              r20 = make37476(r17);
              r21 = Reflect.apply(r21, r22, [r20]);
              r1[11] = r4;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 976:
              handler = 1587;
              r20 = r1[7];
              r21 = [];
              r20[5] = r21;
              r20 = r20[1];
              r20 = r20.attachments;
              r1[6] = r20;
              r21 = r20;
              r20 = H.begin(r21);
              r1[6] = r21;
              r1[5] = r20;
            case 1016:
              handler = 1587;
              r21 = r1[6];
              r20 = r1[5];
              step = H.next(r20); if (step) { r21 = step.value; } else { r20 = r21 = void 0; };
              r1[5] = r20;
              if (r20 === r17) { block = 1184; continue; }
              r20 = r1[7];
              r1[10] = r4;
              r20[6] = r21;
              r20 = r20[2];
              r20 = Reflect.apply(r20, r17, []);
              if (r20) { block = 1140; continue; }
              r20 = r1[7];
              r20[7] = r17;
              r21 = r1[8];
              r1[10] = r7;
              r21 = r21[4];
              r21 = r21.default;
              r22 = r21.fs;
              r21 = r22.readFile;
              r20 = r20[6];
              r20 = r20.uri;
              r21 = Reflect.apply(r21, r22, [r20, r13]);
              r1[11] = r12;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1140:
              handler = 1587;
              r20 = r1[8];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.UploadCancelledError;
              r21 = void 0;
              r33 = r21;
              r20 = Reflect.construct(r20, []);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 1184:
              handler = 1587;
              r20 = r1[7];
              r20 = r20[2];
              r20 = Reflect.apply(r20, r17, []);
              if (r20) { block = 1515; continue; }
              r20 = r1[7];
              r20 = r20[1];
              r20 = r20.text;
              if (!r20) { block = 1259; continue; }
              r23 = r1[7];
              r22 = r23[5];
              r21 = r22.push;
              r20 = {type: "text", text: null};
              r23 = r23[1];
              r23 = r23.text;
              r20.text = r23;
              r20 = Reflect.apply(r21, r22, [r20]);
            case 1259:
              handler = 1587;
              r20 = r1[7];
              r20 = r20[5];
              r20 = r20.length;
              if (r20 === r18) { block = 1468; continue; }
              r20 = r1[7];
              r20 = r20[1];
              r21 = r20.subagentParentId;
              r20 = r1[7];
              r26 = r20[0];
              if (r21) { block = 1386; continue; }
              r27 = r26.sendContent;
              r21 = r20[1];
              r32 = r21.sessionId;
              r31 = r20[5];
              r21 = r20[1];
              r30 = r21.clientMessageId;
              r21 = r20[1];
              r29 = r21.mode;
              r21 = r20[1];
              r28 = r21.modelSelection;
              r33 = r26;
              r22 = Reflect.apply(r27, r33, [r32, r31, r30, r29, r28]);
              r1[11] = r14;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 1386:
              handler = 1587;
              r25 = r26.subagentPrompt;
              r21 = r20[1];
              r32 = r21.subagentParentId;
              r21 = r20[1];
              r31 = r21.sessionId;
              r30 = r20[5];
              r21 = r20[1];
              r29 = r21.clientMessageId;
              r20 = r20[1];
              r28 = r20.mode;
              r33 = r26;
              r21 = Reflect.apply(r25, r33, [r32, r31, r30, r29, r28]);
              r1[11] = r15;
              r2 = r5;
              r1[12] = r5;
              handler = -1;
              r20 = {value: null, done: false};
              r20.value = r21;
              return r20;
            case 1468:
              handler = 1587;
              r20 = r1[8];
              r21 = r20[5];
              r22 = r20[0];
              r20 = r20[1];
              r20 = r20[4];
              r20 = Reflect.apply(r22, r17, [r20]);
              r20 = r20.t;
              r32 = Reflect.apply(r20, r17, [r16]);
              r22 = void 0;
              r33 = void 0;
              r20 = Reflect.construct(r21, [r32]);
              throw r20;
            case 1515:
              handler = 1587;
              r20 = r1[8];
              r21 = r20[0];
              r20 = r20[1];
              r20 = r20[5];
              r20 = Reflect.apply(r21, r17, [r20]);
              r20 = r20.UploadCancelledError;
              r21 = void 0;
              r33 = r21;
              r20 = Reflect.construct(r20, []);
              r20 = H.isObject(r20) ? r20 : r21;
              throw r20;
            case 1559:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r0;
              return r20;
            case 1578:
              handler = 1587;
              r2 = r7;
              r1[12] = r7;
              throw r0;
            case 1587:
              handler = -1;
              r20 = caught;
              r6 = r20;
              r1[9] = r20;
              r20 = r1[10];
              if (r18 === r20) { block = 1639; continue; }
              if (r5 === r20) { block = 1630; continue; }
              if (r4 === r20) { block = 1621; continue; }
              r1[11] = r19;
              block = 76; continue;
            case 1621:
              handler = -1;
              r1[11] = r7;
              block = 76; continue;
            case 1630:
              handler = -1;
              r1[11] = r5;
              block = 76; continue;
            case 1639:
              handler = -1;
              r2 = r7;
              r1[12] = r7;
              throw r6;
            case 1648:
              handler = -1;
              if (r3 === r5) { block = 1680; continue; }
              if (r3 === r4) { block = 1668; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1668:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1680:
              handler = -1;
              throw r0;
            case 1682:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[12] = r0;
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

  // F34186 · ?anon_0_
  function make34186(env) {
    return H.capture(function fn34186(arg1) {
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
              r0 = r1[8];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1302; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = void 0;
              r14 = "accepted";
              r13 = "dropped";
              r12 = globalThis;
              r11 = "blocked";
              r10 = 4;
              r9 = "waiting";
              r8 = env.p;
              if (r17 === r7) { block = 1268; continue; }
            case 70:
              handler = 1233;
              r2 = r4;
              r1[8] = r4;
              r17 = r1[7];
              if (r16 === r17) { block = 279; continue; }
              if (r5 === r17) { block = 259; continue; }
              if (r4 === r17) { block = 203; continue; }
              if (r7 === r17) { block = 153; continue; }
              if (r3 === r5) { block = 144; continue; }
              if (!(r3 === r4)) { block = 652; continue; }
              r1[6] = r16;
              r17 = r1[1];
              H.close(r17, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 144:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 153:
              handler = 1233;
              if (r3 === r5) { block = 194; continue; }
              if (!(r3 === r4)) { block = 892; continue; }
              r1[6] = r16;
              r17 = r1[1];
              H.close(r17, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 194:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 203:
              handler = 1233;
              if (r3 === r5) { block = 250; continue; }
              if (r3 === r4) { block = 220; continue; }
              r1[6] = r16;
              block = 420; continue;
            case 220:
              handler = 1233;
              r1[6] = r16;
              r17 = r1[1];
              H.close(r17, false);
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 250:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 259:
              handler = 1233;
              r17 = r1[5];
              r6 = r17;
              r1[6] = r16;
              r18 = r1[1];
              H.close(r18, true);
              throw r17;
            case 279:
              handler = 1233;
              if (r3 === r5) { block = 1224; continue; }
              if (r3 === r4) { block = 1205; continue; }
              r1[4] = r8;
              r18 = H.scope(null);
              r1[3] = r18;
              r21 = r1[0];
              r18[0] = r15;
              r18[1] = r15;
              r18[2] = r15;
              r17 = r21.length;
              if (r17 === r16) { block = 1186; continue; }
              r20 = H.globalValue("Map");
              r19 = r21.map;
              r17 = make37477(r15);
              r23 = Reflect.apply(r19, r21, [r17]);
              r19 = void 0;
              r24 = r19;
              r17 = Reflect.construct(r20, [r23]);
              r17 = H.isObject(r17) ? r17 : r19;
              r18[0] = r17;
              r18 = r8[0];
              r17 = r8[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r15, [r17]);
              r17 = r17.listOutbox;
              r17 = Reflect.apply(r17, r15, []);
              r1[2] = r17;
              r18 = r17;
              r17 = H.begin(r18);
              r1[2] = r18;
              r1[1] = r17;
            case 420:
              handler = 1233;
              r18 = r1[2];
              r17 = r1[1];
              step = H.next(r17); if (step) { r18 = step.value; } else { r17 = r18 = void 0; };
              r1[1] = r17;
              if (r17 === r15) { block = 1167; continue; }
              r17 = r1[3];
              r1[6] = r5;
              r17[1] = r18;
              r20 = r17[0];
              r19 = r20.get;
              r18 = r17[1];
              r18 = r18.clientMessageId;
              r18 = Reflect.apply(r19, r20, [r18]);
              r17[2] = r18;
              r17 = r17[2];
              if (r17) { block = 496; continue; }
              r1[6] = r16;
              block = 420; continue;
            case 496:
              handler = 1233;
              r17 = r1[3];
              r17 = r17[2];
              r17 = r17.state;
              if (r17 === r14) { block = 1015; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r17 = r17.state;
              if (r17 === r13) { block = 1015; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r17 = r17.state;
              if (r17 === r11) { block = 847; continue; }
              r17 = r1[3];
              r18 = r17[2];
              r18 = r18.attempts;
              r17 = r17[1];
              r17 = r17.attempts;
              if (!(r18 === r17)) { block = 721; continue; }
              r17 = r1[3];
              r18 = r17[2];
              r18 = r18.nextAt;
              r17 = r17[1];
              r17 = r17.nextAt;
              if (!(r18 === r17)) { block = 721; continue; }
              r17 = r1[3];
              r17 = r17[2];
              r18 = r17.lastError;
              if (r18) { block = 634; continue; }
              r18 = void 0;
            case 634:
              handler = 1233;
              r17 = r1[3];
              r17 = r17[1];
              r17 = r17.lastError;
              if (!(r18 === r17)) { block = 721; continue; }
            case 652:
              handler = 1233;
              r19 = r1[3];
              r17 = r1[4];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r15, [r17]);
              r18 = r17.signalOutbox;
              r17 = {};
              H.own(r17, "type", r9);
              r19 = r19[1];
              r19 = r19.clientMessageId;
              H.own(r17, "clientMessageId", r19);
              r17 = Reflect.apply(r18, r15, [r17]);
              r1[6] = r16;
              block = 420; continue;
            case 721:
              handler = 1233;
              r20 = r1[3];
              r17 = r1[4];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r15, [r17]);
              r19 = r17.patchOutboxEntry;
              r17 = r20[1];
              r18 = r17.clientMessageId;
              r17 = {state: "waiting", attempts: null, nextAt: null, lastError: null};
              r21 = r20[2];
              r21 = r21.attempts;
              r17.attempts = r21;
              r21 = r20[2];
              r21 = r21.nextAt;
              r17.nextAt = r21;
              r20 = r20[2];
              r20 = r20.lastError;
              r17.lastError = r20;
              r18 = Reflect.apply(r19, r15, [r18, r17]);
              r1[7] = r10;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 847:
              handler = 1233;
              r17 = r1[3];
              r17 = r17[1];
              r17 = r17.state;
              if (!(r17 === r11)) { block = 901; continue; }
              r17 = r1[3];
              r18 = r17[1];
              r18 = r18.lastError;
              r17 = r17[2];
              r17 = r17.lastError;
              if (!(r18 === r17)) { block = 901; continue; }
            case 892:
              handler = 1233;
              r1[6] = r16;
              block = 420; continue;
            case 901:
              handler = 1233;
              r20 = r1[3];
              r17 = r1[4];
              r18 = r17[0];
              r17 = r17[1];
              r17 = r17[8];
              r17 = Reflect.apply(r18, r15, [r17]);
              r19 = r17.patchOutboxEntry;
              r17 = r20[1];
              r18 = r17.clientMessageId;
              r17 = {state: "blocked", lastError: null, nextAt: null};
              r20 = r20[2];
              r20 = r20.lastError;
              r17.lastError = r20;
              r20 = H.globalValue("Number");
              r20 = r20.MAX_SAFE_INTEGER;
              r17.nextAt = r20;
              r18 = Reflect.apply(r19, r15, [r18, r17]);
              r1[7] = r7;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1015:
              handler = 1233;
              r17 = r1[3];
              r18 = r1[4];
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[8];
              r18 = Reflect.apply(r19, r15, [r18]);
              r20 = r18.signalOutbox;
              r17 = r17[2];
              r17 = r17.state;
              r21 = r13;
              if (!(r17 === r14)) { block = 1065; continue; }
              r21 = r14;
            case 1065:
              handler = 1233;
              r19 = {type: null, clientMessageId: null};
              r17 = r1[3];
              r18 = r1[4];
              r19.type = r21;
              r21 = r17[1];
              r21 = r21.clientMessageId;
              r19.clientMessageId = r21;
              r19 = Reflect.apply(r20, r15, [r19]);
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[8];
              r18 = Reflect.apply(r19, r15, [r18]);
              r18 = r18.forgetOutboxEntry;
              r17 = r17[1];
              r17 = r17.clientMessageId;
              r18 = Reflect.apply(r18, r15, [r17]);
              r1[7] = r4;
              r2 = r5;
              r1[8] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 1167:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1186:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 1205:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 1224:
              handler = 1233;
              r2 = r7;
              r1[8] = r7;
              throw r0;
            case 1233:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[5] = r17;
              r17 = r1[6];
              if (r16 === r17) { block = 1259; continue; }
              r1[7] = r5;
              block = 70; continue;
            case 1259:
              handler = -1;
              r2 = r7;
              r1[8] = r7;
              throw r6;
            case 1268:
              handler = -1;
              if (r3 === r5) { block = 1300; continue; }
              if (r3 === r4) { block = 1288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1300:
              handler = -1;
              throw r0;
            case 1302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[8] = r0;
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

  // F34187 · align
  function make34187(env) {
    return H.capture(function align() {
    }, env);
  }

  // F34188
  function make34188(env) {
    return H.capture(function fn34188(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r6 = H.scope(env);
      r5 = arg1;
      r6[0] = r5;
      r3 = r5.id;
      r6[1] = r3;
      r4 = r5.type;
      r2 = "sending";
      if (!(r4 === r2)) {
        r4 = r5.type;
        r2 = "waiting";
        if (!(r4 === r2)) {
          r4 = r5.type;
          r2 = "accepted";
          if (!(r4 === r2)) {
            r4 = r5.type;
            r2 = "dropped";
            if (!(r4 === r2)) {
              r4 = r5.type;
              r2 = "blocked";
              if (!(!(r4 === r2))) {
                r4 = r1[0];
                r2 = r1[1];
                r2 = r2[8];
                r0 = void 0;
                r2 = Reflect.apply(r4, r0, [r2]);
                r4 = r2.patchOutboxEntry;
                r2 = {state: "blocked", lastError: null, nextAt: null};
                r7 = r5.error;
                r2.lastError = r7;
                r7 = globalThis;
                r7 = H.globalValue("Number");
                r7 = r7.MAX_SAFE_INTEGER;
                r2.nextAt = r7;
                r7 = Reflect.apply(r4, r0, [r3, r2]);
                r4 = r7.then;
                r2 = make37485(r6);
                r2 = Reflect.apply(r4, r7, [r2]);
              }
              r0 = void 0;
              return r0;
            }
            r4 = r1[0];
            r2 = r1[1];
            r7 = r2[8];
            r0 = void 0;
            r7 = Reflect.apply(r4, r0, [r7]);
            r8 = r7.signalOutbox;
            r7 = {type: "dropped", clientMessageId: null};
            r7.clientMessageId = r3;
            r7 = Reflect.apply(r8, r0, [r7]);
            r2 = r2[8];
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2.forgetOutboxEntry;
            r2 = Reflect.apply(r2, r0, [r3]);
            return r0;
          }
          r4 = r1[0];
          r2 = r1[1];
          r7 = r2[8];
          r0 = void 0;
          r7 = Reflect.apply(r4, r0, [r7]);
          r8 = r7.signalOutbox;
          r7 = {type: "accepted", clientMessageId: null};
          r7.clientMessageId = r3;
          r7 = Reflect.apply(r8, r0, [r7]);
          r2 = r2[8];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.forgetOutboxEntry;
          r2 = Reflect.apply(r2, r0, [r3]);
          return r0;
        }
        r4 = r1[0];
        r2 = r1[1];
        r7 = r2[8];
        r0 = void 0;
        r7 = Reflect.apply(r4, r0, [r7]);
        r8 = r7.signalOutbox;
        r7 = {type: "waiting", clientMessageId: null};
        r7.clientMessageId = r3;
        r7 = Reflect.apply(r8, r0, [r7]);
        r7 = r2[8];
        r7 = Reflect.apply(r4, r0, [r7]);
        r7 = r7.listOutbox;
        r8 = Reflect.apply(r7, r0, []);
        r7 = r8.find;
        r6 = make37483(r6);
        r6 = Reflect.apply(r7, r8, [r6]);
        r7 = r5.error;
        if (r7) {
          if (r6) {
            r7 = r6.lastError;
            r6 = r5.error;
            if (!(r7 === r6)) {
              r2 = r2[8];
              r2 = Reflect.apply(r4, r0, [r2]);
              r4 = r2.patchOutboxEntry;
              r2 = {lastError: null};
              r5 = r5.error;
              r2.lastError = r5;
              r5 = Reflect.apply(r4, r0, [r3, r2]);
              r4 = r5.catch;
              r2 = make37484(r0);
              r2 = Reflect.apply(r4, r5, [r2]);
            }
          }
        }
        return r0;
      }
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[8];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.signalOutbox;
      r1 = {type: "sending", clientMessageId: null};
      r1.clientMessageId = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F34189
  function make34189(env) {
    return H.capture(function fn34189(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = H.scope(env);
      r2 = arg1;
      r1[0] = r2;
      r4 = r2.type;
      r3 = "resend";
      if (!(r4 === r3)) {
        r4 = r2.type;
        r3 = "blocked";
        if (!(r4 === r3)) {
          r4 = r2.type;
          r3 = "dropped";
          if (!(!(r4 === r3))) {
            r4 = r2.reason;
            r3 = "trimmed";
            if (!(!(r4 === r3))) {
              r5 = env.p.p;
              r4 = r5[0];
              r3 = r5[1];
              r3 = r3[13];
              r0 = void 0;
              r3 = Reflect.apply(r4, r0, [r3]);
              r4 = r3.showToast;
              r3 = {text: null, tone: "warn"};
              r6 = r5[0];
              r5 = r5[1];
              r5 = r5[4];
              r5 = Reflect.apply(r6, r0, [r5]);
              r6 = r5.t;
              r5 = "chat.outbox.trimmed";
              r5 = Reflect.apply(r6, r0, [r5]);
              r3.text = r5;
              r3 = Reflect.apply(r4, r0, [r3]);
            }
          }
          r0 = void 0;
          return r0;
        }
        r5 = env.p.p;
        r4 = r5[0];
        r3 = r5[1];
        r3 = r3[13];
        r0 = void 0;
        r3 = Reflect.apply(r4, r0, [r3]);
        r3 = r3.showToast;
        r4 = r2.error;
        r6 = r5[0];
        r5 = r5[1];
        r5 = r5[4];
        r5 = Reflect.apply(r6, r0, [r5]);
        r6 = r5.t;
        if (!(r4)) {
          r4 = "chat.outbox.blockedBare";
          r4 = Reflect.apply(r6, r0, [r4]);
        } else {
          r5 = {reason: null};
          r2 = r2.error;
          r5.reason = r2;
          r2 = "chat.outbox.blocked";
          r4 = Reflect.apply(r6, r0, [r2, r5]);
        }
        r2 = {text: null, tone: "warn"};
        r2.text = r4;
        r2 = Reflect.apply(r3, r0, [r2]);
        return r0;
      }
      r3 = env.p.p;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[8];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.listOutbox;
      r5 = Reflect.apply(r2, r0, []);
      r4 = r5.find;
      r2 = make37486(r1);
      r2 = Reflect.apply(r4, r5, [r2]);
      r1[1] = r2;
      if (!(r2)) {
        return r0;
      }
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[16];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.runResumeWork;
      r5 = r2.clientMessageId;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r3 = r2.concat;
      r2 = "outbox:";
      r3 = Reflect.apply(r3, r2, [r5]);
      r2 = {timeoutMs: 180000};
      r1 = make37487(r1);
      r3 = Reflect.apply(r4, r0, [r3, r1, r2]);
      r2 = r3.catch;
      r1 = make37488(r0);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r0;
    }, env);
  }

  // F34190
  function make34190(env) {
    return H.capture(function fn34190(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r7 = arg1;
            r4 = r3[4];
            if (r4) { block = 19; continue; }
            r4 = r7.manual;
          case 19:
            if (r4) { block = 37; continue; }
            r6 = r7.kind;
            r5 = "long";
            r4 = r6 === r5;
          case 37:
            if (r4) { block = 75; continue; }
            r5 = globalThis;
            r6 = H.globalValue("Date");
            r5 = r6.now;
            r6 = Reflect.apply(r5, r6, []);
            r5 = r3[6];
            r5 = r6 - r5;
            r0 = 30000;
            r4 = r5 >= r0;
          case 75:
            r5 = r3[9];
            r6 = r7.manual;
            if (r6) { block = 103; continue; }
            r8 = r7.kind;
            r7 = "long";
            r6 = r8 === r7;
          case 103:
            if (typeof r5 === "function") { block = 121; continue; }
            r10 = "Trying to call a non-function";
            r5 = H.invalid(r10);
          case 121:
            r2 = void 0;
            if (!(r4 === r2)) { block = 129; continue; }
            r4 = true;
          case 129:
            if (!(r6 === r2)) { block = 135; continue; }
            r6 = false;
          case 135:
            r5 = r3[2];
            if (r5) { block = 208; continue; }
            if (!r4) { block = 166; continue; }
            r5 = globalThis;
            r7 = H.globalValue("Date");
            r5 = r7.now;
            r5 = Reflect.apply(r5, r7, []);
            r3[6] = r5;
          case 166:
            r3[3] = r4;
            r1 = false;
            r3[4] = r1;
            r5 = r3[8];
            r7 = Reflect.apply(r5, r2, [r4, r6]);
            r6 = r7.finally;
            r5 = make37482(r3);
            r5 = Reflect.apply(r6, r7, [r5]);
            r3[2] = r5;
            block = 231; continue;
          case 208:
            if (!r4) { block = 231; continue; }
            r4 = r3[3];
            if (!r4) { block = 225; continue; }
            r1 = r3[4];
            if (!r1) { block = 231; continue; }
          case 225:
            r1 = true;
            r3[5] = r1;
          case 231:
            return r2;
        }
      }
    }, env);
  }

  // F34191
  function make34191(env) {
    return H.capture(function fn34191(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = "restored";
            r3 = arg1;
            if (!(r3 === r4)) { block = 170; continue; }
            r3 = env.p.p;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[9];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.isAppActive;
            r3 = Reflect.apply(r3, r1, []);
            if (!r3) { block = 170; continue; }
            r3 = env;
            r4 = r3[9];
            if (typeof r4 === "function") { block = 76; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 76:
            r4 = r3[2];
            if (r4) { block = 148; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r4 = Reflect.apply(r4, r5, []);
            r3[6] = r4;
            r0 = true;
            r3[3] = r0;
            r2 = false;
            r3[4] = r2;
            r4 = r3[8];
            r6 = Reflect.apply(r4, r1, [r0, r0]);
            r5 = r6.finally;
            r4 = make37482(r3);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[2] = r4;
            block = 168; continue;
          case 148:
            r4 = r3[3];
            if (!r4) { block = 162; continue; }
            r0 = r3[4];
            if (!r0) { block = 168; continue; }
          case 162:
            r0 = true;
            r3[5] = r0;
          case 168:
            return r1;
          case 170:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F34192
  function make34192(env) {
    return H.capture(function fn34192() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r1 = env;
      r2 = r1[2];
      if (r2) {
        r0 = true;
        r1[4] = r0;
      }
      r1 = env.p.p;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[16];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.cancelResumeWork;
      r1 = "outbox:";
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F34193
  function make34193(env) {
    return H.capture(function fn34193() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[14];
      const value4 = value(value3);
      const get_syncNativeOutbox = value4.syncNativeOutbox;
      const value5 = value2[8];
      const value6 = value(value5);
      const get_listOutbox = value6.listOutbox;
      const value7 = get_listOutbox();
      return get_syncNativeOutbox(value7);
    }, env);
  }

  // F34194
  function make34194(env) {
    return H.capture(function fn34194() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r0 = true;
      r2[0] = r0;
      r3 = env.p.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[16];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.cancelResumeWork;
      r3 = "outbox:";
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r2[14];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[10];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[11];
      r3 = Reflect.apply(r3, r0, []);
      r3 = r2[13];
      r3 = Reflect.apply(r3, r0, []);
      r2 = r2[12];
      r2 = Reflect.apply(r2, r0, []);
      r2 = env.p;
      r2 = r2[2];
      r3 = r2.current;
      if (r3) {
        r1 = null;
        r2.current = r1;
      }
      return r0;
    }, env);
  }

  // F37476
  function make37476(env) {
    return H.capture(function fn37476() {
      return false;
    }, env);
  }

  // F37477
  function make37477(env) {
    return H.capture(function fn37477(arg1) {
      const get_id = arg1.id;
      const value = [];
      value[0] = get_id;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F37478
  function make37478(env) {
    return H.capture(function fn37478(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make38585(scope));
    }, env);
  }

  // F37479 · flushOutboxEntry
  function make37479(env) {
    return H.capture(function flushOutboxEntry(arg1, arg2) {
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

  // F37480
  function make37480(env) {
    return H.capture(function fn37480(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[15] = 0;
      scope[16] = 0;
      scope[13] = 0;
      const value2 = H.generator(make38586(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F37481 · alignOnce
  function make37481(env) {
    return H.capture(function alignOnce(arg1) {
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

  // F37482
  function make37482(env) {
    return H.capture(function fn37482() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r0 = null;
            r3[2] = r0;
            r2 = false;
            r3[3] = r2;
            r0 = r3[5];
            if (!r0) { block = 186; continue; }
            r0 = r3[0];
            if (r0) { block = 186; continue; }
            r4 = env.p.p;
            r5 = r4[0];
            r4 = r4[1];
            r4 = r4[9];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.isAppActive;
            r4 = Reflect.apply(r4, r1, []);
            if (!r4) { block = 186; continue; }
            r3[5] = r2;
            r4 = r3[9];
            if (typeof r4 === "function") { block = 96; continue; }
            r8 = "Trying to call a non-function";
            r4 = H.invalid(r8);
          case 96:
            r4 = r3[2];
            if (r4) { block = 166; continue; }
            r4 = globalThis;
            r5 = H.globalValue("Date");
            r4 = r5.now;
            r4 = Reflect.apply(r4, r5, []);
            r3[6] = r4;
            r0 = true;
            r3[3] = r0;
            r3[4] = r2;
            r4 = r3[8];
            r6 = Reflect.apply(r4, r1, [r0, r2]);
            r5 = r6.finally;
            r4 = make37482(r3);
            r4 = Reflect.apply(r5, r6, [r4]);
            r3[2] = r4;
            block = 186; continue;
          case 166:
            r4 = r3[3];
            if (!r4) { block = 180; continue; }
            r0 = r3[4];
            if (!r0) { block = 186; continue; }
          case 180:
            r0 = true;
            r3[5] = r0;
          case 186:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37483
  function make37483(env) {
    return H.capture(function fn37483(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[1];
      return get_clientMessageId === value;
    }, env);
  }

  // F37484
  function make37484(env) {
    return H.capture(function fn37484() {
      return void 0;
    }, env);
  }

  // F37485
  function make37485(env) {
    return H.capture(function fn37485() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[8];
      const value4 = value(value3);
      const get_signalOutbox = value4.signalOutbox;
      const value5 = {type: "blocked", clientMessageId: null, error: null};
      const value6 = env[1];
      value5.clientMessageId = value6;
      const value7 = env[0];
      const get_error = value7.error;
      value5.error = get_error;
      return get_signalOutbox(value5);
    }, env);
  }

  // F37486
  function make37486(env) {
    return H.capture(function fn37486(arg1) {
      const get_clientMessageId = arg1.clientMessageId;
      const value = env[0];
      const get_clientMessageId2 = value.clientMessageId;
      return get_clientMessageId === get_clientMessageId2;
    }, env);
  }

  // F37487
  function make37487(env) {
    return H.capture(function fn37487(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[1];
      return value(value2, arg1);
    }, env);
  }

  // F37488
  function make37488(env) {
    return H.capture(function fn37488() {
      return void 0;
    }, env);
  }

  // F38585 · ?anon_0_
  function make38585(env) {
    return H.capture(function fn38585(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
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
              if (r0 === r4) { block = 2729; continue; }
              r0 = arg2;
              r3 = arg1;
              r23 = r2;
              r7 = 3;
              r22 = 0;
              r21 = void 0;
              r5 = 1;
              r20 = globalThis;
              r19 = "waiting";
              r18 = env.p;
              r17 = r18.p;
              r16 = 8;
              r15 = 9;
              r14 = null;
              r13 = 4;
              r12 = 5;
              r11 = 6;
              r10 = "unknown";
              r9 = "delivered";
              r8 = 7;
              if (r23 === r7) { block = 2695; continue; }
            case 87:
              handler = 2660;
              r2 = r4;
              r1[7] = r4;
              r23 = r1[6];
              if (r22 === r23) { block = 2084; continue; }
              if (r5 === r23) { block = 2045; continue; }
              if (r4 === r23) { block = 1388; continue; }
              if (r7 === r23) { block = 888; continue; }
              if (r13 === r23) { block = 761; continue; }
              if (r12 === r23) { block = 634; continue; }
              if (r11 === r23) { block = 517; continue; }
              if (r8 === r23) { block = 390; continue; }
              if (r16 === r23) { block = 263; continue; }
              if (r3 === r5) { block = 254; continue; }
              if (r3 === r4) { block = 235; continue; }
              r25 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.signalOutbox;
              r23 = {type: "waiting", clientMessageId: null};
              r25 = r25[0];
              r25 = r25.clientMessageId;
              r23.clientMessageId = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              block = 466; continue;
            case 235:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 254:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 263:
              handler = 2660;
              if (r3 === r5) { block = 381; continue; }
              if (r3 === r4) { block = 362; continue; }
              r25 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.signalOutbox;
              r23 = {type: "blocked", clientMessageId: null, error: null};
              r26 = r25[0];
              r26 = r26.clientMessageId;
              r23.clientMessageId = r26;
              r25 = r25[5];
              r23.error = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 362:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 381:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 390:
              handler = 2660;
              if (r3 === r5) { block = 508; continue; }
              if (r3 === r4) { block = 485; continue; }
              r25 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.signalOutbox;
              r23 = {type: "accepted", clientMessageId: null};
              r25 = r25[0];
              r25 = r25.clientMessageId;
              r23.clientMessageId = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              r1[5] = r22;
            case 466:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 485:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 508:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 517:
              handler = 2660;
              if (r3 === r5) { block = 625; continue; }
              if (r3 === r4) { block = 602; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.forgetOutboxEntry;
              r23 = r23[0];
              r23 = r23.clientMessageId;
              r24 = Reflect.apply(r24, r21, [r23]);
              r1[6] = r8;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 602:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 625:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 634:
              handler = 2660;
              if (r3 === r5) { block = 752; continue; }
              if (r3 === r4) { block = 729; continue; }
              r25 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.signalOutbox;
              r23 = {type: "waiting", clientMessageId: null};
              r25 = r25[0];
              r25 = r25.clientMessageId;
              r23.clientMessageId = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 729:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 752:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 761:
              handler = 2660;
              if (r3 === r5) { block = 879; continue; }
              if (r3 === r4) { block = 856; continue; }
              r25 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r24 = r23.signalOutbox;
              r23 = {type: "accepted", clientMessageId: null};
              r25 = r25[0];
              r25 = r25.clientMessageId;
              r23.clientMessageId = r25;
              r23 = Reflect.apply(r24, r21, [r23]);
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 856:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 879:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 888:
              handler = 2660;
              if (r3 === r5) { block = 1379; continue; }
              if (r3 === r4) { block = 1356; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r23[3] = r0;
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[7];
              r24 = Reflect.apply(r25, r21, [r24]);
              r26 = r24.deliveryVerdict;
              r24 = r23[3];
              r25 = r24.reply;
              r24 = r23[3];
              r24 = r24.code;
              r24 = Reflect.apply(r26, r21, [r25, r24]);
              r23[4] = r24;
              r23 = r23[1];
              r23 = r23.aborted;
              if (r23) { block = 1333; continue; }
              r24 = r1[3];
              r23 = r24.p;
              r23 = r23[0];
              if (r23) { block = 1333; continue; }
              r23 = r1[2];
              r25 = r23[4];
              if (r25 === r9) { block = 1264; continue; }
              r25 = r23[4];
              if (r25 === r10) { block = 1137; continue; }
              r25 = r23[1];
              r25 = r25.aborted;
              if (r25) { block = 1114; continue; }
              r26 = r1[3];
              r25 = r26.p;
              r25 = r25[0];
              if (r25) { block = 1114; continue; }
              r25 = r1[2];
              r26 = r26.p.p.p;
              r28 = r26[6];
              r27 = r25[2];
              r26 = r25[0];
              r25 = make39067(r25);
              r26 = Reflect.apply(r28, r21, [r27, r26, r25]);
              r1[6] = r11;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1114:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 1137:
              handler = 2660;
              r28 = r24.p.p.p;
              r26 = r28[0];
              r25 = r28[1];
              r25 = r25[8];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.patchOutboxEntry;
              r25 = r23[0];
              r26 = r25.clientMessageId;
              r25 = {nextAt: null};
              r30 = H.globalValue("Date");
              r29 = r30.now;
              r29 = Reflect.apply(r29, r30, []);
              r30 = r28[0];
              r28 = r28[1];
              r28 = r28[7];
              r28 = Reflect.apply(r30, r21, [r28]);
              r28 = r28.outboxBackoffMs;
              r28 = Reflect.apply(r28, r21, [r22]);
              r28 = r29 + r28;
              r25.nextAt = r28;
              r26 = Reflect.apply(r27, r21, [r26, r25]);
              r1[6] = r12;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r25 = {value: null, done: false};
              r25.value = r26;
              return r25;
            case 1264:
              handler = 2660;
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.forgetOutboxEntry;
              r23 = r23[0];
              r23 = r23.clientMessageId;
              r24 = Reflect.apply(r24, r21, [r23]);
              r1[6] = r13;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1333:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 1356:
              handler = 2660;
              r1[5] = r22;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 1379:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1388:
              handler = 2660;
              r24 = r1[2];
              r23 = r1[3];
              r25 = r1[4];
              r6 = r25;
              r1[5] = r22;
              r24[9] = r25;
              r24 = r24[9];
              r23 = r23.p.p.p;
              r25 = r23[0];
              r23 = r23[1];
              r23 = r23[5];
              r23 = Reflect.apply(r25, r21, [r23]);
              r23 = r23.UploadCancelledError;
              r23 = r24 instanceof r23;
              if (r23) { block = 2026; continue; }
              r23 = r1[2];
              r23 = r23[1];
              r23 = r23.aborted;
              if (r23) { block = 2026; continue; }
              r23 = r1[3];
              r24 = r23.p;
              r24 = r24[0];
              if (r24) { block = 2026; continue; }
              r24 = r1[2];
              r23 = r23.p.p.p;
              r26 = r23[0];
              r25 = r23[1];
              r25 = r25[11];
              r25 = Reflect.apply(r26, r21, [r25]);
              r27 = r25.errMsg;
              r26 = r24[9];
              r28 = r23[0];
              r25 = r23[1];
              r25 = r25[4];
              r25 = Reflect.apply(r28, r21, [r25]);
              r25 = r25.t;
              r25 = Reflect.apply(r27, r21, [r26, r25]);
              r24[5] = r25;
              r24 = r24[9];
              r23 = r23[5];
              r23 = r24 instanceof r23;
              if (r23) { block = 1914; continue; }
              r23 = r1[2];
              r24 = r1[3];
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[12];
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r24.blocksOutboxRetry;
              r23 = r23[9];
              r23 = Reflect.apply(r24, r21, [r23]);
              if (r23) { block = 1914; continue; }
              r23 = r1[2];
              r23 = r23[9];
              r25 = r23 == r14;
              r24 = void 0;
              if (r25) { block = 1647; continue; }
              r24 = r23.code;
            case 1647:
              handler = 2660;
              r23 = r1[2];
              r23[6] = r24;
              r25 = r23[6];
              r24 = typeof r25 === "string";
              if (!(typeof r25 === "string")) { block = 1700; continue; }
              r26 = new RegExp("^http-(?:408|429|5\\d\\d)$", "");
              r25 = r26.test;
              r23 = r23[6];
              r24 = Reflect.apply(r25, r26, [r23]);
            case 1700:
              handler = 2660;
              r23 = r1[2];
              r23[7] = r24;
              r24 = r23[7];
              r23 = r23[0];
              r23 = r23.attempts;
              if (r24) { block = 1730; continue; }
              r24 = r23;
              block = 1734; continue;
            case 1730:
              handler = 2660;
              r24 = r23 + r5;
            case 1734:
              handler = 2660;
              r26 = r1[2];
              r23 = r1[3];
              r26[8] = r24;
              r27 = r23.p.p.p;
              r24 = r27[0];
              r23 = r27[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r25 = r23.patchOutboxEntry;
              r23 = r26[0];
              r24 = r23.clientMessageId;
              r23 = {attempts: null, nextAt: null, lastError: null};
              r28 = r26[8];
              r23.attempts = r28;
              r29 = H.globalValue("Date");
              r28 = r29.now;
              r28 = Reflect.apply(r28, r29, []);
              r29 = r27[0];
              r27 = r27[1];
              r27 = r27[7];
              r27 = Reflect.apply(r29, r21, [r27]);
              r29 = r27.outboxBackoffMs;
              r26 = r26[7];
              r27 = 0;
              if (!r26) { block = 1856; continue; }
              r26 = r1[2];
              r27 = r26[8];
            case 1856:
              handler = 2660;
              r26 = r1[2];
              r27 = Reflect.apply(r29, r21, [r27]);
              r27 = r28 + r27;
              r23.nextAt = r27;
              r26 = r26[5];
              r23.lastError = r26;
              r24 = Reflect.apply(r25, r21, [r24, r23]);
              r1[6] = r15;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 1914:
              handler = 2660;
              r26 = r1[2];
              r23 = r1[3];
              r23 = r23.p.p.p;
              r24 = r23[0];
              r23 = r23[1];
              r23 = r23[8];
              r23 = Reflect.apply(r24, r21, [r23]);
              r25 = r23.patchOutboxEntry;
              r23 = r26[0];
              r24 = r23.clientMessageId;
              r23 = {state: "blocked", lastError: null, nextAt: null};
              r26 = r26[5];
              r23.lastError = r26;
              r26 = H.globalValue("Number");
              r26 = r26.MAX_SAFE_INTEGER;
              r23.nextAt = r26;
              r24 = Reflect.apply(r25, r21, [r24, r23]);
              r1[6] = r16;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 2026:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 2045:
              handler = 2660;
              if (r3 === r5) { block = 2075; continue; }
              if (!(r3 === r4)) { block = 2334; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 2075:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2084:
              handler = 2660;
              if (r3 === r5) { block = 2651; continue; }
              if (r3 === r4) { block = 2632; continue; }
              r1[3] = r18;
              r25 = H.scope(r17);
              r1[2] = r25;
              r23 = r1[0];
              r25[0] = r23;
              r24 = r1[1];
              r25[1] = r24;
              r25[2] = r21;
              r25[3] = r21;
              r25[4] = r21;
              r25[5] = r21;
              r25[6] = r21;
              r25[7] = r21;
              r25[8] = r21;
              r26 = r17[0];
              if (r26) { block = 2613; continue; }
              r24 = r24.aborted;
              if (r24) { block = 2613; continue; }
              r27 = r18.p.p.p;
              r26 = r27[0];
              r24 = r27[1];
              r24 = r24[9];
              r24 = Reflect.apply(r26, r21, [r24]);
              r24 = r24.isAppActive;
              r24 = Reflect.apply(r24, r21, []);
              if (!r24) { block = 2613; continue; }
              r24 = r23.state;
              if (!(r24 === r19)) { block = 2594; continue; }
              r26 = r23.nextAt;
              r28 = H.globalValue("Date");
              r24 = r28.now;
              r24 = Reflect.apply(r24, r28, []);
              if (r26 > r24) { block = 2594; continue; }
              r24 = r23.inflightSince;
              if (r24) { block = 2594; continue; }
              r26 = r27[8];
              r24 = r18.p.p;
              r24 = r24[1];
              r24 = r24.current;
              r24 = Reflect.apply(r26, r21, [r24, r23]);
              r26 = r24.api;
              r25[2] = r26;
              r24 = r24.legacy;
              if (r26) { block = 2328; continue; }
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r25 = {value: void 0, done: true};
              return r25;
            case 2328:
              handler = 2660;
              if (r24) { block = 2489; continue; }
            case 2334:
              handler = 2660;
              r28 = r1[2];
              r24 = r1[3];
              r24 = r24.p.p.p;
              r25 = r24[0];
              r24 = r24[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
              r25 = r24.signalOutbox;
              r24 = {type: "sending", clientMessageId: null};
              r28 = r28[0];
              r28 = r28.clientMessageId;
              r24.clientMessageId = r28;
              r24 = Reflect.apply(r25, r21, [r24]);
              r24 = r1[2];
              r1[5] = r5;
              r29 = r24[2];
              r28 = r29.sessionDelivery;
              r25 = r24[0];
              r25 = r25.sessionId;
              r24 = r24[0];
              r24 = r24.clientMessageId;
              r29 = Reflect.apply(r28, r29, [r25, r24]);
              r28 = r29.then;
              r25 = make39066(r21);
              r24 = make39065(r21);
              r25 = Reflect.apply(r28, r29, [r24, r25]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 2489:
              handler = 2660;
              r25 = r27[0];
              r24 = r27[1];
              r24 = r24[8];
              r24 = Reflect.apply(r25, r21, [r24]);
              r25 = r24.patchOutboxEntry;
              r24 = r23.clientMessageId;
              r23 = {deviceId: null};
              r28 = r27[0];
              r27 = r27[1];
              r27 = r27[10];
              r27 = Reflect.apply(r28, r21, [r27]);
              r27 = r27.sessionDeviceId;
              r26 = r26.session;
              r26 = Reflect.apply(r27, r21, [r26]);
              r23.deviceId = r26;
              r24 = Reflect.apply(r25, r21, [r24, r23]);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r23 = {value: null, done: false};
              r23.value = r24;
              return r23;
            case 2594:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 2613:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: void 0, done: true};
              return r23;
            case 2632:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r23 = {value: null, done: true};
              r23.value = r0;
              return r23;
            case 2651:
              handler = 2660;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 2660:
              handler = -1;
              r23 = caught;
              r6 = r23;
              r1[4] = r23;
              r23 = r1[5];
              if (r22 === r23) { block = 2686; continue; }
              r1[6] = r4;
              block = 87; continue;
            case 2686:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 2695:
              handler = -1;
              if (r3 === r5) { block = 2727; continue; }
              if (r3 === r4) { block = 2715; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2715:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2727:
              handler = -1;
              throw r0;
            case 2729:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38586 · ?anon_0_
  function make38586(env) {
    return H.capture(function fn38586(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45, r46, r47, r48, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[16];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 2660; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r33 = r2;
              r7 = 3;
              r32 = 4;
              r31 = 5;
              r30 = 7;
              r29 = 13;
              r28 = 15;
              r5 = 1;
              r27 = 0;
              r26 = void 0;
              r25 = 14;
              r24 = "iterator.next() did not return an object";
              r23 = "iterator.throw() did not return an object";
              r22 = "throw";
              r20 = env.p;
              r19 = r20.p;
              r18 = globalThis;
              r17 = true;
              r16 = 6;
              r15 = "chat.outbox.expired";
              r14 = 10;
              r13 = 12;
              r12 = 8;
              r11 = 9;
              r10 = 11;
              r9 = "iterator.return() did not return an object";
              r8 = "return";
              if (r33 === r7) { block = 2626; continue; }
            case 123:
              handler = 2539;
              r2 = r4;
              r1[16] = r4;
              r33 = r1[15];
              switch (r33) {
                case 0: block = 1941; break;
                case 1: block = 1708; break;
                case 2: block = 1655; break;
                case 3: block = 1438; break;
                case 4: block = 1360; break;
                case 5: block = 1064; break;
                case 6: block = 679; break;
                case 7: block = 659; break;
                case 8: block = 557; break;
                case 9: block = 508; break;
                case 10: block = 432; break;
                case 11: block = 383; break;
                case 12: block = 344; break;
                case 13: block = 324; break;
                case 14: block = 152; break;
                default: block = 2069;
              }
              continue;
            case 152:
              handler = 2539;
              r1[13] = r31;
              if (r3 === r5) { block = 315; continue; }
              r1[6] = r0;
              if (r3 === r4) { block = 183; continue; }
              r1[13] = r32;
              r35 = r0;
              block = 2325; continue;
            case 183:
              handler = 2539;
              r1[6] = r0;
              r1[13] = r32;
              r40 = r1[9];
              r39 = r8;
              r36 = H.method(r40, r39);
              if (r36 === r26) { block = 285; continue; }
              r34 = r1[9];
              r33 = r1[6];
              r33 = Reflect.apply(r36, r34, [r33]);
              r40 = r33;
              r39 = r9;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 250; continue; }
              r1[15] = r25;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r33;
            case 250:
              handler = 2539;
              r34 = r33.value;
              r1[13] = r27;
              r33 = r1[4];
              H.close(r33, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 285:
              handler = 2539;
              r1[13] = r27;
              r33 = r1[4];
              H.close(r33, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 315:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 324:
              handler = 2539;
              r33 = r1[14];
              r6 = r33;
              r1[13] = r27;
              r34 = r1[4];
              H.close(r34, true);
              throw r33;
            case 344:
              handler = 2539;
              if (r3 === r5) { block = 374; continue; }
              if (!(r3 === r4)) { block = 1100; continue; }
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 374:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 383:
              handler = 2539;
              if (r3 === r5) { block = 423; continue; }
              if (r3 === r4) { block = 400; continue; }
              r1[13] = r27;
              block = 1068; continue;
            case 400:
              handler = 2539;
              r1[13] = r27;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 423:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 432:
              handler = 2539;
              if (r3 === r5) { block = 499; continue; }
              if (r3 === r4) { block = 476; continue; }
              r33 = r1[10];
              r34 = Reflect.apply(r33, r26, [r0]);
              r1[15] = r10;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 476:
              handler = 2539;
              r1[13] = r27;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 499:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 508:
              handler = 2539;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 525; continue; }
              r1[13] = r27;
              block = 1364; continue;
            case 525:
              handler = 2539;
              r1[13] = r27;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 548:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 557:
              handler = 2539;
              if (r3 === r5) { block = 650; continue; }
              if (r3 === r4) { block = 627; continue; }
              r33 = r1[12];
              r33 = r33.p.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.clearInflightOutboxEntries;
              r34 = Reflect.apply(r33, r26, []);
              r1[15] = r11;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 627:
              handler = 2539;
              r1[13] = r27;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 650:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 659:
              handler = 2539;
              r33 = r1[14];
              r6 = r33;
              r1[13] = r5;
              r34 = r1[2];
              H.close(r34, true);
              throw r33;
            case 679:
              handler = 2539;
              if (r3 === r5) { block = 1055; continue; }
              if (r3 === r4) { block = 1032; continue; }
              r33 = r1[11];
              r33[4] = r0;
              r33 = r33[4];
              r1[3] = r33;
              r34 = r33;
              r33 = H.begin(r34);
              r1[3] = r34;
              r1[2] = r33;
            case 723:
              handler = 2539;
              r34 = r1[3];
              r33 = r1[2];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[2] = r33;
              if (r33 === r26) { block = 946; continue; }
              r33 = r1[11];
              r1[13] = r7;
              r33[5] = r34;
              r33 = r33[5];
              r33 = r33.inflightSince;
              if (!(typeof r33 === "number")) { block = 937; continue; }
              r33 = r1[11];
              r34 = r1[12];
              r34 = r34.p.p.p;
              r37 = r34[0];
              r36 = r34[1];
              r36 = r36[7];
              r36 = Reflect.apply(r37, r26, [r36]);
              r36 = r36.outboxInflightActive;
              r37 = r34[0];
              r34 = r34[1];
              r34 = r34[14];
              r34 = Reflect.apply(r37, r26, [r34]);
              r38 = r34.outboxEntryFromNative;
              r37 = r33[5];
              r34 = r33[2];
              r34 = Reflect.apply(r38, r26, [r37, r34]);
              r33 = r33[2];
              r33 = Reflect.apply(r36, r26, [r34, r33]);
              if (!r33) { block = 888; continue; }
              r33 = r1[11];
              r36 = r33[3];
              r34 = r36.add;
              r33 = r33[5];
              r33 = r33.id;
              r33 = Reflect.apply(r34, r36, [r33]);
            case 888:
              handler = 2539;
              r33 = r1[11];
              r34 = r1[12];
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[14];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.settleNativeOutboxLease;
              r33 = r33[5];
              r33 = r33.id;
              r33 = Reflect.apply(r34, r26, [r33]);
            case 937:
              handler = 2539;
              r1[13] = r5;
              block = 723; continue;
            case 946:
              handler = 2539;
              r33 = r1[11];
              r34 = r1[12];
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[8];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.mergeNativeOutboxEntries;
              r37 = r33[4];
              r36 = r37.map;
              r33 = make39068(r33);
              r33 = Reflect.apply(r36, r37, [r33]);
              r34 = Reflect.apply(r34, r26, [r33]);
              r1[15] = r12;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1032:
              handler = 2539;
              r1[13] = r27;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1055:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1064:
              handler = 2539;
              r1[13] = r27;
            case 1068:
              handler = 2539;
              r33 = r1[12];
              r34 = r33.p;
              r34 = r34[0];
              if (r34) { block = 1341; continue; }
              r34 = r1[11];
              r34 = r34[1];
              if (r34) { block = 1267; continue; }
            case 1100:
              handler = 2539;
              r34 = r1[11];
              r34 = r34[0];
              if (!r34) { block = 2376; continue; }
              r34 = r1[12];
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[15];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.isNetworkOnline;
              r34 = Reflect.apply(r34, r26, []);
              if (!r34) { block = 2376; continue; }
              r34 = r1[12];
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[14];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.nativeOutboxAttachmentsUnsupported;
              r34 = Reflect.apply(r34, r26, []);
              if (!r34) { block = 2376; continue; }
              r37 = r1[11];
              r34 = r1[12];
              r36 = make39069(r37);
              r37[6] = r36;
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[8];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.listOutbox;
              r34 = Reflect.apply(r34, r26, []);
              r1[5] = r34;
              r36 = r34;
              r34 = H.begin(r36);
              r1[5] = r36;
              r1[4] = r34;
              block = 2228; continue;
            case 1267:
              handler = 2539;
              r33 = r33.p.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r34, r26, [r33]);
              r34 = r33.releaseOutboxForNetwork;
              r36 = H.globalValue("Date");
              r33 = r36.now;
              r33 = Reflect.apply(r33, r36, []);
              r34 = Reflect.apply(r34, r26, [r33]);
              r1[15] = r13;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1341:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 1360:
              handler = 2539;
              r1[13] = r27;
            case 1364:
              handler = 2539;
              r33 = r1[12];
              r1[13] = r4;
              r33 = r33.p.p.p;
              r34 = r33[9];
              r1[10] = r34;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[14];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.getNativeOutboxState;
              r34 = Reflect.apply(r33, r26, []);
              r1[15] = r14;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1438:
              handler = 2539;
              if (r3 === r5) { block = 1646; continue; }
              if (r3 === r4) { block = 1627; continue; }
              if (!(r0 > r27)) { block = 1532; continue; }
              r33 = r1[12];
              r36 = r33.p.p.p;
              r34 = r36[0];
              r33 = r36[1];
              r33 = r33[13];
              r33 = Reflect.apply(r34, r26, [r33]);
              r34 = r33.showToast;
              r33 = {text: null, tone: "warn"};
              r37 = r36[0];
              r36 = r36[1];
              r36 = r36[4];
              r36 = Reflect.apply(r37, r26, [r36]);
              r36 = r36.t;
              r36 = Reflect.apply(r36, r26, [r15]);
              r33.text = r36;
              r33 = Reflect.apply(r34, r26, [r33]);
            case 1532:
              handler = 2539;
              r34 = r1[11];
              r33 = H.globalValue("Set");
              r36 = void 0;
              r41 = r36;
              r33 = Reflect.construct(r33, []);
              r33 = H.isObject(r33) ? r33 : r36;
              r34[3] = r33;
              r33 = r1[12];
              r1[13] = r5;
              r33 = r33.p.p.p;
              r34 = r33[0];
              r33 = r33[1];
              r33 = r33[14];
              r33 = Reflect.apply(r34, r26, [r33]);
              r33 = r33.readNativeOutboxEntries;
              r34 = Reflect.apply(r33, r26, []);
              r1[15] = r16;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1627:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1646:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1655:
              handler = 2539;
              if (r3 === r5) { block = 1699; continue; }
              if (r3 === r4) { block = 1680; continue; }
              r34 = r1[12];
              r33 = r34.p;
              r33[1] = r17;
              block = 1808; continue;
            case 1680:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1699:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1708:
              handler = 2539;
              if (r3 === r5) { block = 1932; continue; }
              if (r3 === r4) { block = 1913; continue; }
              r33 = r1[12];
              r36 = r33.p;
              r37 = r36[0];
              if (r37) { block = 1894; continue; }
              r36 = r36[1];
              r34 = r33;
              if (r36) { block = 1808; continue; }
              r33 = r33.p.p.p;
              r36 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r36, r26, [r33]);
              r33 = r33.loadOutbox;
              r36 = Reflect.apply(r33, r26, []);
              r1[15] = r4;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r36;
              return r33;
            case 1808:
              handler = 2539;
              r33 = r1[11];
              r37 = H.globalValue("Date");
              r36 = r37.now;
              r36 = Reflect.apply(r36, r37, []);
              r33[2] = r36;
              r34 = r34.p.p.p;
              r36 = r34[0];
              r34 = r34[1];
              r34 = r34[8];
              r34 = Reflect.apply(r36, r26, [r34]);
              r34 = r34.pruneOutboxEntries;
              r33 = r33[2];
              r34 = Reflect.apply(r34, r26, [r33]);
              r1[15] = r7;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: null, done: false};
              r33.value = r34;
              return r33;
            case 1894:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 1913:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 1932:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 1941:
              handler = 2539;
              if (r3 === r5) { block = 2060; continue; }
              if (r3 === r4) { block = 2041; continue; }
              r1[12] = r20;
              r33 = H.scope(r19);
              r1[11] = r33;
              r33[1] = r26;
              r34 = r1[0];
              r33[0] = r34;
              r34 = r1[1];
              if (!(r34 === r26)) { block = 1986; continue; }
              r34 = false;
            case 1986:
              handler = 2539;
              r33[1] = r34;
              r33[2] = r26;
              r33[3] = r26;
              r33[4] = r26;
              r33[5] = r26;
              r33[6] = r26;
              r33[7] = r26;
              r33[8] = r26;
              r1[15] = r5;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              r33 = {value: void 0, done: false};
              return r33;
            case 2041:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r0;
              return r33;
            case 2060:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              throw r0;
            case 2069:
              handler = 2539;
              r40 = r1[9];
              r36 = r1[14];
              r6 = r36;
              r1[13] = r32;
              r39 = r22;
              r34 = H.method(r40, r39);
              if (r34 === r26) { block = 2499; continue; }
              r33 = r1[9];
              r33 = Reflect.apply(r34, r33, [r36]);
              r40 = r33;
              r39 = r23;
              r34 = H.verify(r40, r39);
              r34 = r33.done;
              if (r34) { block = 2138; continue; }
              r1[15] = r25;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r33;
            case 2138:
              handler = 2539;
              r1[7] = r33;
            case 2142:
              handler = 2539;
              r33 = r1[11];
              r34 = r1[7];
              r34 = r34.value;
              r33[7] = r34;
              r33 = r33[7];
              if (r33 === r27) { block = 2224; continue; }
              r33 = r1[11];
              r34 = r33[7];
              if (r34) { block = 2184; continue; }
              r1[13] = r27;
              block = 2228; continue;
            case 2184:
              handler = 2539;
              r33 = r33[7];
              r34 = r33.v;
              r1[13] = r27;
              r33 = r1[4];
              H.close(r33, false);
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: null, done: true};
              r33.value = r34;
              return r33;
            case 2224:
              handler = 2539;
              r1[13] = r27;
            case 2228:
              handler = 2539;
              r34 = r1[5];
              r33 = r1[4];
              step = H.next(r33); if (step) { r34 = step.value; } else { r33 = r34 = void 0; };
              r1[4] = r33;
              if (r33 === r26) { block = 2376; continue; }
              r33 = r1[11];
              r1[13] = r32;
              r33[8] = r34;
              r34 = r33[6];
              r33 = r33[8];
              r34 = Reflect.apply(r34, r26, [r33]);
              r33 = Symbol;
              r33 = r33.iterator;
              r33 = r34[r33];
              r33 = Reflect.apply(r33, r34, []);
              r1[9] = r33;
              r39 = "iterator is not an object";
              r40 = r33;
              r34 = H.verify(r40, r39);
              r33 = r33.next;
              r1[8] = r33;
              r1[6] = r26;
              r35 = void 0;
            case 2325:
              handler = 2539;
              r34 = r1[8];
              r33 = r1[9];
              r33 = Reflect.apply(r34, r33, [r35]);
              r40 = r33;
              r39 = r24;
              r34 = H.verify(r40, r39);
              r1[7] = r33;
              r34 = r33.done;
              if (r34) { block = 2142; continue; }
              r1[15] = r25;
              r2 = r5;
              r1[16] = r5;
              handler = -1;
              return r33;
            case 2376:
              handler = 2539;
              r33 = r1[12];
              r34 = r33.p;
              r34 = r34[0];
              if (r34) { block = 2480; continue; }
              r34 = r1[11];
              r34 = r34[0];
              if (!r34) { block = 2461; continue; }
              r33 = r33.p.p.p;
              r35 = r33[0];
              r34 = r33[1];
              r34 = r34[14];
              r34 = Reflect.apply(r35, r26, [r34]);
              r34 = r34.syncNativeOutbox;
              r35 = r33[0];
              r33 = r33[1];
              r33 = r33[8];
              r33 = Reflect.apply(r35, r26, [r33]);
              r33 = r33.listOutbox;
              r33 = Reflect.apply(r33, r26, []);
              r33 = Reflect.apply(r34, r26, [r33]);
            case 2461:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 2480:
              handler = 2539;
              r2 = r7;
              r1[16] = r7;
              handler = -1;
              r33 = {value: void 0, done: true};
              return r33;
            case 2499:
              handler = 2539;
              r40 = r1[9];
              r39 = r8;
              r34 = H.method(r40, r39);
              if (r34 === r26) { block = 2529; continue; }
              r33 = r1[9];
              r40 = Reflect.apply(r34, r33, []);
              r39 = r9;
              r33 = H.verify(r40, r39);
            case 2529:
              handler = 2539;
              r40 = "yield* delegate must have a .throw() method";
              r33 = H.invalid(r40);
            case 2539:
              handler = -1;
              r33 = caught;
              r6 = r33;
              r1[14] = r33;
              r33 = r1[13];
              if (r27 === r33) { block = 2617; continue; }
              if (r5 === r33) { block = 2608; continue; }
              if (r4 === r33) { block = 2599; continue; }
              if (r7 === r33) { block = 2590; continue; }
              if (r32 === r33) { block = 2581; continue; }
              r1[15] = r28;
              block = 123; continue;
            case 2581:
              handler = -1;
              r1[15] = r29;
              block = 123; continue;
            case 2590:
              handler = -1;
              r1[15] = r30;
              block = 123; continue;
            case 2599:
              handler = -1;
              r1[15] = r31;
              block = 123; continue;
            case 2608:
              handler = -1;
              r1[15] = r32;
              block = 123; continue;
            case 2617:
              handler = -1;
              r2 = r7;
              r1[16] = r7;
              throw r6;
            case 2626:
              handler = -1;
              if (r3 === r5) { block = 2658; continue; }
              if (r3 === r4) { block = 2646; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 2646:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 2658:
              handler = -1;
              throw r0;
            case 2660:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[16] = r0;
              r40 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r40);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39065
  function make39065(env) {
    return H.capture(function fn39065(arg1) {
      const value = {reply: null, code: null};
      value.reply = arg1;
      return value;
    }, env);
  }

  // F39066
  function make39066(env) {
    return H.capture(function fn39066(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r2.code;
      }
      if (!(!(r3 == r0))) {
        r3 = null;
      }
      r2 = {reply: null, code: null};
      r2.code = r3;
      return r2;
    }, env);
  }

  // F39067
  function make39067(env) {
    return H.capture(function fn39067() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env.p;
      r1 = r1[0];
      if (!(r1)) {
        r2 = env;
        r2 = r2[1];
        r1 = r2.aborted;
      }
      if (!(r1)) {
        r2 = env.p.p.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[9];
        r0 = void 0;
        r2 = Reflect.apply(r3, r0, [r2]);
        r2 = r2.isAppActive;
        r2 = Reflect.apply(r2, r0, []);
        r1 = !r2;
      }
      return r1;
    }, env);
  }

  // F39068
  function make39068(env) {
    return H.capture(function fn39068(arg1) {
      const value = env.p.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[14];
      const value5 = value2(value4);
      const get_outboxEntryFromNative = value5.outboxEntryFromNative;
      const value6 = env[2];
      return get_outboxEntryFromNative(arg1, value6);
    }, env);
  }

  // F39069 · _loop
  function make39069(env) {
    return H.capture(function _loop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make39243(scope));
    }, env);
  }

  // F39243 · _loop
  function make39243(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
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
              if (r0 === r4) { block = 505; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 468; continue; }
              handler = 457;
              r2 = r4;
              r1[1] = r4;
              r5 = r1[2];
              r14 = 0;
              if (r14 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 86:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 457;
              r5 = 1;
              if (r3 === r5) { block = 448; continue; }
              if (r3 === r4) { block = 429; continue; }
              r12 = env.p;
              r7 = r12.p;
              r8 = H.scope(r7);
              r9 = r1[0];
              r8[0] = r9;
              r10 = r7[0];
              if (r10) { block = 400; continue; }
              r7 = r7[4];
              if (r7) { block = 400; continue; }
              r7 = r12.p.p.p;
              r11 = r7[0];
              r10 = r7[1];
              r13 = r10[9];
              r7 = void 0;
              r13 = Reflect.apply(r11, r7, [r13]);
              r13 = r13.isAppActive;
              r13 = Reflect.apply(r13, r7, []);
              if (!r13) { block = 400; continue; }
              r13 = r9.attachments;
              r13 = r13.length;
              if (r13 === r14) { block = 381; continue; }
              r14 = r12[3];
              r13 = r14.has;
              r12 = r9.clientMessageId;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 362; continue; }
              r10 = r10[16];
              r10 = Reflect.apply(r11, r7, [r10]);
              r11 = r10.runResumeWork;
              r12 = r9.clientMessageId;
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r9 = "outbox:";
              r10 = Reflect.apply(r10, r9, [r12]);
              r9 = {timeoutMs: 180000};
              r8 = make39307(r8);
              r9 = Reflect.apply(r11, r7, [r10, r8, r9]);
              r8 = r9.catch;
              r7 = make39308(r7);
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r5;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 362:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 381:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: 0, done: true};
              return r5;
            case 400:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r7 = {v: void 0};
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 429:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 448:
              handler = 457;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 457:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 468:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 503; continue; }
              if (r3 === r4) { block = 491; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 491:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 503:
              handler = -1;
              throw r0;
            case 505:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F39307
  function make39307(env) {
    return H.capture(function fn39307(arg1) {
      const get_p = env.p;
      const value = get_p[7];
      const value2 = env[0];
      return value(value2, arg1);
    }, env);
  }

  // F39308
  function make39308(env) {
    return H.capture(function fn39308() {
      return void 0;
    }, env);
  }

  return make2435(void 0);
};
