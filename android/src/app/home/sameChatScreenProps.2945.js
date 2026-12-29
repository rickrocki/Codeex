// Metro 2945 · sameChatScreenProps
module.exports = function(H) {
  // F2946
  function make2946(env) {
    return H.capture(function module2945(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.sameChatScreenProps = make18981(void 0);
      return void 0;
    }, env);
  }

  // F18981 · sameChatScreenProps
  function make18981(env) {
    return H.capture(function sameChatScreenProps(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r5 = arg2;
              r4 = void 0;
              r7 = void 0;
              r3 = globalThis;
              r1 = H.globalValue("Set");
              r2 = H.globalValue("Object");
              r0 = r2.keys;
              r13 = Reflect.apply(r0, r2, [r6]);
              r0 = [];
              r12 = 0;
              r14 = r0;
              r12 = H.append(r14, r13, r12);
              r9 = H.globalValue("Object");
              r2 = r9.keys;
              r13 = Reflect.apply(r2, r9, [r5]);
              r14 = r0;
              r2 = H.append(r14, r13, r12);
              r8 = void 0;
              r15 = r8;
              r14 = r0;
              r0 = Reflect.construct(r1, [r14]);
              r2 = H.isObject(r0) ? r0 : r8;
              r1 = H.begin(r2);
              r0 = "initialDraft";
            case 95:
              handler = -1;
              r8 = r2;
              step = H.next(r1); if (step) { r8 = step.value; } else { r1 = r8 = void 0; };
              r9 = r1;
              if (r9 === r4) { block = 169; continue; }
              handler = 162;
              r7 = r8;
              if (r8 === r0) { block = 160; continue; }
              r11 = H.globalValue("Object");
              r10 = r11.is;
              r8 = r7;
              r9 = r6[r8];
              r8 = r5[r8];
              r8 = Reflect.apply(r10, r11, [r9, r8]);
              if (r8) { block = 158; continue; }
              handler = -1;
              r8 = r1;
              H.close(r8, false);
              r8 = false;
              return r8;
            case 158:
              handler = 162;
              block = 95; continue;
            case 160:
              handler = 162;
              block = 95; continue;
            case 162:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 169:
              handler = -1;
              r0 = true;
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

  return make2946(void 0);
};
