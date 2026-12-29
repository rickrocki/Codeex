// Metro 1906 · parseHostData
module.exports = function(H) {
  // F1907
  function make1907(env) {
    return H.capture(function module1906(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_parseHostData = make13466(scope);
      scope[4] = fn_parseHostData;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hostDataOfManifest = make13467(scope);
      exports.hostDataOfRecord = make13468(scope);
      exports.parseHostData = fn_parseHostData;
      const value2 = new RegExp("^[A-Za-z0-9._-]{1,64}$", "");
      scope[0] = value2;
      scope[1] = 32;
      scope[2] = 256;
      scope[3] = make13469(void 0);
      return void 0;
    }, env);
  }

  // F13466 · parseHostData
  function make13466(env) {
    return H.capture(function parseHostData(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r0 = arg1;
              r8 = void 0;
              r10 = void 0;
              r9 = void 0;
              r1 = r11[3];
              r1 = Reflect.apply(r1, r8, [r0]);
              if (r1) { block = 28; continue; }
              r1 = null;
              return r1;
            case 28:
              handler = -1;
              r1 = r0.service;
              r7 = "";
              r2 = r7;
              if (!(typeof r1 === "string")) { block = 64; continue; }
              r3 = r0.service;
              r1 = r3.trim;
              r2 = Reflect.apply(r1, r3, []);
            case 64:
              handler = -1;
              r3 = r11[0];
              r1 = r3.test;
              r1 = Reflect.apply(r1, r3, [r2]);
              if (r1) { block = 85; continue; }
              r1 = null;
              return r1;
            case 85:
              handler = -1;
              r3 = globalThis;
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r1 = r0.match;
              r1 = Reflect.apply(r4, r5, [r1]);
              if (r1) { block = 116; continue; }
              r1 = null;
              return r1;
            case 116:
              handler = -1;
              r1 = [];
              r3 = H.globalValue("Set");
              r4 = void 0;
              r15 = r4;
              r3 = Reflect.construct(r3, []);
              r6 = H.isObject(r3) ? r3 : r4;
              r0 = r0.match;
              r5 = r0;
              r3 = H.begin(r5);
              r4 = "//";
              r0 = "/";
            case 161:
              handler = -1;
              r12 = r5;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r8) { block = 351; continue; }
              handler = 344;
              r10 = r12;
              if (!(typeof r12 === "string")) { block = 339; continue; }
              r13 = r10;
              r12 = r13.trim;
              r12 = Reflect.apply(r12, r13, []);
              r9 = r12;
              if (r12 === r7) { block = 334; continue; }
              r12 = r9;
              r13 = r12.length;
              r12 = r11[2];
              if (r13 > r12) { block = 334; continue; }
              r13 = r9;
              r12 = r13.startsWith;
              r12 = Reflect.apply(r12, r13, [r0]);
              if (!r12) { block = 329; continue; }
              r13 = r9;
              r12 = r13.startsWith;
              r12 = Reflect.apply(r12, r13, [r4]);
              if (r12) { block = 329; continue; }
              r13 = r6.has;
              r12 = r9;
              r12 = Reflect.apply(r13, r6, [r12]);
              if (r12) { block = 324; continue; }
              r12 = r6.add;
              r13 = r9;
              r12 = Reflect.apply(r12, r6, [r13]);
              r12 = r1.push;
              r12 = Reflect.apply(r12, r1, [r13]);
              r13 = r1.length;
              r12 = r11[1];
              if (r13 >= r12) { block = 316; continue; }
              block = 161; continue;
            case 316:
              handler = -1;
              r12 = r3;
              H.close(r12, false);
              block = 351; continue;
            case 324:
              handler = 344;
              block = 161; continue;
            case 329:
              handler = 344;
              block = 161; continue;
            case 334:
              handler = 344;
              block = 161; continue;
            case 339:
              handler = 344;
              block = 161; continue;
            case 344:
              handler = -1;
              r0 = caught;
              H.close(r3, true);
              throw r0;
            case 351:
              handler = -1;
              r3 = r1.length;
              r0 = 0;
              if (r3 === r0) { block = 378; continue; }
              r0 = {service: null, match: null};
              r0.service = r2;
              r0.match = r1;
              return r0;
            case 378:
              handler = -1;
              r0 = null;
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

  // F13467 · hostDataOfManifest
  function make13467(env) {
    return H.capture(function hostDataOfManifest(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r2 = r3[3];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r0 = typeof r2 === "object";
      if (!(!(typeof r2 === "object"))) {
        r1 = null;
        r0 = r2 !== r1;
      }
      if (r0) {
        r4 = globalThis;
        r5 = H.globalValue("Array");
        r4 = r5.isArray;
        r4 = Reflect.apply(r4, r5, [r2]);
        r0 = !r4;
      }
      if (!(r0)) {
        r0 = null;
        return r0;
      }
      r3 = r3[4];
      r2 = r2.hostData;
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r2;
    }, env);
  }

  // F13468 · hostDataOfRecord
  function make13468(env) {
    return H.capture(function hostDataOfRecord(arg1) {
      const value = env[4];
      return value(arg1);
    }, env);
  }

  // F13469 · isRecord
  function make13469(env) {
    return H.capture(function isRecord(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = typeof r4 === "object";
      if (!(!(typeof r4 === "object"))) {
        r1 = null;
        r0 = r4 !== r1;
      }
      if (r0) {
        r2 = globalThis;
        r3 = H.globalValue("Array");
        r2 = r3.isArray;
        r2 = Reflect.apply(r2, r3, [r4]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make1907(void 0);
};
