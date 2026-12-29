// Metro 1464 · sanitizePermissions
module.exports = function(H) {
  // F1465
  function make1465(env) {
    return H.capture(function module1464(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.sanitizePermissions = make10404(void 0);
      return void 0;
    }, env);
  }

  // F10404 · sanitizePermissions
  function make10404(env) {
    return H.capture(function sanitizePermissions(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (r1) { block = 30; continue; }
              return r4;
            case 30:
              handler = -1;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r9 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r6;
              r2 = H.begin(r1);
            case 61:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 138; continue; }
              handler = 131;
              r5 = r6;
              if (!(typeof r6 === "string")) { block = 129; continue; }
              r7 = r3.has;
              r6 = r5;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 127; continue; }
              r6 = r3.add;
              r7 = r5;
              r6 = Reflect.apply(r6, r3, [r7]);
              r6 = r0.push;
              r6 = Reflect.apply(r6, r0, [r7]);
              block = 61; continue;
            case 127:
              handler = 131;
              block = 61; continue;
            case 129:
              handler = 131;
              block = 61; continue;
            case 131:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 138:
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

  return make1465(void 0);
};
