// Metro 1884 · openAddress
module.exports = function(H) {
  // F1885
  function make1885(env) {
    return H.capture(function module1884(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make13245(scope);
      scope[5] = make13247(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.openAddress = make13246(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 0;
      return void 0;
    }, env);
  }

  // F13245 · normalizedAddress
  function make13245(env) {
    return H.capture(function normalizedAddress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.parseBrowserAddress;
      r1 = arg1;
      r1 = Reflect.apply(r2, r0, [r1]);
      if (!(r1)) {
        r0 = null;
        return r0;
      }
      r3 = r1.kind;
      r2 = "external";
      if (!(r3 === r2)) {
        r2 = r1.target;
        r3 = r2.host;
        r2 = r3.includes;
        r9 = ":";
        r2 = Reflect.apply(r2, r3, [r9]);
        r3 = r1.target;
        r5 = r3.host;
        if (!(r2)) {
          r8 = r5;
        } else {
          r2 = globalThis;
          r2 = H.globalValue("HermesInternal");
          r4 = r2.concat;
          r3 = "]";
          r2 = "[";
          r8 = Reflect.apply(r4, r2, [r5, r3]);
        }
        r2 = r1.target;
        r15 = r2.scheme;
        r2 = r1.target;
        r11 = r2.port;
        r2 = r1.target;
        r10 = r2.path;
        r2 = globalThis;
        r2 = H.globalValue("HermesInternal");
        r4 = r2.concat;
        r14 = "://";
        r16 = "";
        r13 = r8;
        r12 = r9;
        r2 = Reflect.apply(r4, r16, [r15, r14, r13, r12, r11, r10]);
        return r2;
      }
      r1 = r1.url;
      return r1;
    }, env);
  }

  // F13246 · openAddress
  function make13246(env) {
    return H.capture(function openAddress(arg1) {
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

  // F13247 · _openAddress
  function make13247(env) {
    return H.capture(function _openAddress() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24306(r4);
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

  // F24306
  function make24306(env) {
    return H.capture(function fn24306(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = arguments[1];
      scope[1] = value;
      scope[4] = 0;
      scope[5] = 0;
      const value2 = H.generator(make32676(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F32676 · ?anon_0_
  function make32676(env) {
    return H.capture(function fn32676(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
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
              if (r0 === r4) { block = 1094; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 1057; continue; }
              handler = 1046;
              r2 = r4;
              r1[5] = r4;
              r8 = r1[4];
              r5 = 0;
              if (r5 === r8) { block = 894; continue; }
              r5 = 1;
              if (r5 === r8) { block = 548; continue; }
              if (r4 === r8) { block = 497; continue; }
              if (r6 === r8) { block = 189; continue; }
              r7 = 4;
              if (r7 === r8) { block = 138; continue; }
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 110; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 110:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 129:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 138:
              handler = 1046;
              if (r3 === r5) { block = 180; continue; }
              if (r3 === r4) { block = 161; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 161:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 180:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 189:
              handler = 1046;
              if (r3 === r5) { block = 488; continue; }
              if (r3 === r4) { block = 469; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[5] = r0;
              r9 = r7[2];
              r8 = r8[3];
              if (!(r9 === r8)) { block = 454; continue; }
              r7 = r7[5];
              r8 = r7.kind;
              r7 = "direct";
              if (r8 === r7) { block = 372; continue; }
              r7 = r1[2];
              r7 = r7[5];
              r8 = r7.kind;
              r7 = "tunnel";
              if (r8 === r7) { block = 290; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 290:
              handler = 1046;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.openBrowserUrl;
              r7 = r7[5];
              r8 = r7.url;
              r7 = "chat";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 5;
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 372:
              handler = 1046;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.openBrowserUrl;
              r7 = r7[5];
              r8 = r7.url;
              r7 = "chat";
              r8 = Reflect.apply(r9, r10, [r8, r7]);
              r7 = 4;
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 454:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 469:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 488:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 497:
              handler = 1046;
              if (r3 === r5) { block = 539; continue; }
              if (r3 === r4) { block = 520; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: true, done: true};
              return r7;
            case 520:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 539:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 548:
              handler = 1046;
              if (r3 === r5) { block = 885; continue; }
              if (r3 === r4) { block = 866; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[3];
              r9 = H.inc(r9);
              r8[3] = r9;
              r7[2] = r9;
              r9 = r8[4];
              r8 = r7[0];
              r10 = void 0;
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[3] = r8;
              r7 = r7[3];
              if (r7) { block = 630; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: false, done: true};
              return r7;
            case 630:
              handler = 1046;
              r7 = r1[2];
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.classifyAddress;
              r8 = r7[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r7[4] = r8;
              r8 = r7[4];
              r7 = "unsupported";
              if (r8 === r7) { block = 847; continue; }
              r7 = r1[2];
              r9 = r7[4];
              r8 = "public";
              if (r9 === r8) { block = 779; continue; }
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r9, r10, [r8]);
              r12 = r8.resolveLocalAddress;
              r11 = r7[3];
              r9 = r7[1];
              r8 = make36982(r7);
              r9 = Reflect.apply(r12, r10, [r11, r9, r8]);
              r1[4] = r6;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r8 = {value: null, done: false};
              r8.value = r9;
              return r8;
            case 779:
              handler = 1046;
              r8 = r1[3];
              r9 = r8[0];
              r8 = r8[1];
              r8 = r8[4];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.openBrowserAddress;
              r8 = r7[3];
              r7 = "chat";
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 847:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: false, done: true};
              return r5;
            case 866:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 885:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 894:
              handler = 1046;
              r5 = 1;
              if (r3 === r5) { block = 1037; continue; }
              if (r3 === r4) { block = 1018; continue; }
              r10 = env.p;
              r1[3] = r10;
              r8 = H.scope(r10);
              r1[2] = r8;
              r7 = void 0;
              r8[1] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              if (!(r9 === r7)) { block = 975; continue; }
              r11 = r10[0];
              r10 = r10[1];
              r10 = r10[2];
              r10 = Reflect.apply(r11, r7, [r10]);
              r10 = r10.capturePreviewSource;
              r9 = Reflect.apply(r10, r7, []);
            case 975:
              handler = 1046;
              r8[1] = r9;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 1018:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 1037:
              handler = 1046;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 1046:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 1057:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 1092; continue; }
              if (r3 === r4) { block = 1080; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1080:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1092:
              handler = -1;
              throw r0;
            case 1094:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F36982
  function make36982(env) {
    return H.capture(function fn36982() {
      const value = env[2];
      const get_p = env.p;
      const value2 = get_p[3];
      return value === value2;
    }, env);
  }

  return make1885(void 0);
};
