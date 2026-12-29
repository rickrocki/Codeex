// Metro 2139 · listDevices
module.exports = function(H) {
  // F2140
  function make2140(env) {
    return H.capture(function module2139(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.listDevices = make15061(scope);
      return void 0;
    }, env);
  }

  // F15061 · listDevices
  function make15061(env) {
    return H.capture(function listDevices() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r12 = env;
              r6 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r8 = void 0;
              r7 = void 0;
              r1 = r12[0];
              r0 = r12[1];
              r0 = r0[0];
              r0 = Reflect.apply(r1, r6, [r0]);
              r0 = r0.getDeviceApis;
              r0 = Reflect.apply(r0, r6, []);
              r2 = [];
              if (!r0) { block = 383; continue; }
              r5 = r0;
              r1 = H.begin(r5);
              r4 = globalThis;
              r3 = "";
              r0 = null;
            case 66:
              handler = -1;
              r13 = r5;
              step = H.next(r1); if (step) { r14 = step.value; } else { r1 = r14 = void 0; };
              r13 = r1;
              if (r13 === r6) { block = 383; continue; }
              handler = 376;
              r16 = r14;
              r13 = H.begin(r16);
              r14 = r16;
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r14 = r13;
              r14 = r14 === r6;
              r15 = void 0;
              if (r14) { block = 111; continue; }
              r15 = r17;
            case 111:
              handler = 376;
              r11 = r15;
              r15 = void 0;
              if (r14) { block = 144; continue; }
              step = H.next(r13); if (step) { r17 = step.value; } else { r13 = r17 = void 0; };
              r16 = r13;
              r16 = r16 === r6;
              r15 = void 0;
              r14 = r16;
              if (r16) { block = 144; continue; }
              r15 = r17;
              r14 = r16;
            case 144:
              handler = 376;
              r10 = r15;
              if (r14) { block = 153; continue; }
              H.close(r13, false);
            case 153:
              handler = 376;
              r13 = r10;
              r9 = r13.session;
              r14 = r12[0];
              r13 = r12[1];
              r13 = r13[1];
              r13 = Reflect.apply(r14, r6, [r13]);
              r14 = r13.getDeviceName;
              r13 = r11;
              r14 = Reflect.apply(r14, r6, [r13]);
              r13 = r14.trim;
              r13 = Reflect.apply(r13, r14, []);
              if (r13) { block = 236; continue; }
              r14 = r9;
              r16 = r14 == r0;
              r15 = void 0;
              if (r16) { block = 221; continue; }
              r15 = r14.name;
            case 221:
              handler = 376;
              if (r15) { block = 227; continue; }
              r15 = r3;
            case 227:
              handler = 376;
              r14 = r15.trim;
              r13 = Reflect.apply(r14, r15, []);
            case 236:
              handler = 376;
              if (r13) { block = 242; continue; }
              r13 = r11;
            case 242:
              handler = 376;
              r8 = r13;
              r13 = r9;
              r15 = r13 == r0;
              r14 = void 0;
              if (r15) { block = 263; continue; }
              r14 = r13.hostPlatform;
            case 263:
              handler = 376;
              if (r14) { block = 269; continue; }
              r14 = r3;
            case 269:
              handler = 376;
              r13 = r14.trim;
              r15 = Reflect.apply(r13, r14, []);
              if (r15) { block = 283; continue; }
              r15 = void 0;
            case 283:
              handler = 376;
              r7 = r15;
              r14 = r2.push;
              r13 = {deviceId: null, name: null, online: null};
              r16 = r11;
              r13.deviceId = r16;
              r16 = r8;
              r13.name = r16;
              r17 = H.globalValue("Boolean");
              r16 = r10;
              r16 = Reflect.apply(r17, r6, [r16]);
              r13.online = r16;
              if (r15) { block = 340; continue; }
              r15 = {};
              block = 356; continue;
            case 340:
              handler = 376;
              r16 = {platform: null};
              r17 = r7;
              r16.platform = r17;
              r15 = r16;
            case 356:
              handler = 376;
              r19 = r13;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r13 = Reflect.apply(r14, r2, [r13]);
              block = 66; continue;
            case 376:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 383:
              handler = -1;
              r0 = globalThis;
              r1 = H.globalValue("Promise");
              r0 = r1.resolve;
              r0 = Reflect.apply(r0, r1, [r2]);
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

  return make2140(void 0);
};
