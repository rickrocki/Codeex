// Metro 1125 · normalizeServer
module.exports = function(H) {
  // F1126
  function make1126(env) {
    return H.capture(function module1125(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make8348(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeServer = make8347(scope);
      exports.validateUpdateUrl = make8349(scope);
      scope[2] = make8350(scope);
      return void 0;
    }, env);
  }

  // F8347 · normalizeServer
  function make8347(env) {
    return H.capture(function normalizeServer(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = env;
        r2 = r1[2];
      }
      r4 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("URL");
      r3 = r4.trim;
      r8 = Reflect.apply(r3, r4, []);
      r4 = void 0;
      r9 = r4;
      r3 = Reflect.construct(r5, [r8]);
      r3 = H.isObject(r3) ? r3 : r4;
      r5 = r3.protocol;
      r4 = "https:";
      if (!(!(r5 === r4))) {
        r4 = r3.username;
        if (!(r4)) {
          r4 = r3.password;
          if (!(r4)) {
            r4 = r3.search;
            if (!(r4)) {
              r4 = r3.hash;
              if (!(r4)) {
                r6 = r3.origin;
                r5 = r6.replace;
                r4 = "";
                r3 = new RegExp("\\/+$", "");
                r3 = Reflect.apply(r5, r6, [r3, r4]);
                return r3;
              }
            }
          }
        }
        r5 = H.globalValue("Error");
        r3 = "svc.update.badUrl";
        r8 = Reflect.apply(r2, r0, [r3]);
        r4 = void 0;
        r9 = r4;
        r3 = Reflect.construct(r5, [r8]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      r3 = H.globalValue("Error");
      r1 = "svc.update.mustHttps";
      r8 = Reflect.apply(r2, r0, [r1]);
      r2 = void 0;
      r9 = r2;
      r1 = Reflect.construct(r3, [r8]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8348 · isTrustedHttpsUrl
  function make8348(env) {
    return H.capture(function isTrustedHttpsUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = void 0;
              r1 = void 0;
              handler = 100;
              r8 = arg1;
              r5 = arg2;
              r3 = globalThis;
              r0 = H.globalValue("URL");
              r4 = void 0;
              r9 = r4;
              r7 = r5;
              r0 = Reflect.construct(r0, [r8, r7]);
              r0 = H.isObject(r0) ? r0 : r4;
              r2 = r0;
              r3 = H.globalValue("URL");
              r4 = void 0;
              r9 = r4;
              r8 = r5;
              r3 = Reflect.construct(r3, [r8]);
              r3 = H.isObject(r3) ? r3 : r4;
              r1 = r3.origin;
              r3 = r0.protocol;
              r0 = "https:";
              r0 = r3 === r0;
              if (!r0) { block = 98; continue; }
              r2 = r2.origin;
              r0 = r2 === r1;
            case 98:
              handler = -1;
              return r0;
            case 100:
              handler = -1;
              r0 = caught;
              r0 = false;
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

  // F8349 · validateUpdateUrl
  function make8349(env) {
    return H.capture(function validateUpdateUrl(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r4 = arguments[2];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = r5[2];
      }
      r10 = arg1;
      r6 = arg2;
      r3 = globalThis;
      r2 = H.globalValue("URL");
      r7 = void 0;
      r11 = r7;
      r9 = r6;
      r2 = Reflect.construct(r2, [r10, r9]);
      r7 = H.isObject(r2) ? r2 : r7;
      r2 = r7.toString;
      r2 = Reflect.apply(r2, r7, []);
      r5 = r5[3];
      r1 = Reflect.apply(r5, r0, [r2, r6]);
      if (!(r1)) {
        r5 = H.globalValue("Error");
        r3 = "svc.update.notTrusted";
        r10 = Reflect.apply(r4, r0, [r3]);
        r4 = void 0;
        r11 = r4;
        r3 = Reflect.construct(r5, [r10]);
        r3 = H.isObject(r3) ? r3 : r4;
        throw r3;
      }
      return r2;
    }, env);
  }

  // F8350 · sourceUpdateText
  function make8350(env) {
    return H.capture(function sourceUpdateText(arg1, arg2) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_translate = value4.translate;
      const value5 = value2[1];
      const value6 = value(value5);
      const get_MESSAGES = value6.MESSAGES;
      const value7 = value2[2];
      const value8 = value(value7);
      const get_SOURCE_LANGUAGE = value8.SOURCE_LANGUAGE;
      return get_translate(get_MESSAGES, get_SOURCE_LANGUAGE, arg1, arg2);
    }, env);
  }

  return make1126(void 0);
};
