// Metro 1243 · knownImageSize
module.exports = function(H) {
  // F1244
  function make1244(env) {
    return H.capture(function module1243(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make9565(scope);
      const fn_knownImageSize = make9569(scope);
      scope[5] = fn_knownImageSize;
      const fn_rememberImageSize = make9570(scope);
      scope[6] = fn_rememberImageSize;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.forgetImagePainted = make9568(scope);
      exports.knownImageSize = fn_knownImageSize;
      exports.knownResourceImageSize = make9572(scope);
      exports.markImagePainted = make9567(scope);
      exports.rememberImageSize = fn_rememberImageSize;
      exports.rememberResourceImageSize = make9573(scope);
      exports.subscribeImageSize = make9571(scope);
      exports.wasImagePainted = make9566(scope);
      scope[0] = 400;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[1] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[2] = value5;
      const global_Map3 = H.globalValue("Map");
      const value6 = Reflect.construct(global_Map3, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[3] = value7;
      return void 0;
    }, env);
  }

  // F9565 · notifySize
  function make9565(env) {
    return H.capture(function notifySize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = void 0;
              r3 = void 0;
              r1 = env;
              r4 = r1[3];
              r2 = r4.get;
              r1 = arg1;
              r2 = Reflect.apply(r2, r4, [r1]);
              if (r2) { block = 29; continue; }
              return r0;
            case 29:
              handler = -1;
              r4 = [];
              r6 = 0;
              r8 = r4;
              r7 = r2;
              r1 = H.append(r8, r7, r6);
              r1 = r4;
              r2 = H.begin(r1);
            case 51:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 88; continue; }
              handler = 81;
              r3 = r4;
              handler = 77;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 79; continue;
            case 77:
              handler = 81;
              r4 = caught;
            case 79:
              handler = 81;
              block = 51; continue;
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

  // F9566 · wasImagePainted
  function make9566(env) {
    return H.capture(function wasImagePainted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            if (r5) { block = 10; continue; }
            r3 = false;
            return r3;
          case 10:
            r4 = r5.length;
            r0 = 512;
            r7 = r5;
            if (r4 <= r0) { block = 99; continue; }
            r10 = r5.length;
            r4 = r5.slice;
            r1 = 96;
            r0 = 0;
            r13 = Reflect.apply(r4, r5, [r0, r1]);
            r4 = r5.slice;
            r0 = -48;
            r11 = Reflect.apply(r4, r5, [r0]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r5 = ":";
            r16 = "";
            r15 = r10;
            r14 = r5;
            r12 = r5;
            r7 = Reflect.apply(r6, r16, [r15, r14, r13, r12, r11]);
          case 99:
            r6 = env;
            r5 = r6[1];
            r4 = r5.has;
            r4 = Reflect.apply(r4, r5, [r7]);
            if (r4) { block = 123; continue; }
            r3 = false;
            return r3;
          case 123:
            r4 = r5.delete;
            r4 = Reflect.apply(r4, r5, [r7]);
            r4 = r5.set;
            r3 = true;
            r4 = Reflect.apply(r4, r5, [r7, r3]);
            r4 = r5.size;
            r2 = r6[0];
            if (!(r4 > r2)) { block = 213; continue; }
          case 159:
            r4 = r5.keys;
            r7 = Reflect.apply(r4, r5, []);
            r4 = r7.next;
            r4 = Reflect.apply(r4, r7, []);
            r7 = r4.done;
            if (r7) { block = 213; continue; }
            r7 = r5.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r7, r5, [r4]);
            r4 = r5.size;
            r2 = r6[0];
            if (r4 > r2) { block = 159; continue; }
          case 213:
            return r3;
        }
      }
    }, env);
  }

  // F9567 · markImagePainted
  function make9567(env) {
    return H.capture(function markImagePainted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = arg1;
            if (r7) { block = 10; continue; }
            r2 = void 0;
            return r2;
          case 10:
            r5 = env;
            r4 = r5[1];
            r3 = r7.length;
            r0 = 512;
            r6 = r7;
            if (r3 <= r0) { block = 106; continue; }
            r11 = r7.length;
            r3 = r7.slice;
            r1 = 96;
            r0 = 0;
            r14 = Reflect.apply(r3, r7, [r0, r1]);
            r3 = r7.slice;
            r0 = -48;
            r12 = Reflect.apply(r3, r7, [r0]);
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r8 = r3.concat;
            r7 = ":";
            r17 = "";
            r16 = r11;
            r15 = r7;
            r13 = r7;
            r6 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
          case 106:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r6]);
            r3 = r4.set;
            r2 = true;
            r3 = Reflect.apply(r3, r4, [r6, r2]);
            r3 = r4.size;
            r2 = r5[0];
            if (!(r3 > r2)) { block = 196; continue; }
          case 142:
            r3 = r4.keys;
            r6 = Reflect.apply(r3, r4, []);
            r3 = r6.next;
            r3 = Reflect.apply(r3, r6, []);
            r6 = r3.done;
            if (r6) { block = 196; continue; }
            r6 = r4.delete;
            r3 = r3.value;
            r3 = Reflect.apply(r6, r4, [r3]);
            r3 = r4.size;
            r2 = r5[0];
            if (r3 > r2) { block = 142; continue; }
          case 196:
            r2 = void 0;
            return r2;
        }
      }
    }, env);
  }

  // F9568 · forgetImagePainted
  function make9568(env) {
    return H.capture(function forgetImagePainted(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r7 = arg1;
      if (!(r7)) {
        r2 = void 0;
        return r2;
      }
      r3 = env;
      r5 = r3[1];
      r4 = r5.delete;
      r6 = r7.length;
      r0 = 512;
      r3 = r7;
      if (!(r6 <= r0)) {
        r11 = r7.length;
        r6 = r7.slice;
        r1 = 96;
        r0 = 0;
        r14 = Reflect.apply(r6, r7, [r0, r1]);
        r6 = r7.slice;
        r0 = -48;
        r12 = Reflect.apply(r6, r7, [r0]);
        r6 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r8 = r6.concat;
        r7 = ":";
        r17 = "";
        r16 = r11;
        r15 = r7;
        r13 = r7;
        r3 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      }
      r3 = Reflect.apply(r4, r5, [r3]);
      r2 = void 0;
      return r2;
    }, env);
  }

  // F9569 · knownImageSize
  function make9569(env) {
    return H.capture(function knownImageSize(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (r9) { block = 10; continue; }
            r3 = null;
            return r3;
          case 10:
            r7 = env;
            r6 = r7[2];
            r5 = r6.get;
            r8 = r9.length;
            r1 = 512;
            r4 = r9;
            if (r8 <= r1) { block = 111; continue; }
            r14 = r9.length;
            r8 = r9.slice;
            r2 = 96;
            r0 = 0;
            r17 = Reflect.apply(r8, r9, [r0, r2]);
            r8 = r9.slice;
            r0 = -48;
            r15 = Reflect.apply(r8, r9, [r0]);
            r8 = globalThis;
            r8 = H.globalValue("HermesInternal");
            r11 = r8.concat;
            r10 = ":";
            r20 = "";
            r19 = r14;
            r18 = r10;
            r16 = r10;
            r4 = Reflect.apply(r11, r20, [r19, r18, r17, r16, r15]);
          case 111:
            r5 = Reflect.apply(r5, r6, [r4]);
            if (r5) { block = 123; continue; }
            r3 = null;
            return r3;
          case 123:
            r4 = r9.length;
            r8 = r9;
            if (r4 <= r1) { block = 206; continue; }
            r13 = r9.length;
            r4 = r9.slice;
            r0 = 96;
            r1 = 0;
            r17 = Reflect.apply(r4, r9, [r1, r0]);
            r4 = r9.slice;
            r1 = -48;
            r15 = Reflect.apply(r4, r9, [r1]);
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r10 = r4.concat;
            r9 = ":";
            r20 = "";
            r19 = r13;
            r18 = r9;
            r16 = r9;
            r8 = Reflect.apply(r10, r20, [r19, r18, r17, r16, r15]);
          case 206:
            r4 = r6.delete;
            r4 = Reflect.apply(r4, r6, [r8]);
            r4 = r6.set;
            r4 = Reflect.apply(r4, r6, [r8, r5]);
            r4 = r6.size;
            r3 = r7[0];
            if (!(r4 > r3)) { block = 294; continue; }
          case 240:
            r4 = r6.keys;
            r8 = Reflect.apply(r4, r6, []);
            r4 = r8.next;
            r4 = Reflect.apply(r4, r8, []);
            r8 = r4.done;
            if (r8) { block = 294; continue; }
            r8 = r6.delete;
            r4 = r4.value;
            r4 = Reflect.apply(r8, r6, [r4]);
            r4 = r6.size;
            r3 = r7[0];
            if (r4 > r3) { block = 240; continue; }
          case 294:
            r4 = {width: null, height: null};
            r6 = r5.width;
            r4.width = r6;
            r5 = r5.height;
            r4.height = r5;
            return r4;
        }
      }
    }, env);
  }

  // F9570 · rememberImageSize
  function make9570(env) {
    return H.capture(function rememberImageSize(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            if (r8) { block = 10; continue; }
            r3 = void 0;
            return r3;
          case 10:
            r11 = arg2;
            r2 = 0;
            if (!(r11 > r2)) { block = 26; continue; }
            r6 = arg3;
            if (r6 > r2) { block = 30; continue; }
          case 26:
            r3 = void 0;
            return r3;
          case 30:
            r5 = env;
            r7 = r5[2];
            r9 = r8.length;
            r0 = 512;
            r10 = r8;
            if (r9 <= r0) { block = 124; continue; }
            r16 = r8.length;
            r9 = r8.slice;
            r1 = 96;
            r19 = Reflect.apply(r9, r8, [r2, r1]);
            r9 = r8.slice;
            r1 = -48;
            r17 = Reflect.apply(r9, r8, [r1]);
            r9 = globalThis;
            r9 = H.globalValue("HermesInternal");
            r13 = r9.concat;
            r12 = ":";
            r22 = "";
            r21 = r16;
            r20 = r12;
            r18 = r12;
            r10 = Reflect.apply(r13, r22, [r21, r20, r19, r18, r17]);
          case 124:
            r9 = {width: null, height: null};
            r9.width = r11;
            r9.height = r6;
            r6 = r7.delete;
            r6 = Reflect.apply(r6, r7, [r10]);
            r6 = r7.set;
            r6 = Reflect.apply(r6, r7, [r10, r9]);
            r6 = r7.size;
            r3 = r5[0];
            if (!(r6 > r3)) { block = 226; continue; }
          case 172:
            r6 = r7.keys;
            r9 = Reflect.apply(r6, r7, []);
            r6 = r9.next;
            r6 = Reflect.apply(r6, r9, []);
            r9 = r6.done;
            if (r9) { block = 226; continue; }
            r9 = r7.delete;
            r6 = r6.value;
            r6 = Reflect.apply(r9, r7, [r6]);
            r6 = r7.size;
            r3 = r5[0];
            if (r6 > r3) { block = 172; continue; }
          case 226:
            r6 = r5[4];
            r7 = r8.length;
            r5 = r8;
            if (r7 <= r0) { block = 311; continue; }
            r12 = r8.length;
            r7 = r8.slice;
            r0 = 96;
            r19 = Reflect.apply(r7, r8, [r2, r0]);
            r7 = r8.slice;
            r0 = -48;
            r17 = Reflect.apply(r7, r8, [r0]);
            r7 = globalThis;
            r7 = H.globalValue("HermesInternal");
            r9 = r7.concat;
            r8 = ":";
            r22 = "";
            r21 = r12;
            r20 = r8;
            r18 = r8;
            r5 = Reflect.apply(r9, r22, [r21, r20, r19, r18, r17]);
          case 311:
            r3 = void 0;
            r4 = Reflect.apply(r6, r3, [r5]);
            return r3;
        }
      }
    }, env);
  }

  // F9571 · subscribeImageSize
  function make9571(env) {
    return H.capture(function subscribeImageSize(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = H.scope(env);
      r7 = arg1;
      r6 = arg2;
      r3[0] = r6;
      if (!(r7)) {
        r2 = void 0;
        r4 = make22061(r2);
        return r4;
      }
      r4 = r7.length;
      r0 = 512;
      r5 = r7;
      if (!(r4 <= r0)) {
        r11 = r7.length;
        r4 = r7.slice;
        r1 = 96;
        r0 = 0;
        r14 = Reflect.apply(r4, r7, [r0, r1]);
        r4 = r7.slice;
        r0 = -48;
        r12 = Reflect.apply(r4, r7, [r0]);
        r4 = globalThis;
        r4 = H.globalValue("HermesInternal");
        r8 = r4.concat;
        r7 = ":";
        r17 = "";
        r16 = r11;
        r15 = r7;
        r13 = r7;
        r5 = Reflect.apply(r8, r17, [r16, r15, r14, r13, r12]);
      }
      r4 = env;
      r3[1] = r5;
      r9 = r4[3];
      r4 = r9.get;
      r4 = Reflect.apply(r4, r9, [r5]);
      r8 = r5;
      r5 = r4;
      if (!(r5)) {
        r4 = globalThis;
        r4 = H.globalValue("Set");
        r7 = void 0;
        r17 = r7;
        r4 = Reflect.construct(r4, []);
        r4 = H.isObject(r4) ? r4 : r7;
        r7 = r9.set;
        r7 = Reflect.apply(r7, r9, [r8, r4]);
        r5 = r4;
      }
      r4 = r5.add;
      r4 = Reflect.apply(r4, r5, [r6]);
      r3 = make22062(r3);
      return r3;
    }, env);
  }

  // F9572 · knownResourceImageSize
  function make9572(env) {
    return H.capture(function knownResourceImageSize(arg1) {
      const value = env[5];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "resource:", [arg1]);
      return value(value2);
    }, env);
  }

  // F9573 · rememberResourceImageSize
  function make9573(env) {
    return H.capture(function rememberResourceImageSize(arg1, arg2, arg3) {
      const value = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "resource:", [arg1]);
      value(value2, arg2, arg3);
      return void 0;
    }, env);
  }

  // F22061
  function make22061(env) {
    return H.capture(function fn22061() {
      return void 0;
    }, env);
  }

  // F22062
  function make22062(env) {
    return H.capture(function fn22062() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = env;
      r2 = env.p;
      r4 = r2[3];
      r2 = r4.get;
      r3 = r5[1];
      r2 = Reflect.apply(r2, r4, [r3]);
      if (!(r2)) {
        r1 = void 0;
        return r1;
      }
      r6 = r2.delete;
      r5 = r5[0];
      r5 = Reflect.apply(r6, r2, [r5]);
      r2 = r2.size;
      r0 = 0;
      if (!(!(r2 === r0))) {
        r2 = r4.delete;
        r2 = Reflect.apply(r2, r4, [r3]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make1244(void 0);
};
