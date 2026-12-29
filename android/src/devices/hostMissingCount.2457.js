// Metro 2457 · hostMissingCount
module.exports = function(H) {
  // F2458
  function make2458(env) {
    return H.capture(function module2457(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hostMissingCount = make16972(void 0);
      return void 0;
    }, env);
  }

  // F16972 · hostMissingCount
  function make16972(env) {
    return H.capture(function hostMissingCount(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r5 = void 0;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              if (!r1) { block = 206; continue; }
              if (!(typeof r1 === "object")) { block = 206; continue; }
              r1 = r1.missing;
              r2 = globalThis;
              r4 = H.globalValue("Array");
              r3 = r4.isArray;
              r4 = Reflect.apply(r3, r4, [r1]);
              r3 = 0;
              if (r4) { block = 56; continue; }
              return r3;
            case 56:
              handler = -1;
              r0 = 0;
              r2 = H.globalValue("Set");
              r3 = void 0;
              r11 = r3;
              r2 = Reflect.construct(r2, []);
              r4 = H.isObject(r2) ? r2 : r3;
              r3 = r1;
              r2 = H.begin(r3);
              r1 = 1;
            case 88:
              handler = -1;
              r8 = r3;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r9 = r2;
              if (r9 === r5) { block = 204; continue; }
              handler = 197;
              r7 = r8;
              if (!r8) { block = 195; continue; }
              r8 = r7;
              if (!(typeof r8 === "object")) { block = 195; continue; }
              r8 = r7;
              r8 = r8.id;
              r6 = r8;
              if (!(typeof r8 === "string")) { block = 193; continue; }
              r9 = r6;
              r8 = r9.trim;
              r8 = Reflect.apply(r8, r9, []);
              if (!r8) { block = 193; continue; }
              r9 = r4.has;
              r8 = r6;
              r8 = Reflect.apply(r9, r4, [r8]);
              if (r8) { block = 191; continue; }
              r9 = r4.add;
              r8 = r6;
              r8 = Reflect.apply(r9, r4, [r8]);
              r8 = r0;
              r0 = r8 + r1;
              block = 88; continue;
            case 191:
              handler = 197;
              block = 88; continue;
            case 193:
              handler = 197;
              block = 88; continue;
            case 195:
              handler = 197;
              block = 88; continue;
            case 197:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 204:
              handler = -1;
              return r0;
            case 206:
              handler = -1;
              r0 = 0;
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

  return make2458(void 0);
};
