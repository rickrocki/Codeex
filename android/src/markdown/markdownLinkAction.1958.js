// Metro 1958 · markdownLinkAction
module.exports = function(H) {
  // F1959
  function make1959(env) {
    return H.capture(function module1958(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make13740(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.markdownLinkAction = make13741(scope);
      exports.openMarkdownUrl = make13739(scope);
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
      return void 0;
    }, env);
  }

  // F13739 · openMarkdownUrl
  function make13739(env) {
    return H.capture(function openMarkdownUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[4];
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

  // F13740 · _openMarkdownUrl
  function make13740(env) {
    return H.capture(function _openMarkdownUrl() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24591(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[4] = r2;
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

  // F13741 · markdownLinkAction
  function make13741(env) {
    return H.capture(function markdownLinkAction(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = globalThis;
      r2 = H.globalValue("String");
      if (!(r3)) {
        r3 = "";
      }
      r0 = void 0;
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r3.trim;
      r3 = Reflect.apply(r2, r3, []);
      if (!(r3)) {
        r1 = null;
        return r1;
      }
      r2 = env;
      r4 = r2[0];
      r2 = r2[1];
      r5 = r2[4];
      r5 = Reflect.apply(r4, r0, [r5]);
      r5 = r5.isWebLink;
      r5 = Reflect.apply(r5, r0, [r3]);
      if (!(r5)) {
        r5 = r2[5];
        r5 = Reflect.apply(r4, r0, [r5]);
        r5 = r5.isPreviewUrl;
        r5 = Reflect.apply(r5, r0, [r3]);
        if (!(r5)) {
          r2 = r2[4];
          r2 = Reflect.apply(r4, r0, [r2]);
          r2 = r2.localFilePathOf;
          r4 = Reflect.apply(r2, r0, [r3]);
          if (!(r4)) {
            r0 = null;
            return r0;
          }
          r2 = {kind: "file", path: null};
          r2.path = r4;
          return r2;
        }
      }
      r2 = {kind: "url", url: null};
      r2.url = r3;
      return r2;
    }, env);
  }

  // F24591
  function make24591(env) {
    return H.capture(function fn24591(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32826(scope));
    }, env);
  }

  // F32826 · ?anon_0_
  function make32826(env) {
    return H.capture(function fn32826(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 498; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 461; continue; }
              handler = 450;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 252; continue; }
              r5 = 1;
              if (r3 === r5) { block = 243; continue; }
              if (r3 === r4) { block = 224; continue; }
              if (r0) { block = 205; continue; }
              r5 = r1[2];
              r8 = new RegExp("^https?:\\/\\/", "");
              r7 = r8.test;
              r5 = r5[0];
              r5 = Reflect.apply(r7, r8, [r5]);
              if (r5) { block = 136; continue; }
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 136:
              handler = 450;
              r5 = r1[2];
              r7 = r1[3];
              r7 = r7[3];
              r8 = r7.Linking;
              r7 = r8.openURL;
              r5 = r5[0];
              r8 = Reflect.apply(r7, r8, [r5]);
              r7 = r8.catch;
              r5 = void 0;
              r5 = make37037(r5);
              r5 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 205:
              handler = 450;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 224:
              handler = 450;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 243:
              handler = 450;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 252:
              handler = 450;
              r5 = 1;
              if (r3 === r5) { block = 441; continue; }
              if (r3 === r4) { block = 422; continue; }
              r7 = env.p;
              r1[3] = r7;
              r12 = H.scope(null);
              r1[2] = r12;
              r11 = r1[0];
              r10 = r1[1];
              r9 = void 0;
              r12[0] = r9;
              r8 = r11.trim;
              r14 = Reflect.apply(r8, r11, []);
              r12[0] = r14;
              r11 = r14.startsWith;
              r8 = "www.";
              r11 = Reflect.apply(r11, r14, [r8]);
              r8 = r14;
              if (!r11) { block = 366; continue; }
              r11 = globalThis;
              r11 = H.globalValue("HermesInternal");
              r13 = r11.concat;
              r11 = "https://";
              r11 = Reflect.apply(r13, r11, [r14]);
              r12[0] = r11;
              r8 = r11;
            case 366:
              handler = 450;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r11, r9, [r7]);
              r7 = r7.openAddress;
              r7 = Reflect.apply(r7, r9, [r8, r10]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 422:
              handler = 450;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 441:
              handler = 450;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 450:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 461:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 496; continue; }
              if (r3 === r4) { block = 484; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 484:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 496:
              handler = -1;
              throw r0;
            case 498:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37037
  function make37037(env) {
    return H.capture(function fn37037() {
      return void 0;
    }, env);
  }

  return make1959(void 0);
};
