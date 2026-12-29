// Metro 1917 · defaultAppCatalogUrls
module.exports = function(H) {
  // F1918
  function make1918(env) {
    return H.capture(function module1917(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_defaultAppCatalogUrls = make13556(void 0);
      scope[5] = fn_defaultAppCatalogUrls;
      scope[6] = make13557(scope);
      scope[7] = make13558(scope);
      scope[8] = make13560(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.defaultAppCatalogUrls = fn_defaultAppCatalogUrls;
      exports.requestAppCatalog = make13559(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      scope[3] = 12000;
      scope[4] = 600;
      return void 0;
    }, env);
  }

  // F13556 · defaultAppCatalogUrls
  function make13556(env) {
    return H.capture(function defaultAppCatalogUrls() {
      return ["https://github.com/WNLUO/dsh-mobile-plugin/releases/download/ext/extensions-catalog.json", "https://ai-hub-app-download-de.uxu.me:18443/e/catalog.json", "https://ai-hub-app-download-de-cdn.uxu.me/e/catalog.json", "https://ai-hub-app-download-us-1.uxu.me/e/catalog.json"];
    }, env);
  }

  // F13557 · fetchCatalog
  function make13557(env) {
    return H.capture(function fetchCatalog(arg1) {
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

  // F13558 · _fetchCatalog
  function make13558(env) {
    return H.capture(function _fetchCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24423(r4);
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

  // F13559 · requestAppCatalog
  function make13559(env) {
    return H.capture(function requestAppCatalog() {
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

  // F13560 · _requestAppCatalog
  function make13560(env) {
    return H.capture(function _requestAppCatalog() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24424(r4);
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

  // F24423
  function make24423(env) {
    return H.capture(function fn24423(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make32727(scope));
    }, env);
  }

  // F24424
  function make24424(env) {
    return H.capture(function fn24424() {
      const scope = H.scope(env);
      const value = arguments[0];
      scope[0] = value;
      const value2 = arguments[1];
      scope[1] = value2;
      scope[4] = 0;
      scope[6] = 0;
      scope[5] = 0;
      const value3 = H.generator(make32728(scope));
      const get_next = value3.next;
      Reflect.apply(get_next, value3, []);
      return value3;
    }, env);
  }

  // F32727 · ?anon_0_
  function make32727(env) {
    return H.capture(function fn32727(arg1) {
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
              if (r0 === r4) { block = 653; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 616; continue; }
              handler = 605;
              r2 = r4;
              r1[5] = r4;
              r7 = r1[4];
              r5 = 0;
              if (r5 === r7) { block = 447; continue; }
              r5 = 1;
              if (r5 === r7) { block = 284; continue; }
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r7[1] = r0;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.parseAppCatalogDoc;
              r7 = r7[1];
              r8 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r8;
              r7 = null;
              if (!(r8 == r7)) { block = 183; continue; }
              r7 = r1[2];
              r8 = r1[3];
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[3];
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.parseStoreCatalogDoc;
              r7 = r7[1];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r7;
            case 183:
              handler = 605;
              r7 = r1[2];
              r8 = r1[1];
              r7[2] = r8;
              r8 = r7[2];
              if (r8) { block = 233; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = void 0;
              r15 = "catalog shape unknown";
              r16 = r9;
              r8 = Reflect.construct(r10, [r15]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 233:
              handler = 605;
              r8 = r7[2];
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 256:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 275:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 284:
              handler = 605;
              if (r3 === r5) { block = 438; continue; }
              if (r3 === r4) { block = 419; continue; }
              r7 = r1[2];
              r7[0] = r0;
              r7 = r7[0];
              r8 = r7.ok;
              r7 = r1[2];
              if (r8) { block = 378; continue; }
              r8 = globalThis;
              r10 = H.globalValue("Error");
              r9 = r7[0];
              r11 = r9.status;
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "catalog HTTP ";
              r15 = Reflect.apply(r9, r8, [r11]);
              r9 = void 0;
              r16 = r9;
              r8 = Reflect.construct(r10, [r15]);
              r8 = H.isObject(r8) ? r8 : r9;
              throw r8;
            case 378:
              handler = 605;
              r8 = r7[0];
              r7 = r8.json;
              r7 = Reflect.apply(r7, r8, []);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 419:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 438:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 447:
              handler = 605;
              r5 = 1;
              if (r3 === r5) { block = 596; continue; }
              if (r3 === r4) { block = 577; continue; }
              r7 = env.p;
              r1[3] = r7;
              r8 = H.scope(null);
              r1[2] = r8;
              r11 = r1[0];
              r10 = void 0;
              r8[0] = r10;
              r8[1] = r10;
              r8[2] = r10;
              r9 = r7[0];
              r8 = r7[1];
              r8 = r8[2];
              r8 = Reflect.apply(r9, r10, [r8]);
              r9 = r8.requestWithTimeout;
              r8 = {headers: null};
              r12 = {accept: "application/json"};
              r8.headers = r12;
              r7 = r7[3];
              r7 = Reflect.apply(r9, r10, [r11, r8, r7]);
              r1[4] = r5;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 577:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 596:
              handler = 605;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 605:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 616:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 651; continue; }
              if (r3 === r4) { block = 639; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 639:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 651:
              handler = -1;
              throw r0;
            case 653:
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

  // F32728 · ?anon_0_
  function make32728(env) {
    return H.capture(function fn32728() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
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
              if (r0 === r4) { block = 679; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r12 = 0;
              r11 = void 0;
              r5 = 1;
              r10 = env.p;
              r9 = globalThis;
              r8 = 4;
              if (r6 === r7) { block = 645; continue; }
            case 54:
              handler = 617;
              r2 = r4;
              r1[6] = r4;
              r6 = r1[4];
              if (r12 === r6) { block = 495; continue; }
              if (r5 === r6) { block = 316; continue; }
              if (r4 === r6) { block = 289; continue; }
              if (r7 === r6) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 159; continue; }
              r1[5] = r12;
              r6 = r1[3];
              r14 = H.globalValue("Promise");
              r13 = void 0;
              r19 = make37009(r6);
              r20 = r13;
              r6 = Reflect.construct(r14, [r19]);
              r1[4] = r7;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r13 = H.isObject(r6) ? r6 : r13;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 159:
              handler = 617;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 182:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 191:
              handler = 617;
              if (r3 === r5) { block = 280; continue; }
              if (r3 === r4) { block = 261; continue; }
              r6 = r1[3];
              r6 = r6[2];
              r6 = r6.doc;
              if (r6) { block = 222; continue; }
              r13 = [];
              block = 242; continue;
            case 222:
              handler = 617;
              r6 = r1[3];
              r6 = r6[2];
              r6 = r6.doc;
              r13 = r6.extensions;
            case 242:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 261:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 280:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 289:
              handler = 617;
              r1[5] = r12;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r13 = [];
              r6 = {value: null, done: true};
              r6.value = r13;
              return r6;
            case 316:
              handler = 617;
              if (r3 === r5) { block = 486; continue; }
              if (r3 === r4) { block = 467; continue; }
              r13 = r1[3];
              r6 = {doc: null};
              r13[2] = r6;
              r1[2] = r12;
              r14 = H.globalValue("Set");
              r19 = r13[0];
              r16 = void 0;
              r20 = r16;
              r6 = Reflect.construct(r14, [r19]);
              r15 = [];
              r17 = r1[2];
              r18 = H.isObject(r6) ? r6 : r16;
              r19 = r15;
              r6 = H.append(r19, r18, r17);
              r1[2] = r6;
              r14 = r15.map;
              r6 = make37008(r13);
              r6 = Reflect.apply(r14, r15, [r6]);
              r13[3] = r6;
              r6 = r1[3];
              r1[5] = r5;
              r14 = H.globalValue("Promise");
              r13 = r14.any;
              r6 = r6[3];
              r13 = Reflect.apply(r13, r14, [r6]);
              r1[4] = r8;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r13;
              return r6;
            case 467:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 486:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 495:
              handler = 617;
              if (r3 === r5) { block = 608; continue; }
              if (r3 === r4) { block = 589; continue; }
              r6 = H.scope(r10);
              r1[3] = r6;
              r6[0] = r11;
              r6[1] = r11;
              r13 = r1[0];
              if (!(r13 === r11)) { block = 538; continue; }
              r14 = r10[5];
              r13 = Reflect.apply(r14, r11, []);
            case 538:
              handler = 617;
              r6[0] = r13;
              r13 = r1[1];
              if (!(r13 === r11)) { block = 554; continue; }
              r13 = r10[4];
            case 554:
              handler = 617;
              r6[1] = r13;
              r6[2] = r11;
              r6[3] = r11;
              r1[4] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r6 = {value: void 0, done: false};
              return r6;
            case 589:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 608:
              handler = 617;
              r2 = r7;
              r1[6] = r7;
              throw r0;
            case 617:
              handler = -1;
              r6 = caught;
              r13 = r1[5];
              if (r12 === r13) { block = 636; continue; }
              r1[4] = r4;
              block = 54; continue;
            case 636:
              handler = -1;
              r2 = r7;
              r1[6] = r7;
              throw r6;
            case 645:
              handler = -1;
              if (r3 === r5) { block = 677; continue; }
              if (r3 === r4) { block = 665; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 665:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 677:
              handler = -1;
              throw r0;
            case 679:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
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

  // F37008
  function make37008(env) {
    return H.capture(function fn37008(arg1) {
      const get_p = env.p;
      const value = get_p[6];
      const value2 = value(arg1);
      const get_then = value2.then;
      const value3 = make38438(env);
      return Reflect.apply(get_then, value2, [value3]);
    }, env);
  }

  // F37009
  function make37009(env) {
    return H.capture(function fn37009(arg1) {
      const global_setTimeout = H.globalValue("setTimeout");
      const value = env[1];
      return global_setTimeout(arg1, value);
    }, env);
  }

  // F38438
  function make38438(env) {
    return H.capture(function fn38438(arg1) {
      var r0, r1, r2, r3, r4;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r1 = arg1;
            r3 = r2[2];
            r3 = r3.doc;
            r0 = null;
            if (r3 === r0) { block = 48; continue; }
            r4 = r1.buildNumber;
            r3 = r2[2];
            r3 = r3.doc;
            r3 = r3.buildNumber;
            if (!(r4 > r3)) { block = 58; continue; }
          case 48:
            r2 = r2[2];
            r2.doc = r1;
          case 58:
            return r1;
        }
      }
    }, env);
  }

  return make1918(void 0);
};
