// Metro 1110 · normalizeConfig
module.exports = function(H) {
  // F1111
  function make1111(env) {
    return H.capture(function module1110(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.normalizeConfig = make8247(scope);
      const value2 = {transformFile: "transform", addAndroidDownloads: "android.downloadManager", wifiOnly: "android.wifiOnly", targetHostIp: "android.targetHostIp", IOSBackgroundTask: "ios.backgroundTask"};
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F8247 · normalizeConfig
  function make8247(env) {
    return H.capture(function normalizeConfig(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r11 = env;
              r2 = arg1;
              r9 = void 0;
              r10 = void 0;
              r0 = {};
              r20 = r0;
              r19 = r2;
              r1 = H.spread(r20, r19);
              r8 = globalThis;
              r4 = H.globalValue("Object");
              r3 = r4.keys;
              r1 = r11[2];
              r1 = Reflect.apply(r3, r4, [r1]);
              r7 = r1;
              r3 = H.begin(r7);
              r6 = "config.";
              r5 = "\"";
              r4 = "\" is deprecated and will be removed; use \"";
              r1 = "ReactNativeBlobUtil config option \"";
            case 74:
              handler = -1;
              r12 = r7;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r9) { block = 190; continue; }
              handler = 183;
              r10 = r12;
              r12 = r12 in r2;
              if (!r12) { block = 181; continue; }
              r13 = r11[0];
              r12 = r11[1];
              r12 = r12[0];
              r12 = Reflect.apply(r13, r9, [r12]);
              r14 = r12.warnOnce;
              r16 = r10;
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r13 = Reflect.apply(r12, r6, [r16]);
              r12 = r11[2];
              r18 = r12[r16];
              r12 = H.globalValue("HermesInternal");
              r12 = r12.concat;
              r21 = r1;
              r20 = r16;
              r19 = r4;
              r17 = r5;
              r12 = Reflect.apply(r12, r21, [r20, r19, r18, r17]);
              r12 = Reflect.apply(r14, r9, [r13, r12]);
            case 181:
              handler = 183;
              block = 74; continue;
            case 183:
              handler = -1;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 190:
              handler = -1;
              r1 = "transform";
              r3 = r1 in r2;
              if (!r3) { block = 212; continue; }
              r3 = r2.transform;
              r0.transformFile = r3;
            case 212:
              handler = -1;
              r3 = r2.android;
              if (r3) { block = 223; continue; }
              r3 = {};
            case 223:
              handler = -1;
              r4 = "downloadManager";
              r4 = r4 in r3;
              if (!r4) { block = 246; continue; }
              r4 = r3.downloadManager;
              r0.addAndroidDownloads = r4;
            case 246:
              handler = -1;
              r4 = "wifiOnly";
              r4 = r4 in r3;
              if (!r4) { block = 269; continue; }
              r4 = r3.wifiOnly;
              r0.wifiOnly = r4;
            case 269:
              handler = -1;
              r4 = "targetHostIp";
              r4 = r4 in r3;
              if (!r4) { block = 292; continue; }
              r3 = r3.targetHostIp;
              r0.targetHostIp = r3;
            case 292:
              handler = -1;
              r2 = r2.ios;
              if (r2) { block = 303; continue; }
              r2 = {};
            case 303:
              handler = -1;
              r3 = "backgroundTask";
              r3 = r3 in r2;
              if (!r3) { block = 326; continue; }
              r2 = r2.backgroundTask;
              r0.IOSBackgroundTask = r2;
            case 326:
              handler = -1;
              r1 = delete r0[r1];
              r1 = "android";
              r1 = delete r0[r1];
              r1 = "ios";
              r1 = delete r0[r1];
              r1 = r0.auto;
              if (r1) { block = 367; continue; }
              r1 = "auto";
              r1 = delete r0[r1];
            case 367:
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

  return make1111(void 0);
};
