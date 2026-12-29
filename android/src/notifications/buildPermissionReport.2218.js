// Metro 2218 · buildPermissionReport
module.exports = function(H) {
  // F2219
  function make2219(env) {
    return H.capture(function module2218(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make15683(void 0);
      scope[8] = make15684(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.buildPermissionReport = make15685(scope);
      scope[0] = 4;
      scope[1] = 3;
      scope[2] = 2;
      scope[3] = 0;
      scope[4] = 1;
      scope[5] = 0;
      const value2 = -1;
      scope[6] = value2;
      return void 0;
    }, env);
  }

  // F15683 · collectAttention
  function make15683(env) {
    return H.capture(function collectAttention(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = void 0;
              r4 = void 0;
              r9 = void 0;
              r0 = [];
              r7 = "off";
              r1 = arg1;
              if (!(r1 === r7)) { block = 35; continue; }
              r2 = r0.push;
              r1 = "notifications";
              r1 = Reflect.apply(r2, r0, [r1]);
            case 35:
              handler = -1;
              r1 = arg2;
              r3 = r1;
              r2 = H.begin(r3);
              r6 = globalThis;
              r1 = "channel:";
            case 52:
              handler = -1;
              r5 = r3;
              step = H.next(r2); if (step) { r5 = step.value; } else { r2 = r5 = void 0; };
              r10 = r2;
              if (r10 === r8) { block = 121; continue; }
              handler = 114;
              r4 = r5;
              r5 = r5.needsAttention;
              if (!r5) { block = 112; continue; }
              r10 = r0.push;
              r5 = r4;
              r11 = r5.id;
              r5 = H.globalValue("HermesInternal");
              r5 = r5.concat;
              r5 = Reflect.apply(r5, r1, [r11]);
              r5 = Reflect.apply(r10, r0, [r5]);
            case 112:
              handler = 114;
              block = 52; continue;
            case 114:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 121:
              handler = -1;
              r2 = arg3;
              r1 = "optimized";
              if (!(r2 === r1)) { block = 148; continue; }
              r2 = r0.push;
              r1 = "battery";
              r1 = Reflect.apply(r2, r0, [r1]);
            case 148:
              handler = -1;
              r1 = arg4;
              r2 = "restricted";
              if (!(r1 === r2)) { block = 175; continue; }
              r3 = r0.push;
              r1 = "background";
              r1 = Reflect.apply(r3, r0, [r1]);
            case 175:
              handler = -1;
              r1 = arg5;
              if (!(r1 === r7)) { block = 196; continue; }
              r3 = r0.push;
              r1 = "promoted";
              r1 = Reflect.apply(r3, r0, [r1]);
            case 196:
              handler = -1;
              r1 = arg6;
              if (!r1) { block = 314; continue; }
              r5 = ["alert", "lockscreen", "notificationCenter", "sound"];
              r4 = H.begin(r5);
              r3 = "ios:";
            case 221:
              handler = -1;
              r10 = r5;
              step = H.next(r4); if (step) { r10 = step.value; } else { r4 = r10 = void 0; };
              r11 = r4;
              if (r11 === r8) { block = 284; continue; }
              handler = 277;
              r9 = r10;
              r10 = r1[r10];
              if (!(r10 === r7)) { block = 275; continue; }
              r11 = r0.push;
              r12 = r9;
              r10 = H.globalValue("HermesInternal");
              r10 = r10.concat;
              r10 = Reflect.apply(r10, r3, [r12]);
              r10 = Reflect.apply(r11, r0, [r10]);
            case 275:
              handler = 277;
              block = 221; continue;
            case 277:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 284:
              handler = -1;
              r3 = r1.scheduledSummary;
              r1 = "on";
              if (!(r3 === r1)) { block = 314; continue; }
              r3 = r0.push;
              r1 = "ios:scheduledSummary";
              r1 = Reflect.apply(r3, r0, [r1]);
            case 314:
              handler = -1;
              r1 = arg7;
              r3 = "denied";
              if (r1 === r3) { block = 329; continue; }
              if (!(r1 === r2)) { block = 343; continue; }
            case 329:
              handler = -1;
              r2 = r0.push;
              r1 = "backgroundRefresh";
              r1 = Reflect.apply(r2, r0, [r1]);
            case 343:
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

  // F15684 · reportChannel
  function make15684(env) {
    return H.capture(function reportChannel(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r11 = arg1;
            r4 = r11.importance;
            r0 = r5[3];
            r0 = r4 <= r0;
            r6 = "off";
            r9 = r6;
            if (r0) { block = 72; continue; }
            r0 = r5[0];
            r0 = r4 >= r0;
            r9 = "high";
            if (r0) { block = 72; continue; }
            r0 = r5[1];
            r0 = r4 >= r0;
            r9 = "default";
            if (r0) { block = 72; continue; }
            r0 = r5[2];
            r0 = r4 >= r0;
            r9 = "low";
          case 72:
            r4 = r11.lockscreenVisibility;
            r0 = r5[4];
            r0 = r4 >= r0;
            r8 = "public";
            if (r0) { block = 121; continue; }
            r0 = r5[5];
            r8 = "private";
            if (r4 === r0) { block = 121; continue; }
            r0 = r5[6];
            r8 = "system";
            if (!(r4 === r0)) { block = 121; continue; }
            r8 = "secret";
          case 121:
            r10 = r11.id;
            r5 = r10.startsWith;
            r4 = "dsh_task_";
            r5 = Reflect.apply(r5, r10, [r4]);
            r7 = r10;
            if (!r5) { block = 163; continue; }
            r5 = r10.slice;
            r4 = r4.length;
            r7 = Reflect.apply(r5, r10, [r4]);
          case 163:
            r5 = r7.split;
            r4 = "_";
            r4 = Reflect.apply(r5, r7, [r4]);
            r5 = r4[0];
            r4 = "keepalive";
            if (r5 === r4) { block = 227; continue; }
            r7 = "live";
            if (r5 === r7) { block = 227; continue; }
            r7 = "done";
            if (r5 === r7) { block = 227; continue; }
            r7 = "attention";
            if (r5 === r7) { block = 227; continue; }
            r10 = "other";
            r7 = "summary";
            if (!(r5 === r7)) { block = 230; continue; }
          case 227:
            r10 = r5;
          case 230:
            r13 = r11.hasSound;
            r7 = "unknown";
            r0 = void 0;
            r5 = r7;
            if (r13 === r0) { block = 262; continue; }
            r12 = r6;
            if (!r13) { block = 259; continue; }
            r12 = "on";
          case 259:
            r5 = r12;
          case 262:
            r13 = r11.vibrates;
            if (r13 === r0) { block = 285; continue; }
            r12 = r6;
            if (!r13) { block = 282; continue; }
            r12 = "on";
          case 282:
            r7 = r12;
          case 285:
            r1 = r10 === r4;
            if (r1) { block = 300; continue; }
            r4 = "live";
            r1 = r10 === r4;
          case 300:
            if (r1) { block = 311; continue; }
            r4 = "summary";
            r1 = r10 === r4;
          case 311:
            r4 = {id: null, name: null, purpose: null, strength: null, lockscreen: null, sound: null, vibration: null, needsAttention: null};
            r12 = r11.id;
            r4.id = r12;
            r11 = r11.name;
            r4.name = r11;
            r4.purpose = r10;
            r4.strength = r9;
            r4.lockscreen = r8;
            r4.sound = r5;
            r4.vibration = r7;
            r0 = r9 === r6;
            if (r0) { block = 379; continue; }
            r2 = !r1;
            if (r1) { block = 376; continue; }
            r7 = "high";
            r2 = r9 !== r7;
          case 376:
            r0 = r2;
          case 379:
            if (r0) { block = 390; continue; }
            r7 = "secret";
            r0 = r8 === r7;
          case 390:
            if (r0) { block = 406; continue; }
            r2 = !r1;
            if (r1) { block = 403; continue; }
            r2 = r5 === r6;
          case 403:
            r0 = r2;
          case 406:
            r4.needsAttention = r0;
            return r4;
        }
      }
    }, env);
  }

  // F15685 · buildPermissionReport
  function make15685(env) {
    return H.capture(function buildPermissionReport(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r7 = r5.channels;
            r6 = r7.filter;
            r0 = void 0;
            r4 = make26114(r0);
            r7 = Reflect.apply(r6, r7, [r4]);
            r6 = r7.map;
            r4 = r3[8];
            r13 = Reflect.apply(r6, r7, [r4]);
            r7 = r5.channels;
            r6 = r7.filter;
            r4 = make26115(r0);
            r12 = Reflect.apply(r6, r7, [r4]);
            r6 = r5.notificationsEnabled;
            r4 = "off";
            r14 = r4;
            if (!r6) { block = 84; continue; }
            r14 = "on";
          case 84:
            r7 = r5.ignoringBatteryOptimizations;
            r6 = "unknown";
            r11 = r6;
            if (r7 === r0) { block = 125; continue; }
            r8 = r5.ignoringBatteryOptimizations;
            r7 = "optimized";
            if (!r8) { block = 122; continue; }
            r7 = "unrestricted";
          case 122:
            r11 = r7;
          case 125:
            r7 = r5.backgroundRestricted;
            r10 = r6;
            if (r7 === r0) { block = 160; continue; }
            r8 = r5.backgroundRestricted;
            r7 = "ok";
            if (!r8) { block = 157; continue; }
            r7 = "restricted";
          case 157:
            r10 = r7;
          case 160:
            r7 = r5.promotedSupported;
            r8 = "unsupported";
            r2 = false;
            if (r7 === r2) { block = 214; continue; }
            r9 = r5.promotedAllowed;
            r7 = "ok";
            r1 = true;
            if (r9 === r1) { block = 211; continue; }
            r15 = r5.promotedAllowed;
            r9 = r6;
            if (!(r15 === r2)) { block = 208; continue; }
            r9 = r4;
          case 208:
            r7 = r9;
          case 211:
            r8 = r7;
          case 214:
            r7 = r5.iosNotification;
            r9 = void 0;
            if (r7 === r9) { block = 530; continue; }
            r7 = r5.iosNotification;
            r16 = r7.alert;
            r15 = r6;
            if (r16 === r0) { block = 261; continue; }
            r7 = r4;
            if (!r16) { block = 258; continue; }
            r7 = "on";
          case 258:
            r15 = r7;
          case 261:
            r7 = {alert: null, sound: null, badge: null, notificationCenter: null};
            r7.alert = r15;
            r15 = r5.iosNotification;
            r17 = r15.sound;
            r15 = r6;
            if (r17 === r0) { block = 307; continue; }
            r16 = r4;
            if (!r17) { block = 304; continue; }
            r16 = "on";
          case 304:
            r15 = r16;
          case 307:
            r7.sound = r15;
            r15 = r5.iosNotification;
            r17 = r15.badge;
            r15 = r6;
            if (r17 === r0) { block = 343; continue; }
            r16 = r4;
            if (!r17) { block = 340; continue; }
            r16 = "on";
          case 340:
            r15 = r16;
          case 343:
            r7.badge = r15;
            r15 = r5.iosNotification;
            r17 = r15.notificationCenter;
            r15 = r6;
            if (r17 === r0) { block = 379; continue; }
            r16 = r4;
            if (!r17) { block = 376; continue; }
            r16 = "on";
          case 376:
            r15 = r16;
          case 379:
            r7.notificationCenter = r15;
            r15 = r5.iosNotification;
            r15 = r15.lockscreen;
            if (r15 === r0) { block = 443; continue; }
            r15 = r5.iosNotification;
            r17 = r15.lockscreen;
            r16 = r6;
            if (r17 === r0) { block = 431; continue; }
            r15 = r4;
            if (!r17) { block = 428; continue; }
            r15 = "on";
          case 428:
            r16 = r15;
          case 431:
            r15 = {lockscreen: null};
            r15.lockscreen = r16;
            block = 445; continue;
          case 443:
            r15 = {};
          case 445:
            r24 = r7;
            r23 = r15;
            r15 = H.spread(r24, r23);
            r15 = r5.iosNotification;
            r15 = r15.scheduledSummary;
            if (r15 === r0) { block = 515; continue; }
            r15 = r5.iosNotification;
            r17 = r15.scheduledSummary;
            r16 = r6;
            if (r17 === r0) { block = 503; continue; }
            r15 = r4;
            if (!r17) { block = 500; continue; }
            r15 = "on";
          case 500:
            r16 = r15;
          case 503:
            r15 = {scheduledSummary: null};
            r15.scheduledSummary = r16;
            block = 517; continue;
          case 515:
            r15 = {};
          case 517:
            r24 = r7;
            r23 = r15;
            r15 = H.spread(r24, r23);
            r9 = r7;
          case 530:
            r16 = r5.backgroundRefresh;
            r7 = "ok";
            r15 = "available";
            if (r16 === r15) { block = 590; continue; }
            r16 = r5.backgroundRefresh;
            r15 = "denied";
            if (r16 === r15) { block = 581; continue; }
            r17 = r5.backgroundRefresh;
            r16 = "restricted";
            r15 = r6;
            if (!(r17 === r16)) { block = 587; continue; }
          case 581:
            r15 = r5.backgroundRefresh;
          case 587:
            r7 = r15;
          case 590:
            r5 = r5.lowPowerMode;
            if (r5 === r0) { block = 610; continue; }
            if (!r5) { block = 607; continue; }
            r4 = "on";
          case 607:
            r6 = r4;
          case 610:
            r4 = H.scope(null);
            r3 = r3[7];
            r25 = void 0;
            r24 = r14;
            r23 = r13;
            r22 = r11;
            r21 = r10;
            r20 = r8;
            r19 = r9;
            r18 = r7;
            r5 = Reflect.apply(r3, r25, [r24, r23, r22, r21, r20, r19, r18]);
            r4[0] = r5;
            r3 = {notifications: null, channels: null, staleChannels: null, battery: null, background: null, promoted: null};
            r3.notifications = r14;
            r3.channels = r13;
            r3.staleChannels = r12;
            r3.battery = r11;
            r3.background = r10;
            r3.promoted = r8;
            if (r9 === r0) { block = 701; continue; }
            r8 = {iosNotification: null};
            r8.iosNotification = r9;
            block = 703; continue;
          case 701:
            r8 = {};
          case 703:
            r24 = r3;
            r23 = r8;
            r8 = H.spread(r24, r23);
            H.own(r3, "backgroundRefresh", r7);
            H.own(r3, "lowPowerMode", r6);
            r6 = r5.length;
            H.own(r3, "issues", r6);
            H.own(r3, "attention", r5);
            r4 = make26116(r4);
            H.own(r3, "needsAttention", r4);
            return r3;
        }
      }
    }, env);
  }

  // F26114
  function make26114(env) {
    return H.capture(function fn26114(arg1) {
      const get_stale = arg1.stale;
      return !get_stale;
    }, env);
  }

  // F26115
  function make26115(env) {
    return H.capture(function fn26115(arg1) {
      return arg1.stale;
    }, env);
  }

  // F26116 · needsAttention
  function make26116(env) {
    return H.capture(function needsAttention(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  return make2219(void 0);
};
