// Metro 2448 · createDeviceShellProjection
module.exports = function(H) {
  // F2449
  function make2449(env) {
    return H.capture(function module2448(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createDeviceShellProjection = make16928(scope);
      return void 0;
    }, env);
  }

  // F16928 · createDeviceShellProjection
  function make16928(env) {
    return H.capture(function createDeviceShellProjection() {
      const scope = H.scope(env);
      const value = {};
      scope[1] = value;
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return make27348(scope);
    }, env);
  }

  // F27348
  function make27348(env) {
    return H.capture(function fn27348(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r7 = arg1;
              r6 = void 0;
              r8 = void 0;
              r1 = r0[0];
              if (r1 === r7) { block = 321; continue; }
              r2 = H.scope(env);
              r0[0] = r7;
              r1 = {};
              r2[0] = r1;
              r5 = globalThis;
              r9 = H.globalValue("Object");
              r4 = r9.keys;
              r3 = r0[1];
              r3 = Reflect.apply(r4, r9, [r3]);
              r4 = r3.length;
              r9 = H.globalValue("Object");
              r3 = r9.keys;
              r3 = Reflect.apply(r3, r9, [r7]);
              r3 = r3.length;
              r3 = r4 !== r3;
              r2[1] = r3;
              r9 = make34237(r2);
              r4 = H.globalValue("Object");
              r3 = r4.entries;
              r10 = Reflect.apply(r3, r4, [r7]);
              r3 = r10;
              r4 = H.begin(r3);
            case 117:
              handler = -1;
              r10 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r10 = r4;
              if (r10 === r6) { block = 221; continue; }
              handler = 214;
              r13 = r11;
              r10 = H.begin(r13);
              r11 = r13;
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r11 = r10;
              r11 = r11 === r6;
              r12 = void 0;
              if (r11) { block = 159; continue; }
              r12 = r14;
            case 159:
              handler = 214;
              r2[2] = r12;
              r12 = void 0;
              if (r11) { block = 193; continue; }
              step = H.next(r10); if (step) { r14 = step.value; } else { r10 = r14 = void 0; };
              r13 = r10;
              r13 = r13 === r6;
              r12 = void 0;
              r11 = r13;
              if (r13) { block = 193; continue; }
              r12 = r14;
              r11 = r13;
            case 193:
              handler = 214;
              r2[3] = r12;
              if (r11) { block = 203; continue; }
              H.close(r10, false);
            case 203:
              handler = 214;
              r10 = Reflect.apply(r9, r6, []);
              if (r10) { block = 212; continue; }
              block = 117; continue;
            case 212:
              handler = 214;
              block = 117; continue;
            case 214:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 221:
              handler = -1;
              r4 = r0[2];
              r3 = r4.keys;
              r9 = Reflect.apply(r3, r4, []);
              r3 = r9;
              r4 = H.begin(r3);
            case 240:
              handler = -1;
              r9 = r3;
              step = H.next(r4); if (step) { r11 = step.value; } else { r4 = r11 = void 0; };
              r9 = r4;
              if (r9 === r6) { block = 304; continue; }
              handler = 297;
              r8 = r11;
              r10 = H.globalValue("Object");
              r9 = r10.hasOwn;
              r9 = Reflect.apply(r9, r10, [r7, r11]);
              if (r9) { block = 295; continue; }
              r11 = r0[2];
              r10 = r11.delete;
              r9 = r8;
              r9 = Reflect.apply(r10, r11, [r9]);
            case 295:
              handler = 297;
              block = 240; continue;
            case 297:
              handler = -1;
              r3 = caught;
              H.close(r4, true);
              throw r3;
            case 304:
              handler = -1;
              r2 = r2[1];
              if (!r2) { block = 315; continue; }
              r0[1] = r1;
            case 315:
              handler = -1;
              r1 = r0[1];
              return r1;
            case 321:
              handler = -1;
              r0 = r0[1];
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

  // F34237 · _loop
  function make34237(env) {
    return H.capture(function _loop() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = env;
            r7 = env.p;
            r11 = r7[2];
            r4 = r11.get;
            r6 = r5[2];
            r4 = Reflect.apply(r4, r11, [r6]);
            r2 = null;
            r3 = r4 == r2;
            r1 = void 0;
            r8 = void 0;
            if (r3) { block = 42; continue; }
            r8 = r4.source;
          case 42:
            r12 = r5[3];
            if (r8 === r12) { block = 462; continue; }
            r3 = r4 == r2;
            r8 = void 0;
            if (r3) { block = 67; continue; }
            r8 = r4.value;
          case 67:
            r9 = globalThis;
            r14 = H.globalValue("Map");
            r3 = r8 == r2;
            r10 = void 0;
            if (r3) { block = 104; continue; }
            r15 = r8.items;
            r13 = r15.map;
            r9 = make37524(r1);
            r10 = Reflect.apply(r13, r15, [r9]);
          case 104:
            r9 = H.scope(null);
            r13 = void 0;
            r19 = r13;
            r18 = r10;
            r10 = Reflect.construct(r14, [r18]);
            r10 = H.isObject(r10) ? r10 : r13;
            r9[0] = r10;
            r3 = r4 == r2;
            r13 = void 0;
            if (r3) { block = 151; continue; }
            r10 = r4.source;
            r13 = r10.items;
          case 151:
            r10 = r12.items;
            if (r13 === r10) { block = 243; continue; }
            r10 = env.p.p;
            r13 = r10[0];
            r10 = r10[1];
            r10 = r10[0];
            r10 = Reflect.apply(r13, r1, [r10]);
            r13 = r10.reuseRows;
            r2 = r8 == r2;
            r10 = void 0;
            if (r2) { block = 200; continue; }
            r10 = r8.items;
          case 200:
            r16 = r12.items;
            r15 = r16.filter;
            r14 = make37525(r1);
            r15 = Reflect.apply(r15, r16, [r14]);
            r14 = r15.map;
            r9 = make37526(r9);
            r9 = Reflect.apply(r14, r15, [r9]);
            r10 = Reflect.apply(r13, r1, [r10, r9]);
            block = 253; continue;
          case 243:
            r9 = r4.value;
            r10 = r9.items;
          case 253:
            if (!r8) { block = 343; continue; }
            r13 = r8.name;
            r9 = r12.name;
            if (!(r13 === r9)) { block = 343; continue; }
            r13 = r8.os;
            r9 = r12.os;
            if (!(r13 === r9)) { block = 343; continue; }
            r13 = r8.online;
            r9 = r12.online;
            if (!(r13 === r9)) { block = 343; continue; }
            r13 = r8.hostPlatform;
            r9 = r12.hostPlatform;
            if (!(r13 === r9)) { block = 343; continue; }
            r13 = r8.dataReady;
            r9 = r12.dataReady;
            if (!(r13 === r9)) { block = 343; continue; }
            r9 = r8.items;
            if (r9 === r10) { block = 409; continue; }
          case 343:
            r9 = {name: null, os: null, online: null, hostPlatform: null, dataReady: null, items: null};
            r13 = r12.name;
            r9.name = r13;
            r13 = r12.os;
            r9.os = r13;
            r13 = r12.online;
            r9.online = r13;
            r13 = r12.hostPlatform;
            r9.hostPlatform = r13;
            r13 = r12.dataReady;
            r9.dataReady = r13;
            r9.items = r10;
            r8 = r9;
          case 409:
            r10 = r11.set;
            r9 = {source: null, value: null};
            r9.source = r12;
            r9.value = r8;
            r9 = Reflect.apply(r10, r11, [r6, r9]);
            r9 = r5[0];
            r9[r6] = r8;
            r7 = r7[1];
            r7 = r7[r6];
            if (r7 === r8) { block = 460; continue; }
            r2 = true;
            r5[1] = r2;
          case 460:
            return r1;
          case 462:
            r5 = r5[0];
            r4 = r4.value;
            r5[r6] = r4;
            r0 = 1;
            return r0;
        }
      }
    }, env);
  }

  // F37524
  function make37524(env) {
    return H.capture(function fn37524(arg1) {
      const get_sessionId = arg1.sessionId;
      const value = [];
      value[0] = get_sessionId;
      value[1] = arg1;
      return value;
    }, env);
  }

  // F37525
  function make37525(env) {
    return H.capture(function fn37525(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = r1.pendingInteraction;
      if (!(r0)) {
        r0 = r1.completed;
      }
      return r0;
    }, env);
  }

  // F37526
  function make37526(env) {
    return H.capture(function fn37526(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r2 = env;
      r5 = r2[0];
      r3 = r5.get;
      r2 = r4.sessionId;
      r3 = Reflect.apply(r3, r5, [r2]);
      r2 = r4;
      if (r3) {
        r6 = r3.sessionId;
        r5 = r4.sessionId;
        r0 = r6 === r5;
        if (r0) {
          r6 = r3.title;
          r5 = r4.title;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r3.updatedAt;
          r5 = r4.updatedAt;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r3.pendingInteraction;
          r5 = r4.pendingInteraction;
          r0 = r6 === r5;
        }
        if (r0) {
          r6 = r3.completed;
          r5 = r4.completed;
          r0 = r6 === r5;
        }
        r2 = r4;
        if (r0) {
          r2 = r3;
        }
      }
      return r2;
    }, env);
  }

  return make2449(void 0);
};
