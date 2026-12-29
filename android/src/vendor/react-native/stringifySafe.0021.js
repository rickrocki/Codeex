// Metro 21 · stringifySafe
module.exports = function(H) {
  // F22
  function make22(env) {
    return H.capture(function module21(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createStringifySafeWithLimits = make3209(scope);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const scope2 = H.scope(scope);
      scope2[5] = make19258(scope2);
      scope2[0] = 10;
      scope2[1] = 100;
      scope2[2] = 50;
      scope2[3] = 50;
      const value5 = [];
      scope2[4] = value5;
      exports.default = make19259(scope2);
      return void 0;
    }, env);
  }

  // F3209 · createStringifySafeWithLimits
  function make3209(env) {
    return H.capture(function createStringifySafeWithLimits(arg1) {
      var r0, r1, r2, r3, r4;
      r1 = H.scope(env);
      r2 = arg1;
      r3 = make19258(r1);
      r1[5] = r3;
      r3 = r2.maxDepth;
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r4 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.POSITIVE_INFINITY;
      }
      r1[0] = r3;
      r3 = r2.maxStringLimit;
      if (!(!(r3 === r0))) {
        r4 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.POSITIVE_INFINITY;
      }
      r1[1] = r3;
      r3 = r2.maxArrayLimit;
      if (!(!(r3 === r0))) {
        r4 = globalThis;
        r4 = H.globalValue("Number");
        r3 = r4.POSITIVE_INFINITY;
      }
      r1[2] = r3;
      r2 = r2.maxObjectKeysLimit;
      if (!(!(r2 === r0))) {
        r3 = globalThis;
        r3 = H.globalValue("Number");
        r2 = r3.POSITIVE_INFINITY;
      }
      r1[3] = r2;
      r2 = [];
      r1[4] = r2;
      r1 = make19259(r1);
      return r1;
    }, env);
  }

  // F19258 · replacer
  function make19258(env) {
    return H.capture(function replacer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r4 = r0[4];
              r1 = r4.length;
              r3 = r4;
              if (!r1) { block = 67; continue; }
              r2 = H.thisArg(this);
              r1 = r4[0];
              r3 = r4;
              if (r2 === r1) { block = 67; continue; }
            case 31:
              handler = -1;
              r4 = r0[4];
              r1 = r4.shift;
              r1 = Reflect.apply(r1, r4, []);
              r1 = r4.length;
              r3 = r4;
              if (!r1) { block = 67; continue; }
              r1 = r4[0];
              r3 = r4;
              if (!(r2 === r1)) { block = 31; continue; }
            case 67:
              handler = -1;
              r4 = arg2;
              if (typeof r4 === "string") { block = 471; continue; }
              if (!(typeof r4 === "object")) { block = 469; continue; }
              r1 = null;
              if (r4 === r1) { block = 469; continue; }
              r2 = globalThis;
              r5 = H.globalValue("Array");
              r1 = r5.isArray;
              r1 = Reflect.apply(r1, r5, [r4]);
              if (r1) { block = 318; continue; }
              r1 = env.p;
              r1 = r1[0];
              r6 = r1.default;
              r5 = "This was already found earlier";
              r9 = void 0;
              r1 = typeof r4 === "object";
              r1 = Reflect.apply(r6, r9, [r1, r5]);
              r5 = H.globalValue("Object");
              r1 = r5.keys;
              r5 = Reflect.apply(r1, r5, [r4]);
              r6 = r3.length;
              r1 = r0[0];
              if (r6 >= r1) { block = 279; continue; }
              r6 = r5.length;
              r10 = r0[3];
              r1 = r4;
              if (!(r6 > r10)) { block = 452; continue; }
              r6 = {};
              r8 = r5.slice;
              r7 = 0;
              r10 = Reflect.apply(r8, r5, [r7, r10]);
              r7 = r10;
              r8 = H.begin(r7);
            case 219:
              handler = -1;
              r10 = r7;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r10 = r8;
              if (r10 === r9) { block = 250; continue; }
              handler = 243;
              r10 = r4[r11];
              r6[r11] = r10;
              block = 219; continue;
            case 243:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 250:
              handler = -1;
              r8 = r5.length;
              r7 = r0[3];
              r7 = r8 - r7;
              r6["...(truncated keys)..."] = r7;
              r1 = r6;
              block = 452; continue;
            case 279:
              handler = -1;
              r8 = r5.length;
              r5 = H.globalValue("HermesInternal");
              r7 = r5.concat;
              r6 = " keys ... }";
              r5 = "{ ... object with ";
              r1 = Reflect.apply(r7, r5, [r8, r6]);
              block = 452; continue;
            case 318:
              handler = -1;
              r5 = r3.length;
              r3 = r0[0];
              if (r5 >= r3) { block = 418; continue; }
              r3 = r4.length;
              r7 = r0[2];
              r1 = r4;
              if (!(r3 > r7)) { block = 452; continue; }
              r5 = r4.slice;
              r3 = 0;
              r6 = Reflect.apply(r5, r4, [r3, r7]);
              r5 = r6.concat;
              r3 = r4.length;
              r9 = r3 - r7;
              r3 = H.globalValue("HermesInternal");
              r8 = r3.concat;
              r7 = " values truncated ...";
              r3 = "... extra ";
              r7 = Reflect.apply(r8, r3, [r9, r7]);
              r3 = [];
              r3[0] = r7;
              r1 = Reflect.apply(r5, r6, [r3]);
              block = 452; continue;
            case 418:
              handler = -1;
              r6 = r4.length;
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r3 = " values ... ]";
              r2 = "[ ... array with ";
              r1 = Reflect.apply(r5, r2, [r6, r3]);
            case 452:
              handler = -1;
              r3 = r0[4];
              r2 = r3.unshift;
              r2 = Reflect.apply(r2, r3, [r1]);
              return r1;
            case 469:
              handler = -1;
              return r4;
            case 471:
              handler = -1;
              r2 = r4.length;
              r3 = r0[1];
              r1 = "...(truncated)...";
              r0 = r1.length;
              r0 = r3 + r0;
              if (r2 > r0) { block = 501; continue; }
              return r4;
            case 501:
              handler = -1;
              r2 = r4.substring;
              r0 = 0;
              r0 = Reflect.apply(r2, r4, [r0, r3]);
              r0 = r0 + r1;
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

  // F19259 · stringifySafe
  function make19259(env) {
    return H.capture(function stringifySafe(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r4 = void 0;
              r2 = void 0;
              if (r1 === r4) { block = 233; continue; }
              r0 = null;
              if (r1 === r0) { block = 225; continue; }
              if (typeof r1 === "function") { block = 204; continue; }
              r0 = globalThis;
              r3 = H.globalValue("Error");
              r3 = r1 instanceof r3;
              if (r3) { block = 178; continue; }
              handler = 116;
              r3 = env;
              r6 = H.globalValue("JSON");
              r5 = r6.stringify;
              r3 = r3[5];
              r3 = Reflect.apply(r5, r6, [r1, r3]);
              r2 = r3;
              if (r3 === r4) { block = 82; continue; }
              handler = -1;
              return r2;
            case 82:
              handler = 116;
              r2 = H.globalValue("HermesInternal");
              r5 = r2.concat;
              r4 = "\" failed to stringify]";
              r3 = "[\"";
              r2 = typeof r1;
              r2 = Reflect.apply(r5, r3, [r2, r4]);
              handler = -1;
              return r2;
            case 116:
              handler = -1;
              r2 = caught;
              r2 = r1.toString;
              if (!(typeof r2 === "function")) { block = 144; continue; }
              handler = 142;
              r2 = r1.toString;
              r2 = Reflect.apply(r2, r1, []);
              handler = -1;
              return r2;
            case 142:
              handler = -1;
              r2 = caught;
            case 144:
              handler = -1;
              r0 = H.globalValue("HermesInternal");
              r4 = r0.concat;
              r3 = "\" failed to stringify]";
              r2 = "[\"";
              r0 = typeof r1;
              r0 = Reflect.apply(r4, r2, [r0, r3]);
              return r0;
            case 178:
              handler = -1;
              r2 = r1.name;
              r0 = ": ";
              r2 = r2 + r0;
              r0 = r1.message;
              r0 = r2 + r0;
              return r0;
            case 204:
              handler = 215;
              r0 = r1.toString;
              r0 = Reflect.apply(r0, r1, []);
              handler = -1;
              return r0;
            case 215:
              handler = -1;
              r0 = caught;
              r0 = "[function unknown]";
              return r0;
            case 225:
              handler = -1;
              r0 = "null";
              return r0;
            case 233:
              handler = -1;
              r0 = "undefined";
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

  return make22(void 0);
};
