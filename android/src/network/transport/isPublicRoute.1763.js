// Metro 1763 · isPublicRoute
module.exports = function(H) {
  // F1764
  function make1764(env) {
    return H.capture(function module1763(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_isPublicRoute = make12183(void 0);
      scope[2] = fn_isPublicRoute;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isPublicRoute = fn_isPublicRoute;
      exports.parsePublicRoute = make12185(void 0);
      exports.pinPublicLast = make12187(scope);
      exports.publicRoutesFor = make12189(scope);
      exports.publicServesText = make12186(scope);
      exports.publicTransportOf = make12184(void 0);
      exports.withoutPublic = make12188(void 0);
      return void 0;
    }, env);
  }

  // F12183 · isPublicRoute
  function make12183(env) {
    return H.capture(function isPublicRoute(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.transport;
      }
      r1 = "public";
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  // F12184 · publicTransportOf
  function make12184(env) {
    return H.capture(function publicTransportOf(arg1) {
      var r0, r1, r2, r3;
      r2 = arg1;
      r0 = null;
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.transport;
      }
      r2 = "public";
      r1 = void 0;
      if (!(!(r3 === r2))) {
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F12185 · parsePublicRoute
  function make12185(env) {
    return H.capture(function parsePublicRoute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = arg1;
      r3 = null;
      r4 = r5 == r3;
      r2 = void 0;
      r7 = void 0;
      if (!(r4)) {
        r7 = r5.transport;
      }
      r6 = "public";
      if (!(r7 === r6)) {
        return r3;
      }
      r8 = r5.url;
      r6 = "";
      r7 = r6;
      if (!(!(typeof r8 === "string"))) {
        r9 = r5.url;
        r8 = r9.trim;
        r10 = Reflect.apply(r8, r9, []);
        r9 = r10.replace;
        r8 = new RegExp("\\/+$", "");
        r7 = Reflect.apply(r9, r10, [r8, r6]);
      }
      r9 = new RegExp("^https?:\\/\\/[^\\s/?#]+", "i");
      r8 = r9.test;
      r8 = Reflect.apply(r8, r9, [r7]);
      if (!(r8)) {
        return r3;
      }
      r9 = globalThis;
      r11 = H.globalValue("Array");
      r10 = r11.isArray;
      r8 = r5.capabilities;
      r8 = Reflect.apply(r10, r11, [r8]);
      r10 = null;
      if (r8) {
        r10 = r5.capabilities;
      }
      if (!(!(r10 == r3))) {
        r8 = arg2;
        r11 = H.globalValue("Array");
        r9 = r11.isArray;
        r9 = Reflect.apply(r9, r11, [r8]);
        if (!(r9)) {
          r8 = [];
        }
        r10 = r8;
      }
      r9 = r10.some;
      r8 = make23609(r2);
      r8 = Reflect.apply(r9, r10, [r8]);
      if (!(r8)) {
        return r3;
      }
      r8 = r5.name;
      if (!(!(typeof r8 === "string"))) {
        r8 = r5.name;
        r5 = r8.trim;
        r8 = Reflect.apply(r5, r8, []);
        r5 = r8.slice;
        r0 = 80;
        r1 = 0;
        r6 = Reflect.apply(r5, r8, [r1, r0]);
      }
      r5 = {transport: "public", url: null, name: null};
      r5.url = r7;
      r5.name = r6;
      return r5;
    }, env);
  }

  // F12186 · publicServesText
  function make12186(env) {
    return H.capture(function publicServesText(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_mqttServesText = value4.mqttServesText;
      return get_mqttServesText(arg1);
    }, env);
  }

  // F12187 · pinPublicLast
  function make12187(env) {
    return H.capture(function pinPublicLast(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r5 = void 0;
              r6 = void 0;
              r4 = [];
              r3 = [];
              r0 = r1;
              r2 = H.begin(r0);
            case 24:
              handler = -1;
              r8 = r0;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r5) { block = 81; continue; }
              handler = 74;
              r6 = r9;
              r8 = r7[2];
              r8 = Reflect.apply(r8, r5, [r9]);
              r10 = r4;
              if (!r8) { block = 59; continue; }
              r10 = r3;
            case 59:
              handler = 74;
              r9 = r10.push;
              r8 = r6;
              r8 = Reflect.apply(r9, r10, [r8]);
              block = 24; continue;
            case 74:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 81:
              handler = -1;
              r0 = r3.length;
              r2 = 0;
              if (r0 > r2) { block = 110; continue; }
              r0 = [];
              r13 = r0;
              r12 = r1;
              r11 = 0;
              r1 = H.append(r13, r12, r11);
              block = 139; continue;
            case 110:
              handler = -1;
              r1 = [];
              r13 = r1;
              r12 = r4;
              r11 = 0;
              r11 = H.append(r13, r12, r11);
              r13 = r1;
              r12 = r3;
              r2 = H.append(r13, r12, r11);
              r0 = r1;
            case 139:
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

  // F12188 · withoutPublic
  function make12188(env) {
    return H.capture(function withoutPublic(arg1) {
      const get_filter = arg1.filter;
      const value = make23610(void 0);
      return Reflect.apply(get_filter, arg1, [value]);
    }, env);
  }

  // F12189 · publicRoutesFor
  function make12189(env) {
    return H.capture(function publicRoutesFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r4 = arg1;
      r3 = r5[0];
      r2 = r5[1];
      r2 = r2[0];
      r1 = void 0;
      r2 = Reflect.apply(r3, r1, [r2]);
      r3 = r2.mqttServesText;
      r2 = arg2;
      r2 = Reflect.apply(r3, r1, [r2]);
      if (!(r2)) {
        r3 = r4.filter;
        r2 = make23610(r1);
        r3 = Reflect.apply(r3, r4, [r2]);
        r2 = {routes: null, blocked: null};
        r2.routes = r3;
        r3 = r3.length;
        r0 = 0;
        r3 = r3 === r0;
        if (r3) {
          r6 = r4.some;
          r5 = r5[2];
          r3 = Reflect.apply(r6, r4, [r5]);
        }
        r2.blocked = r3;
        return r2;
      }
      r2 = {routes: null, blocked: false};
      r3 = [];
      r7 = 0;
      r9 = r3;
      r8 = r4;
      r0 = H.append(r9, r8, r7);
      r2.routes = r3;
      return r2;
    }, env);
  }

  // F23609
  function make23609(env) {
    return H.capture(function fn23609(arg1) {
      return arg1 === "text";
    }, env);
  }

  // F23610
  function make23610(env) {
    return H.capture(function fn23610(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = null;
      r0 = r1 == r0;
      r2 = void 0;
      if (!(r0)) {
        r2 = r1.transport;
      }
      r1 = "public";
      r0 = r2 === r1;
      r0 = !r0;
      return r0;
    }, env);
  }

  return make1764(void 0);
};
