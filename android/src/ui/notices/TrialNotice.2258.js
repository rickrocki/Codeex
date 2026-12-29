// Metro 2258 · TrialNotice
module.exports = function(H) {
  // F2259
  function make2259(env) {
    return H.capture(function module2258(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make15932(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[0];
      const imported3 = metroRequire(value4);
      const get_default2 = imported3.default;
      const value5 = dependencies[2];
      const imported4 = metroRequire(value5);
      const value6 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[2] = value6;
      const value7 = dependencies[3];
      const imported5 = metroRequire(value7);
      scope[3] = imported5;
      const value8 = ["paywall.trial.point1", "paywall.trial.point2", "paywall.trial.point3"];
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F15932 · TrialNotice
  function make15932(env) {
    return H.capture(function TrialNotice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r3 = H.scope(null);
            r7 = arg1;
            r14 = r4[0];
            r13 = r4[1];
            r5 = r13[4];
            r1 = void 0;
            r5 = Reflect.apply(r14, r1, [r5]);
            r5 = r5.c;
            r0 = 22;
            r5 = Reflect.apply(r5, r1, [r0]);
            r6 = r7.visible;
            r12 = r7.days;
            r10 = r7.onClose;
            r7 = r7.onPlans;
            r8 = r13[5];
            r8 = Reflect.apply(r14, r1, [r8]);
            r8 = r8.useT;
            r11 = Reflect.apply(r8, r1, []);
            r3[0] = r11;
            r8 = r5[0];
            if (!(r8 === r12)) { block = 111; continue; }
            r8 = r5[1];
            if (!(r8 === r11)) { block = 111; continue; }
            r9 = r5[2];
            block = 184; continue;
          case 111:
            r2 = null;
            if (!(r12 == r2)) { block = 128; continue; }
            r8 = "paywall.trial.noticeTitle";
            r8 = Reflect.apply(r11, r1, [r8]);
            block = 161; continue;
          case 128:
            r16 = {days: null};
            r15 = globalThis;
            r15 = H.globalValue("String");
            r15 = Reflect.apply(r15, r1, [r12]);
            r16.days = r15;
            r15 = "paywall.trial.remainingDays";
            r8 = Reflect.apply(r11, r1, [r15, r16]);
          case 161:
            r0 = 0;
            r5[r0] = r12;
            r0 = 1;
            r5[r0] = r11;
            r0 = 2;
            r5[r0] = r8;
            r9 = r8;
          case 184:
            r8 = r5[3];
            if (!(r8 === r11)) { block = 198; continue; }
            r8 = r5[4];
            block = 234; continue;
          case 198:
            r15 = r4[4];
            r12 = r15.map;
            r3 = make26274(r3);
            r3 = Reflect.apply(r12, r15, [r3]);
            r0 = 3;
            r5[r0] = r11;
            r0 = 4;
            r5[r0] = r3;
            r8 = r3;
          case 234:
            r3 = r5[5];
            if (!(r3 === r7)) { block = 256; continue; }
            r3 = r5[6];
            if (!(r3 === r11)) { block = 256; continue; }
            r12 = r5[7];
            block = 327; continue;
          case 256:
            if (r7) { block = 265; continue; }
            r3 = [];
            block = 303; continue;
          case 265:
            r16 = {label: null, variant: "ghost", onPress: null};
            r15 = "paywall.trial.plans";
            r15 = Reflect.apply(r11, r1, [r15]);
            r16.label = r15;
            r16.onPress = r7;
            r15 = [];
            r15[0] = r16;
            r3 = r15;
          case 303:
            r0 = 5;
            r5[r0] = r7;
            r0 = 6;
            r5[r0] = r11;
            r0 = 7;
            r5[r0] = r3;
            r12 = r3;
          case 327:
            r3 = r5[8];
            if (!(r3 === r11)) { block = 341; continue; }
            r7 = r5[9];
            block = 367; continue;
          case 341:
            r3 = "paywall.trial.noticeOk";
            r3 = Reflect.apply(r11, r1, [r3]);
            r0 = 8;
            r5[r0] = r11;
            r0 = 9;
            r5[r0] = r3;
            r7 = r3;
          case 367:
            r3 = r5[10];
            if (!(r3 === r10)) { block = 389; continue; }
            r3 = r5[11];
            if (!(r3 === r7)) { block = 389; continue; }
            r11 = r5[12];
            block = 427; continue;
          case 389:
            r3 = {label: null, onPress: null};
            r3.label = r7;
            r3.onPress = r10;
            r0 = 10;
            r5[r0] = r10;
            r0 = 11;
            r5[r0] = r7;
            r0 = 12;
            r5[r0] = r3;
            r11 = r3;
          case 427:
            r3 = r5[13];
            if (!(r3 === r12)) { block = 449; continue; }
            r3 = r5[14];
            if (!(r3 === r11)) { block = 449; continue; }
            r7 = r5[15];
            block = 494; continue;
          case 449:
            r3 = [];
            r17 = 0;
            r19 = r3;
            r18 = r12;
            r0 = H.append(r19, r18, r17);
            H.own(r3, r0, r11, true);
            r0 = 13;
            r5[r0] = r12;
            r0 = 14;
            r5[r0] = r11;
            r0 = 15;
            r5[r0] = r3;
            r7 = r3;
          case 494:
            r3 = r5[16];
            if (!(r3 === r10)) { block = 540; continue; }
            r3 = r5[17];
            if (!(r3 === r9)) { block = 540; continue; }
            r3 = r5[18];
            if (!(r3 === r8)) { block = 540; continue; }
            r3 = r5[19];
            if (!(r3 === r7)) { block = 540; continue; }
            r3 = r5[20];
            if (!(r3 === r6)) { block = 540; continue; }
            r3 = r5[21];
            block = 652; continue;
          case 540:
            r11 = r4[3];
            r12 = r11.jsx;
            r4 = r4[2];
            r11 = r4.default;
            r4 = {visible: null, title: null, image: null, points: null, onClose: null, actions: null};
            r4.visible = r6;
            r4.title = r9;
            r13 = r13[6];
            r13 = Reflect.apply(r14, r1, [r13]);
            r4.image = r13;
            r4.points = r8;
            r4.onClose = r10;
            r4.actions = r7;
            r4 = Reflect.apply(r12, r1, [r11, r4]);
            r0 = 16;
            r5[r0] = r10;
            r0 = 17;
            r5[r0] = r9;
            r0 = 18;
            r5[r0] = r8;
            r0 = 19;
            r5[r0] = r7;
            r0 = 20;
            r5[r0] = r6;
            r0 = 21;
            r5[r0] = r4;
            r3 = r4;
          case 652:
            return r3;
        }
      }
    }, env);
  }

  // F26274
  function make26274(env) {
    return H.capture(function fn26274(arg1) {
      const value = env[0];
      return value(arg1);
    }, env);
  }

  return make2259(void 0);
};
