// Metro 593 · mergeDomains
module.exports = function(H) {
  // F594
  function make594(env) {
    return H.capture(function module593(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.mergeDomains = make5790(void 0);
      return void 0;
    }, env);
  }

  // F5790 · mergeDomains
  function make5790(env) {
    return H.capture(function mergeDomains(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r9 = arg1;
              r5 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r17 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = r9;
              r1 = H.begin(r0);
            case 40:
              handler = -1;
              r2 = r0;
              step = H.next(r1); if (step) { r11 = step.value; } else { r1 = r11 = void 0; };
              r2 = r1;
              if (r2 === r5) { block = 118; continue; }
              handler = 111;
              r10 = H.globalValue("Object");
              r2 = r10.keys;
              r11 = Reflect.apply(r2, r10, [r11]);
              r2 = r11;
              r10 = H.begin(r2);
            case 76:
              handler = 111;
              r11 = r2;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10;
              if (r11 === r5) { block = 109; continue; }
              handler = 102;
              r11 = r3.add;
              r11 = Reflect.apply(r11, r3, [r12]);
              block = 76; continue;
            case 102:
              handler = 111;
              r2 = caught;
              H.close(r10, true);
              throw r2;
            case 109:
              handler = 111;
              block = 40; continue;
            case 111:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 118:
              handler = -1;
              r0 = {};
              r1 = r3;
              r2 = H.begin(r1);
            case 126:
              handler = -1;
              r10 = r1;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 155; continue; }
              handler = 148;
              r10 = {};
              r0[r11] = r10;
              block = 126; continue;
            case 148:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 155:
              handler = -1;
              r1 = r9;
              r2 = H.begin(r1);
            case 161:
              handler = -1;
              r9 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r5) { block = 262; continue; }
              handler = 255;
              r8 = r9;
              r9 = r3;
              r10 = H.begin(r9);
            case 184:
              handler = 255;
              r11 = r9;
              step = H.next(r10); if (step) { r12 = step.value; } else { r10 = r12 = void 0; };
              r11 = r10;
              if (r11 === r5) { block = 253; continue; }
              handler = 246;
              r7 = r12;
              r11 = r8;
              r11 = r11[r12];
              r6 = r11;
              if (r11) { block = 216; continue; }
              block = 184; continue;
            case 216:
              handler = 246;
              r14 = H.globalValue("Object");
              r13 = r14.assign;
              r11 = r7;
              r12 = r0[r11];
              r11 = r6;
              r11 = Reflect.apply(r13, r14, [r12, r11]);
              block = 184; continue;
            case 246:
              handler = 255;
              r9 = caught;
              H.close(r10, true);
              throw r9;
            case 253:
              handler = 255;
              block = 161; continue;
            case 255:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 262:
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

  return make594(void 0);
};
