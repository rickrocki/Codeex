// Metro 1816 · buildDrawerDeviceGroups
module.exports = function(H) {
  // F1817
  function make1817(env) {
    return H.capture(function module1816(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      r5 = H.scope(env);
      r3 = metroRequire;
      r5[0] = r3;
      r4 = exports;
      r3 = dependencies;
      r5[1] = r3;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r4, r7, r6]);
      r6 = make12658(r5);
      r4.buildDrawerDeviceGroups = r6;
      r1 = void 0;
      r4.deviceDropTarget = r1;
      r3 = H.globalValue("Map");
      r6 = void 0;
      r13 = r6;
      r3 = Reflect.construct(r3, []);
      r3 = H.isObject(r3) ? r3 : r6;
      r5[2] = r3;
      r6 = [];
      r3 = {code: "(function deviceDropTarget_deviceGroupsTs1(centers,from,translationY){if(from<0||from>=centers.length)return from;if(!centers.every(function(center){return Number.isFinite(center);}))return from;const target=centers[from]+translationY;return centers.reduce(function(best,center,index){return Math.abs(center-target)<Math.abs(centers[best]-target)?index:best;},from);})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make23850(r1);
      r0 = 5378333685211.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.deviceDropTarget = r3;
      return r1;
    }, env);
  }

  // F12658 · buildDrawerDeviceGroups
  function make12658(env) {
    return H.capture(function buildDrawerDeviceGroups(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = arguments[1];
              r4 = void 0;
              if (!(r10 === r4)) { block = 13; continue; }
              r10 = [];
            case 13:
              handler = -1;
              r3 = arguments[2];
              if (!(r3 === r4)) { block = 24; continue; }
              r3 = [];
            case 24:
              handler = -1;
              r0 = H.scope(env);
              r6 = arg1;
              r1 = arguments[3];
              r0[0] = r1;
              r1 = arguments[4];
              r0[1] = r1;
              r1 = arguments[5];
              r0[2] = r1;
              r0[3] = r4;
              r0[4] = r4;
              r12 = void 0;
              r9 = void 0;
              r7 = void 0;
              r2 = globalThis;
              r1 = H.globalValue("Map");
              r5 = void 0;
              r18 = r5;
              r1 = Reflect.construct(r1, []);
              r11 = H.isObject(r1) ? r1 : r5;
              r0[3] = r11;
              r1 = H.globalValue("Map");
              r5 = void 0;
              r18 = r5;
              r1 = Reflect.construct(r1, []);
              r8 = H.isObject(r1) ? r1 : r5;
              r0[4] = r8;
              r1 = r6;
              r5 = H.begin(r1);
              r6 = null;
            case 125:
              handler = -1;
              r13 = r1;
              step = H.next(r5); if (step) { r13 = step.value; } else { r5 = r13 = void 0; };
              r14 = r5;
              if (r14 === r4) { block = 216; continue; }
              handler = 209;
              r12 = r13;
              r13 = r13.deviceId;
              if (r13) { block = 152; continue; }
              block = 125; continue;
            case 152:
              handler = 209;
              r14 = r11.get;
              r13 = r12;
              r13 = r13.deviceId;
              r15 = Reflect.apply(r14, r11, [r13]);
              if (!(r15 == r6)) { block = 178; continue; }
              r15 = [];
            case 178:
              handler = 209;
              r14 = r15.push;
              r13 = r12;
              r14 = Reflect.apply(r14, r15, [r13]);
              r14 = r11.set;
              r13 = r13.deviceId;
              r13 = Reflect.apply(r14, r11, [r13, r15]);
              block = 125; continue;
            case 209:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 216:
              handler = -1;
              r1 = r10;
              r5 = H.begin(r1);
            case 222:
              handler = -1;
              r10 = r1;
              step = H.next(r5); if (step) { r10 = step.value; } else { r5 = r10 = void 0; };
              r11 = r5;
              if (r11 === r4) { block = 313; continue; }
              handler = 306;
              r9 = r10;
              r10 = r10.deviceId;
              if (r10) { block = 249; continue; }
              block = 222; continue;
            case 249:
              handler = 306;
              r11 = r8.get;
              r10 = r9;
              r10 = r10.deviceId;
              r12 = Reflect.apply(r11, r8, [r10]);
              if (!(r12 == r6)) { block = 275; continue; }
              r12 = [];
            case 275:
              handler = 306;
              r11 = r12.push;
              r10 = r9;
              r11 = Reflect.apply(r11, r12, [r10]);
              r11 = r8.set;
              r10 = r10.deviceId;
              r10 = Reflect.apply(r11, r8, [r10, r12]);
              block = 222; continue;
            case 306:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 313:
              handler = -1;
              r1 = env;
              r6 = H.globalValue("Set");
              r5 = r3.map;
              r2 = make23848(r4);
              r17 = Reflect.apply(r5, r3, [r2]);
              r5 = void 0;
              r18 = r5;
              r2 = Reflect.construct(r6, [r17]);
              r6 = H.isObject(r2) ? r2 : r5;
              r5 = r1[2];
              r2 = r5.keys;
              r8 = Reflect.apply(r2, r5, []);
              r2 = r8;
              r5 = H.begin(r2);
            case 371:
              handler = -1;
              r8 = r2;
              step = H.next(r5); if (step) { r9 = step.value; } else { r5 = r9 = void 0; };
              r8 = r5;
              if (r8 === r4) { block = 427; continue; }
              handler = 420;
              r7 = r9;
              r8 = r6.has;
              r8 = Reflect.apply(r8, r6, [r9]);
              if (r8) { block = 418; continue; }
              r10 = r1[2];
              r9 = r10.delete;
              r8 = r7;
              r8 = Reflect.apply(r9, r10, [r8]);
            case 418:
              handler = 420;
              block = 371; continue;
            case 420:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 427:
              handler = -1;
              r2 = r3.map;
              r0 = make23849(r0);
              r3 = Reflect.apply(r2, r3, [r0]);
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[3];
              r0 = Reflect.apply(r2, r4, [r0]);
              r2 = r0.reuseRows;
              r0 = r1[3];
              r0 = Reflect.apply(r2, r4, [r0, r3]);
              r1[3] = r0;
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

  // F23848
  function make23848(env) {
    return H.capture(function fn23848(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F23849
  function make23849(env) {
    return H.capture(function fn23849(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      r9 = env;
      r4 = arg1;
      r6 = r9[3];
      r5 = r6.get;
      r3 = r4.deviceId;
      r12 = Reflect.apply(r5, r6, [r3]);
      r1 = null;
      if (!(!(r12 == r1))) {
        r12 = [];
      }
      r6 = r9[4];
      r5 = r6.get;
      r3 = r4.deviceId;
      r11 = Reflect.apply(r5, r6, [r3]);
      if (!(!(r11 == r1))) {
        r11 = [];
      }
      r5 = r12.find;
      r3 = make32400(r9);
      r3 = Reflect.apply(r5, r12, [r3]);
      r2 = r3 == r1;
      r0 = void 0;
      r10 = void 0;
      if (!(r2)) {
        r10 = r3.sessionId;
      }
      r5 = env.p;
      r7 = r5[2];
      r6 = r7.get;
      r3 = r4.deviceId;
      r3 = Reflect.apply(r6, r7, [r3]);
      r6 = r3;
      if (r6) {
        r8 = r3.blank;
        r6 = r8 === r10;
      }
      if (r6) {
        r13 = r3.lineage;
        r8 = r9[1];
        r6 = r13 === r8;
      }
      if (r6) {
        r13 = r3.text;
        r8 = r9[2];
        r6 = r13 === r8;
      }
      if (r6) {
        r13 = r5[0];
        r8 = r5[1];
        r8 = r8[0];
        r8 = Reflect.apply(r13, r0, [r8]);
        r13 = r8.sameDeviceRows;
        r8 = r3.items;
        r6 = Reflect.apply(r13, r0, [r8, r12]);
      }
      if (r6) {
        r13 = r5[0];
        r8 = r5[1];
        r8 = r8[0];
        r8 = Reflect.apply(r13, r0, [r8]);
        r13 = r8.sameDeviceRows;
        r8 = r3.workspaces;
        r6 = Reflect.apply(r13, r0, [r8, r11]);
      }
      if (!(r6)) {
        r13 = r5[0];
        r5 = r5[1];
        r6 = r5[1];
        r6 = Reflect.apply(r13, r0, [r6]);
        r8 = r6.reuseDrawerGroups;
        r2 = r3 == r1;
        r6 = void 0;
        if (!(r2)) {
          r6 = r3.groups;
        }
        r5 = r5[2];
        r5 = Reflect.apply(r13, r0, [r5]);
        r15 = r5.buildDrawerGroups;
        r20 = r4.deviceId;
        r18 = r9[1];
        r17 = r9[2];
        r23 = void 0;
        r22 = r12;
        r21 = r11;
        r19 = r10;
        r5 = Reflect.apply(r15, r23, [r22, r21, r20, r19, r18, r17]);
        r8 = Reflect.apply(r8, r0, [r6, r5]);
      } else {
        r8 = r3.groups;
      }
      r6 = r4.name;
      if (!(r6)) {
        r6 = "";
      }
      r5 = r6.trim;
      r5 = Reflect.apply(r5, r6, []);
      if (!(r5)) {
        r5 = r4.deviceId;
      }
      r13 = H.scope(env);
      r14 = {};
      r22 = r14;
      r21 = r4;
      r6 = H.spread(r22, r21);
      H.own(r14, "name", r5);
      H.own(r14, "groups", r8);
      r13[0] = r14;
      r1 = r3 == r1;
      r5 = void 0;
      if (!(r1)) {
        r5 = r3.result;
      }
      r13[1] = r5;
      r3 = r14;
      if (r5) {
        r6 = globalThis;
        r16 = H.globalValue("Object");
        r15 = r16.keys;
        r16 = Reflect.apply(r15, r16, [r14]);
        r15 = r16.every;
        r13 = make32401(r13);
        r13 = Reflect.apply(r15, r16, [r13]);
        r3 = r14;
        if (r13) {
          r15 = H.globalValue("Object");
          r13 = r15.keys;
          r13 = Reflect.apply(r13, r15, [r5]);
          r13 = r13.length;
          r15 = H.globalValue("Object");
          r6 = r15.keys;
          r6 = Reflect.apply(r6, r15, [r14]);
          r6 = r6.length;
          r3 = r14;
          if (!(!(r13 === r6))) {
            r3 = r5;
          }
        }
      }
      r6 = r7.set;
      r5 = r4.deviceId;
      r4 = {items: null, workspaces: null, blank: null, lineage: null, text: null, groups: null, result: null};
      r4.items = r12;
      r4.workspaces = r11;
      r4.blank = r10;
      r10 = r9[1];
      r4.lineage = r10;
      r9 = r9[2];
      r4.text = r9;
      r4.groups = r8;
      r4.result = r3;
      r4 = Reflect.apply(r6, r7, [r5, r4]);
      return r3;
    }, env);
  }

  // F23850 · deviceDropTarget
  function make23850(env) {
    return H.capture(function deviceDropTarget(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = H.scope(env);
      r5 = arg1;
      r3[0] = r5;
      r2 = arg2;
      r0 = 0;
      if (!(r2 < r0)) {
        r4 = r5.length;
        if (!(r2 >= r4)) {
          r6 = r5.every;
          r1 = void 0;
          r4 = make32402(r1);
          r4 = Reflect.apply(r6, r5, [r4]);
          if (!(r4)) {
            return r2;
          }
          r6 = arg3;
          r4 = r5[r2];
          r4 = r4 + r6;
          r3[1] = r4;
          r4 = r5.reduce;
          r3 = make32403(r3);
          r3 = Reflect.apply(r4, r5, [r3, r2]);
          return r3;
        }
      }
      return r2;
    }, env);
  }

  // F32400
  function make32400(env) {
    return H.capture(function fn32400(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.sessionId;
      r0 = env;
      r0 = r0[0];
      r0 = r2 === r0;
      if (r0) {
        r0 = r1.blank;
      }
      return r0;
    }, env);
  }

  // F32401
  function make32401(env) {
    return H.capture(function fn32401(arg1) {
      const global_Object = H.globalValue("Object");
      const get_is = global_Object.is;
      const value = env[1];
      const value2 = value[arg1];
      const value3 = env[0];
      const value4 = value3[arg1];
      return Reflect.apply(get_is, global_Object, [value2, value4]);
    }, env);
  }

  // F32402
  function make32402(env) {
    return H.capture(function fn32402(arg1) {
      const global_Number = H.globalValue("Number");
      const get_isFinite = global_Number.isFinite;
      return Reflect.apply(get_isFinite, global_Number, [arg1]);
    }, env);
  }

  // F32403
  function make32403(env) {
    return H.capture(function fn32403(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r0 = arg1;
      r3 = globalThis;
      r6 = H.globalValue("Math");
      r4 = r6.abs;
      r5 = r1[1];
      r2 = arg2;
      r2 = r2 - r5;
      r2 = Reflect.apply(r4, r6, [r2]);
      r4 = H.globalValue("Math");
      r3 = r4.abs;
      r1 = r1[0];
      r1 = r1[r0];
      r1 = r1 - r5;
      r1 = Reflect.apply(r3, r4, [r1]);
      if (!(!(r2 < r1))) {
        r0 = arg3;
      }
      return r0;
    }, env);
  }

  return make1817(void 0);
};
