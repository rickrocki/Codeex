// Metro 1189 · pickLocalizedText
module.exports = function(H) {
  // F1190
  function make1190(env) {
    return H.capture(function module1189(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[2] = make8984(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.pickLocalizedText = make8985(scope);
      return void 0;
    }, env);
  }

  // F8984 · usableText
  function make8984(env) {
    return H.capture(function usableText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            if (!(typeof r3 === "string")) { block = 68; continue; }
            r2 = r3.trim;
            r4 = Reflect.apply(r2, r3, []);
            r2 = r4.length;
            r0 = 0;
            if (r2 === r0) { block = 64; continue; }
            r3 = arg2;
            r1 = void 0;
            if (r3 === r1) { block = 49; continue; }
            r2 = r4.length;
            if (r2 > r3) { block = 51; continue; }
          case 49:
            return r4;
          case 51:
            r2 = r4.slice;
            r2 = Reflect.apply(r2, r4, [r0, r3]);
            return r2;
          case 64:
            r1 = null;
            return r1;
          case 68:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F8985 · pickLocalizedText
  function make8985(env) {
    return H.capture(function pickLocalizedText(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r2 = arg3;
              r1 = void 0;
              r5 = void 0;
              r4 = void 0;
              if (typeof r3 === "string") { block = 219; continue; }
              if (!r3) { block = 215; continue; }
              if (!(typeof r3 === "object")) { block = 215; continue; }
              r6 = arg2;
              r8 = [];
              r8[0] = r6;
              r7 = r0[0];
              r6 = r0[1];
              r6 = r6[0];
              r6 = Reflect.apply(r7, r1, [r6]);
              r6 = r6.SOURCE_LANGUAGE;
              r8[1] = r6;
              r6 = "en";
              r8[2] = r6;
              r7 = r8;
              r6 = H.begin(r7);
            case 89:
              handler = -1;
              r8 = r7;
              step = H.next(r6); if (step) { r8 = step.value; } else { r6 = r8 = void 0; };
              r9 = r6;
              if (r9 === r1) { block = 140; continue; }
              handler = 133;
              r9 = r0[2];
              r8 = r3[r8];
              r8 = Reflect.apply(r9, r1, [r8, r2]);
              r5 = r8;
              if (r8) { block = 125; continue; }
              block = 89; continue;
            case 125:
              handler = -1;
              r7 = r6;
              H.close(r7, false);
              return r5;
            case 133:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 140:
              handler = -1;
              r5 = globalThis;
              r6 = H.globalValue("Object");
              r5 = r6.values;
              r7 = Reflect.apply(r5, r6, [r3]);
              r6 = r7;
              r5 = H.begin(r6);
            case 164:
              handler = -1;
              r7 = r6;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r7 = r5;
              if (r7 === r1) { block = 211; continue; }
              handler = 204;
              r7 = r0[2];
              r7 = Reflect.apply(r7, r1, [r8, r2]);
              r4 = r7;
              if (r7) { block = 196; continue; }
              block = 164; continue;
            case 196:
              handler = -1;
              r6 = r5;
              H.close(r6, false);
              return r4;
            case 204:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 211:
              handler = -1;
              r4 = null;
              return r4;
            case 215:
              handler = -1;
              r4 = null;
              return r4;
            case 219:
              handler = -1;
              r0 = r0[2];
              r0 = Reflect.apply(r0, r1, [r3, r2]);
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

  return make1190(void 0);
};
