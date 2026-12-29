// Metro 2284 · topSitesFromHistory
module.exports = function(H) {
  // F2285
  function make2285(env) {
    return H.capture(function module2284(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make16056(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.MAX_TOP_SITES = void 0;
      exports.topSitesFromHistory = make16057(scope);
      exports.MAX_TOP_SITES = 8;
      scope[2] = 8;
      const value2 = new RegExp("^(https?):\\/\\/([^/?#]+)", "i");
      scope[3] = value2;
      return void 0;
    }, env);
  }

  // F16056 · parseSite
  function make16056(env) {
    return H.capture(function parseSite(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = r4.trim;
            r5 = Reflect.apply(r3, r4, []);
            r3 = env;
            r4 = r3[3];
            r3 = r4.exec;
            r4 = Reflect.apply(r3, r4, [r5]);
            if (r4) { block = 36; continue; }
            r2 = null;
            return r2;
          case 36:
            r5 = r4[1];
            r3 = r5.toLowerCase;
            r9 = Reflect.apply(r3, r5, []);
            r6 = r4[2];
            r5 = r6.lastIndexOf;
            r3 = "@";
            r3 = Reflect.apply(r5, r6, [r3]);
            r1 = 0;
            if (r3 >= r1) { block = 82; continue; }
            r8 = r4[2];
            block = 103; continue;
          case 82:
            r5 = r4[2];
            r4 = r5.slice;
            r0 = 1;
            r3 = r3 + r0;
            r8 = Reflect.apply(r4, r5, [r3]);
          case 103:
            r3 = r8.length;
            if (r3 === r1) { block = 315; continue; }
            r4 = r8.startsWith;
            r3 = "[";
            r3 = Reflect.apply(r4, r8, [r3]);
            if (r3) { block = 167; continue; }
            r4 = r8.lastIndexOf;
            r3 = ":";
            r5 = Reflect.apply(r4, r8, [r3]);
            r4 = r8;
            if (!(r5 >= r1)) { block = 165; continue; }
            r3 = r8.slice;
            r4 = Reflect.apply(r3, r8, [r1, r5]);
          case 165:
            block = 208; continue;
          case 167:
            r5 = r8.indexOf;
            r3 = "]";
            r3 = Reflect.apply(r5, r8, [r3]);
            if (r3 < r1) { block = 311; continue; }
            r5 = r8.slice;
            r0 = 1;
            r3 = r3 + r0;
            r4 = Reflect.apply(r5, r8, [r1, r3]);
          case 208:
            r3 = r4.toLowerCase;
            r5 = Reflect.apply(r3, r4, []);
            r4 = r5.replace;
            r7 = "";
            r3 = new RegExp("^www\\.", "");
            r4 = Reflect.apply(r4, r5, [r3, r7]);
            r3 = r4.length;
            if (r3 === r1) { block = 307; continue; }
            r3 = {host: null, origin: null};
            r3.host = r4;
            r4 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r6 = r4.concat;
            r10 = "/";
            r12 = "://";
            r14 = r7;
            r13 = r9;
            r11 = r8;
            r4 = Reflect.apply(r6, r14, [r13, r12, r11, r10]);
            r3.origin = r4;
            return r3;
          case 307:
            r2 = null;
            return r2;
          case 311:
            r2 = null;
            return r2;
          case 315:
            r2 = null;
            return r2;
        }
      }
    }, env);
  }

  // F16057 · topSitesFromHistory
  function make16057(env) {
    return H.capture(function topSitesFromHistory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r13 = env;
              r3 = arguments[1];
              r0 = void 0;
              if (!(r3 === r0)) { block = 16; continue; }
              r3 = r13[2];
            case 16:
              handler = -1;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r2 = 0;
              if (r3 <= r2) { block = 486; continue; }
              r1 = arg1;
              r8 = globalThis;
              r4 = H.globalValue("Map");
              r5 = void 0;
              r22 = r5;
              r4 = Reflect.construct(r4, []);
              r4 = H.isObject(r4) ? r4 : r5;
              r7 = r1;
              r5 = H.begin(r7);
              r6 = 1;
              r1 = null;
            case 70:
              handler = -1;
              r14 = r7;
              step = H.next(r5); if (step) { r14 = step.value; } else { r5 = r14 = void 0; };
              r15 = r5;
              if (r15 === r0) { block = 436; continue; }
              handler = 429;
              r12 = r14;
              if (!r14) { block = 424; continue; }
              r14 = r12;
              r14 = r14.url;
              if (!(typeof r14 === "string")) { block = 424; continue; }
              r14 = r12;
              r14 = r14.url;
              r14 = r14.length;
              if (r14 === r2) { block = 424; continue; }
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[0];
              r14 = Reflect.apply(r15, r0, [r14]);
              r15 = r14.isPreviewUrl;
              r14 = r12;
              r14 = r14.url;
              r14 = Reflect.apply(r15, r0, [r14]);
              if (r14) { block = 419; continue; }
              r15 = r13[4];
              r14 = r12;
              r14 = r14.url;
              r14 = Reflect.apply(r15, r0, [r14]);
              r11 = r14;
              if (r14 === r1) { block = 414; continue; }
              r14 = r12;
              r15 = r14.visitedAt;
              r14 = 0;
              if (!(typeof r15 === "number")) { block = 259; continue; }
              r17 = H.globalValue("Number");
              r16 = r17.isFinite;
              r15 = r12;
              r15 = r15.visitedAt;
              r15 = Reflect.apply(r16, r17, [r15]);
              r14 = 0;
              if (!r15) { block = 259; continue; }
              r15 = r12;
              r14 = r15.visitedAt;
            case 259:
              handler = 429;
              r10 = r14;
              r15 = r4.get;
              r14 = r11;
              r14 = r14.host;
              r14 = Reflect.apply(r15, r4, [r14]);
              r9 = r14;
              if (r14 === r0) { block = 352; continue; }
              r14 = r9;
              r15 = r14.visits;
              r15 = r15 + r6;
              r14.visits = r15;
              r15 = r10;
              r14 = r14.lastVisitedAt;
              if (!(r15 > r14)) { block = 347; continue; }
              r15 = r9;
              r14 = r10;
              r15.lastVisitedAt = r14;
              r14 = r11;
              r14 = r14.origin;
              r15.url = r14;
            case 347:
              handler = 429;
              block = 70; continue;
            case 352:
              handler = 429;
              r16 = r4.set;
              r17 = r11;
              r15 = r17.host;
              r14 = {host: null, url: null, visits: 1, lastVisitedAt: null};
              r18 = r17.host;
              r14.host = r18;
              r17 = r17.origin;
              r14.url = r17;
              r17 = r10;
              r14.lastVisitedAt = r17;
              r14 = Reflect.apply(r16, r4, [r15, r14]);
              block = 70; continue;
            case 414:
              handler = 429;
              block = 70; continue;
            case 419:
              handler = 429;
              block = 70; continue;
            case 424:
              handler = 429;
              block = 70; continue;
            case 429:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 436:
              handler = -1;
              r1 = r4.values;
              r20 = Reflect.apply(r1, r4, []);
              r4 = [];
              r21 = r4;
              r19 = 0;
              r1 = H.append(r21, r20, r19);
              r1 = r4.sort;
              r0 = make26512(r0);
              r1 = Reflect.apply(r1, r4, [r0]);
              r0 = r1.slice;
              r0 = Reflect.apply(r0, r1, [r2, r3]);
              return r0;
            case 486:
              handler = -1;
              r0 = [];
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

  // F26512
  function make26512(env) {
    return H.capture(function fn26512(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = arg2;
      r3 = r1.visits;
      r0 = r2.visits;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r1.lastVisitedAt;
        r3 = r2.lastVisitedAt;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r3 = r2.host;
        r2 = r3.localeCompare;
        r1 = r1.host;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  return make2285(void 0);
};
