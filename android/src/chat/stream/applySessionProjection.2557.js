// Metro 2557 · applySessionProjection
module.exports = function(H) {
  // F2558
  function make2558(env) {
    return H.capture(function module2557(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[5] = make17420(scope);
      scope[6] = make17425(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applySessionProjection = make17421(scope);
      exports.clearSessionProjection = make17424(scope);
      exports.sessionActionCardsSnapshot = make17419(scope);
      exports.sessionProjectionSnapshot = make17422(scope);
      exports.subscribeSessionProjection = make17423(scope);
      scope[0] = 4;
      const value2 = {};
      scope[1] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[2] = value4;
      const global_Map2 = H.globalValue("Map");
      const value5 = Reflect.construct(global_Map2, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[3] = value6;
      const global_Set = H.globalValue("Set");
      const value7 = Reflect.construct(global_Set, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[4] = value8;
      return void 0;
    }, env);
  }

  // F17419 · sessionActionCardsSnapshot
  function make17419(env) {
    return H.capture(function sessionActionCardsSnapshot(arg1, arg2) {
      const value = env[3];
      const get_get = value.get;
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const get_deviceId = arg2.deviceId;
      const value2 = [];
      value2[0] = get_deviceId;
      const get_instanceId = arg2.instanceId;
      value2[1] = get_instanceId;
      value2[2] = arg1;
      const value3 = Reflect.apply(get_stringify, global_JSON, [value2]);
      return Reflect.apply(get_get, value, [value3]);
    }, env);
  }

  // F17420 · notify
  function make17420(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[4];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 15:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 42; continue; }
              handler = 35;
              r3 = Reflect.apply(r3, r0, []);
              block = 15; continue;
            case 35:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 42:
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

  // F17421 · applySessionProjection
  function make17421(env) {
    return H.capture(function applySessionProjection(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = arg1;
            if (!r8) { block = 620; continue; }
            r5 = arg2;
            if (!r5) { block = 620; continue; }
            if (!(typeof r5 === "object")) { block = 620; continue; }
            r12 = globalThis;
            r6 = H.globalValue("Array");
            r4 = r6.isArray;
            r4 = Reflect.apply(r4, r6, [r5]);
            if (r4) { block = 620; continue; }
            r4 = env;
            r10 = arg3;
            if (!r10) { block = 257; continue; }
            r9 = H.globalValue("JSON");
            r7 = r9.stringify;
            r11 = r10.deviceId;
            r6 = [];
            r6[0] = r11;
            r10 = r10.instanceId;
            r6[1] = r10;
            r6[2] = r8;
            r10 = Reflect.apply(r7, r9, [r6]);
            r9 = r5.actionCards;
            r6 = r4[3];
            r7 = r6.get;
            r7 = Reflect.apply(r7, r6, [r10]);
            r1 = void 0;
            if (r7 === r1) { block = 146; continue; }
            if (r9 === r1) { block = 146; continue; }
            r11 = r4[6];
            r0 = Reflect.apply(r11, r1, [r7, r9]);
            block = 150; continue;
          case 146:
            r0 = r7 === r9;
          case 150:
            if (r0) { block = 257; continue; }
            r7 = r6.delete;
            r7 = Reflect.apply(r7, r6, [r10]);
            if (r9 === r1) { block = 178; continue; }
            r7 = r6.set;
            r7 = Reflect.apply(r7, r6, [r10, r9]);
          case 178:
            r6 = r6.size;
            r0 = r4[0];
            if (!(r6 > r0)) { block = 249; continue; }
          case 191:
            r6 = r4[3];
            r7 = r6.keys;
            r9 = Reflect.apply(r7, r6, []);
            r7 = r9.next;
            r7 = Reflect.apply(r7, r9, []);
            r9 = r7.done;
            if (r9) { block = 249; continue; }
            r9 = r6.delete;
            r7 = r7.value;
            r7 = Reflect.apply(r9, r6, [r7]);
            r6 = r6.size;
            r0 = r4[0];
            if (r6 > r0) { block = 191; continue; }
          case 249:
            r6 = r4[5];
            r1 = Reflect.apply(r6, r1, []);
          case 257:
            r10 = r5.agentTeam;
            r6 = H.globalValue("Object");
            r6 = r6.prototype;
            r7 = r6.hasOwnProperty;
            r9 = r7.call;
            if (r9 === Function.prototype.call) { block = 301; continue; }
            r6 = "todos";
            r9 = Reflect.apply(r9, r7, [r5, r6]);
            block = 310; continue;
          case 301:
            r6 = "todos";
            r9 = Reflect.apply(r7, r5, [r6]);
          case 310:
            r1 = void 0;
            r6 = void 0;
            if (!r9) { block = 323; continue; }
            r6 = r5.todos;
          case 323:
            r5 = r4[2];
            r7 = r5.get;
            r7 = Reflect.apply(r7, r5, [r8]);
            r0 = r7 !== r1;
            r11 = r0;
            if (!r11) { block = 397; continue; }
            r12 = H.globalValue("Object");
            r12 = r12.prototype;
            r14 = r12.hasOwnProperty;
            r13 = r14.call;
            if (r13 === Function.prototype.call) { block = 385; continue; }
            r12 = "todos";
            r12 = Reflect.apply(r13, r14, [r7, r12]);
            block = 394; continue;
          case 385:
            r13 = "todos";
            r12 = Reflect.apply(r14, r7, [r13]);
          case 394:
            r11 = r12;
          case 397:
            if (!r0) { block = 465; continue; }
            r12 = r7.agentTeam;
            if (r10 === r1) { block = 426; continue; }
            if (r12 === r1) { block = 426; continue; }
            r13 = r4[6];
            r2 = Reflect.apply(r13, r1, [r10, r12]);
            block = 430; continue;
          case 426:
            r2 = r10 === r12;
          case 430:
            if (!r2) { block = 465; continue; }
            if (!(r9 === r11)) { block = 465; continue; }
            if (!r9) { block = 618; continue; }
            r11 = r4[6];
            r7 = r7.todos;
            r2 = Reflect.apply(r11, r1, [r6, r7]);
            if (r2) { block = 618; continue; }
          case 465:
            if (!(r10 === r1)) { block = 495; continue; }
            if (r9) { block = 495; continue; }
            if (!r0) { block = 493; continue; }
            r7 = r5.delete;
            r7 = Reflect.apply(r7, r5, [r8]);
            r7 = r4[5];
            r0 = Reflect.apply(r7, r1, []);
          case 493:
            return r1;
          case 495:
            r7 = {};
            if (r10 === r1) { block = 507; continue; }
            r7.agentTeam = r10;
          case 507:
            if (!r9) { block = 516; continue; }
            r7.todos = r6;
          case 516:
            r6 = r5.delete;
            r6 = Reflect.apply(r6, r5, [r8]);
            r6 = r5.set;
            r6 = Reflect.apply(r6, r5, [r8, r7]);
            r5 = r5.size;
            r0 = r4[0];
            if (!(r5 > r0)) { block = 608; continue; }
          case 550:
            r5 = r4[2];
            r6 = r5.keys;
            r7 = Reflect.apply(r6, r5, []);
            r6 = r7.next;
            r6 = Reflect.apply(r6, r7, []);
            r7 = r6.done;
            if (r7) { block = 608; continue; }
            r7 = r5.delete;
            r6 = r6.value;
            r6 = Reflect.apply(r7, r5, [r6]);
            r5 = r5.size;
            r0 = r4[0];
            if (r5 > r0) { block = 550; continue; }
          case 608:
            r4 = r4[5];
            r0 = Reflect.apply(r4, r1, []);
            return r1;
          case 618:
            return r1;
          case 620:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F17422 · sessionProjectionSnapshot
  function make17422(env) {
    return H.capture(function sessionProjectionSnapshot(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = env;
      r4 = r2[2];
      r3 = r4.get;
      r1 = arg1;
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[1];
      }
      return r1;
    }, env);
  }

  // F17423 · subscribeSessionProjection
  function make17423(env) {
    return H.capture(function subscribeSessionProjection(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[4];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make27852(scope);
    }, env);
  }

  // F17424 · clearSessionProjection
  function make17424(env) {
    return H.capture(function clearSessionProjection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r5 = arg1;
            r9 = arg2;
            r2 = false;
            if (!r9) { block = 72; continue; }
            r6 = r1[3];
            r4 = r6.delete;
            r3 = globalThis;
            r8 = H.globalValue("JSON");
            r7 = r8.stringify;
            r10 = r9.deviceId;
            r3 = [];
            r3[0] = r10;
            r9 = r9.instanceId;
            r3[1] = r9;
            r3[2] = r5;
            r3 = Reflect.apply(r7, r8, [r3]);
            r2 = Reflect.apply(r4, r6, [r3]);
          case 72:
            r4 = r1[2];
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
            if (r3) { block = 92; continue; }
            if (!r2) { block = 102; continue; }
          case 92:
            r1 = r1[5];
            r0 = void 0;
            r0 = Reflect.apply(r1, r0, []);
          case 102:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F17425 · sameProjection
  function make17425(env) {
    return H.capture(function sameProjection(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              if (r4 === r3) { block = 70; continue; }
              r0 = void 0;
              if (r4 === r0) { block = 66; continue; }
              if (r3 === r0) { block = 66; continue; }
              handler = 60;
              r0 = globalThis;
              r2 = H.globalValue("JSON");
              r1 = r2.stringify;
              r1 = Reflect.apply(r1, r2, [r4]);
              r2 = H.globalValue("JSON");
              r0 = r2.stringify;
              r0 = Reflect.apply(r0, r2, [r3]);
              handler = -1;
              r0 = r1 === r0;
              return r0;
            case 60:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
            case 66:
              handler = -1;
              r0 = false;
              return r0;
            case 70:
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

  // F27852
  function make27852(env) {
    return H.capture(function fn27852() {
      const get_p = env.p;
      const value = get_p[4];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  return make2558(void 0);
};
