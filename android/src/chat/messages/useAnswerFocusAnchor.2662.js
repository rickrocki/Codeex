// Metro 2662 · useAnswerFocusAnchor
module.exports = function(H) {
  // F2663
  function make2663(env) {
    return H.capture(function module2662(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.useAnswerFocusAnchor = make17851(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      return void 0;
    }, env);
  }

  // F17851 · useAnswerFocusAnchor
  function make17851(env) {
    return H.capture(function useAnswerFocusAnchor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r0 = H.scope(env);
              r2 = arg1;
              r0[0] = r2;
              r10 = void 0;
              r1 = void 0;
              r11 = void 0;
              r4 = r12[0];
              r3 = r12[1];
              r3 = r3[2];
              r3 = Reflect.apply(r4, r10, [r3]);
              r4 = r3.c;
              r3 = 5;
              r3 = Reflect.apply(r4, r10, [r3]);
              r5 = null;
              if (!r2) { block = 226; continue; }
              r4 = arg2;
              r1 = null;
              r9 = r4;
              r6 = H.begin(r9);
              r8 = "assistant";
              r7 = "message";
              r4 = "user";
            case 80:
              handler = -1;
              r13 = r9;
              step = H.next(r6); if (step) { r13 = step.value; } else { r6 = r13 = void 0; };
              r14 = r6;
              if (r14 === r10) { block = 223; continue; }
              handler = 216;
              r11 = r13;
              r13 = r13.kind;
              if (!(r13 === r7)) { block = 126; continue; }
              r13 = r11;
              r13 = r13.item;
              r13 = r13.role;
              if (r13 === r4) { block = 208; continue; }
            case 126:
              handler = 216;
              r13 = r11;
              r13 = r13.kind;
              if (!(r13 === r7)) { block = 206; continue; }
              r13 = r11;
              r13 = r13.item;
              r13 = r13.role;
              if (!(r13 === r8)) { block = 206; continue; }
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[3];
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r13.hasAnswerText;
              r13 = r11;
              r13 = r13.item;
              r13 = Reflect.apply(r14, r10, [r13]);
              if (r13) { block = 196; continue; }
              block = 80; continue;
            case 196:
              handler = 216;
              r13 = r11;
              r1 = r13.id;
              block = 80; continue;
            case 206:
              handler = 216;
              block = 80; continue;
            case 208:
              handler = -1;
              r4 = r6;
              H.close(r4, false);
              block = 223; continue;
            case 216:
              handler = -1;
              r4 = caught;
              H.close(r6, true);
              throw r4;
            case 223:
              handler = -1;
              r5 = r1;
            case 226:
              handler = -1;
              r1 = r3[0];
              if (!(r1 === r2)) { block = 240; continue; }
              r4 = r3[1];
              block = 261; continue;
            case 240:
              handler = -1;
              r0 = make28284(r0);
              r1 = 0;
              r3[r1] = r2;
              r1 = 1;
              r3[r1] = r0;
              r4 = r0;
            case 261:
              handler = -1;
              r0 = r3[2];
              if (!(r0 === r5)) { block = 283; continue; }
              r0 = r3[3];
              if (!(r0 === r4)) { block = 283; continue; }
              r0 = r3[4];
              block = 321; continue;
            case 283:
              handler = -1;
              r1 = {anchorRowId: null, focusRef: null};
              r1.anchorRowId = r5;
              r1.focusRef = r4;
              r2 = 2;
              r3[r2] = r5;
              r2 = 3;
              r3[r2] = r4;
              r2 = 4;
              r3[r2] = r1;
              r0 = r1;
            case 321:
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

  // F28284 · t1
  function make28284(env) {
    return H.capture(function t1(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r3 = r1[0];
      if (r3) {
        r2 = arg1;
        r1 = env.p;
        r4 = r1[0];
        r1 = r1[1];
        r1 = r1[3];
        r0 = void 0;
        r1 = Reflect.apply(r4, r0, [r1]);
        r1 = r1.registerAnswerFocusNode;
        r1 = Reflect.apply(r1, r0, [r3, r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make2663(void 0);
};
