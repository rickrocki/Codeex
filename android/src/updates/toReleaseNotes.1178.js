// Metro 1178 · toReleaseNotes
module.exports = function(H) {
  // F1179
  function make1179(env) {
    return H.capture(function module1178(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make8968(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.toReleaseNotes = make8969(scope);
      return void 0;
    }, env);
  }

  // F8968 · usableText
  function make8968(env) {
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

  // F8969 · toReleaseNotes
  function make8969(env) {
    return H.capture(function toReleaseNotes(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r2 = arg2;
              r1 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              if (typeof r3 === "string") { block = 250; continue; }
              if (!r3) { block = 246; continue; }
              if (!(typeof r3 === "object")) { block = 246; continue; }
              r4 = globalThis;
              r6 = H.globalValue("Array");
              r5 = r6.isArray;
              r5 = Reflect.apply(r5, r6, [r3]);
              if (r5) { block = 246; continue; }
              r5 = {};
              r7 = H.globalValue("Object");
              r6 = r7.entries;
              r11 = Reflect.apply(r6, r7, [r3]);
              r6 = r11;
              r7 = H.begin(r6);
            case 87:
              handler = -1;
              r11 = r6;
              step = H.next(r7); if (step) { r12 = step.value; } else { r7 = r12 = void 0; };
              r11 = r7;
              if (r11 === r1) { block = 209; continue; }
              handler = 202;
              r14 = r12;
              r11 = H.begin(r14);
              r12 = r14;
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r12 = r11;
              r12 = r12 === r1;
              r13 = void 0;
              if (r12) { block = 129; continue; }
              r13 = r15;
            case 129:
              handler = 202;
              r10 = r13;
              r13 = void 0;
              if (r12) { block = 162; continue; }
              step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
              r14 = r11;
              r14 = r14 === r1;
              r13 = void 0;
              r12 = r14;
              if (r14) { block = 162; continue; }
              r13 = r15;
              r12 = r14;
            case 162:
              handler = 202;
              r9 = r13;
              if (r12) { block = 171; continue; }
              H.close(r11, false);
            case 171:
              handler = 202;
              r12 = r0[0];
              r11 = r9;
              r11 = Reflect.apply(r12, r1, [r11, r2]);
              r8 = r11;
              if (!r11) { block = 200; continue; }
              r12 = r10;
              r11 = r8;
              r5[r12] = r11;
            case 200:
              handler = 202;
              block = 87; continue;
            case 202:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 209:
              handler = -1;
              r6 = H.globalValue("Object");
              r4 = r6.keys;
              r4 = Reflect.apply(r4, r6, [r5]);
              r6 = r4.length;
              r4 = 0;
              r6 = r6 > r4;
              r4 = null;
              if (!r6) { block = 244; continue; }
              r4 = r5;
            case 244:
              handler = -1;
              return r4;
            case 246:
              handler = -1;
              r4 = null;
              return r4;
            case 250:
              handler = -1;
              r0 = r0[0];
              r2 = Reflect.apply(r0, r1, [r3, r2]);
              r0 = null;
              if (!r2) { block = 278; continue; }
              r1 = {"zh-Hans": null};
              r1["zh-Hans"] = r2;
              r0 = r1;
            case 278:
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

  return make1179(void 0);
};
