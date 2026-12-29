// Metro 1817 · sameDeviceRows
module.exports = function(H) {
  // F1818
  function make1818(env) {
    return H.capture(function module1817(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_sameDeviceRows = make12659(void 0);
      scope[0] = fn_sameDeviceRows;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createDeviceDerivation = make12660(scope);
      exports.sameDeviceRows = fn_sameDeviceRows;
      return void 0;
    }, env);
  }

  // F12659 · sameDeviceRows
  function make12659(env) {
    return H.capture(function sameDeviceRows(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(env);
      r4 = arg1;
      r1 = arg2;
      r2[0] = r1;
      r0 = r4 === r1;
      if (!(r0)) {
        r3 = r4.length;
        r1 = r1.length;
        r1 = r3 === r1;
        if (r1) {
          r3 = r4.every;
          r2 = make23851(r2);
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F12660 · createDeviceDerivation
  function make12660(env) {
    return H.capture(function createDeviceDerivation() {
      const scope = H.scope(env);
      const global_Map = H.globalValue("Map");
      const value = Reflect.construct(global_Map, []);
      const value2 = H.isObject(value) ? value : void 0;
      scope[0] = value2;
      const global_Map2 = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map2, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      return make23852(scope);
    }, env);
  }

  // F23851
  function make23851(env) {
    return H.capture(function fn23851(arg1, arg2) {
      const value = env[0];
      const value2 = value[arg2];
      return arg1 === value2;
    }, env);
  }

  // F23852
  function make23852(env) {
    return H.capture(function fn23852(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r8 = arg2;
              r4 = void 0;
              r11 = void 0;
              r10 = void 0;
              r9 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r21 = r2;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r2;
              r7 = arg1;
              r3 = H.begin(r7);
              r2 = env.p;
            case 48:
              handler = -1;
              r12 = r7;
              step = H.next(r3); if (step) { r12 = step.value; } else { r3 = r12 = void 0; };
              r13 = r3;
              if (r13 === r4) { block = 206; continue; }
              handler = 199;
              r14 = r12.id;
              r11 = r14;
              r10 = r12.rows;
              r13 = r0[0];
              r6 = r13;
              r12 = r13.get;
              r12 = Reflect.apply(r12, r13, [r14]);
              r9 = r12;
              if (!r12) { block = 127; continue; }
              r14 = r2[0];
              r12 = r9;
              r13 = r12.rows;
              r12 = r10;
              r12 = Reflect.apply(r14, r4, [r13, r12]);
              if (r12) { block = 141; continue; }
            case 127:
              handler = 199;
              r13 = r10;
              r12 = r11;
              r14 = Reflect.apply(r8, r4, [r13, r12]);
              block = 149; continue;
            case 141:
              handler = 199;
              r12 = r9;
              r14 = r12.value;
            case 149:
              handler = 199;
              r16 = r6;
              r15 = r16.set;
              r13 = r11;
              r12 = {rows: null, value: null};
              r17 = r10;
              r12.rows = r17;
              r12.value = r14;
              r12 = Reflect.apply(r15, r16, [r13, r12]);
              r12 = r1.set;
              r12 = Reflect.apply(r12, r1, [r13, r14]);
              block = 48; continue;
            case 199:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 206:
              handler = -1;
              r3 = r0[0];
              r6 = r3;
              r2 = r3.keys;
              r7 = Reflect.apply(r2, r3, []);
              r2 = r7;
              r3 = H.begin(r2);
            case 228:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 287; continue; }
              handler = 280;
              r5 = r8;
              r7 = r1.has;
              r7 = Reflect.apply(r7, r1, [r8]);
              if (r7) { block = 278; continue; }
              r9 = r0[0];
              r6 = r9;
              r8 = r9.delete;
              r7 = r5;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 278:
              handler = 280;
              block = 228; continue;
            case 280:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 287:
              handler = -1;
              r2 = H.scope(null);
              r19 = r0[1];
              r3 = [];
              r20 = r3;
              r18 = 0;
              r4 = H.append(r20, r19, r18);
              r2[0] = r3;
              r4 = [];
              r20 = r4;
              r19 = r1;
              r5 = H.append(r20, r19, r18);
              r5 = r3.length;
              r3 = r4.length;
              if (!(r5 === r3)) { block = 361; continue; }
              r3 = r4.every;
              r2 = make32404(r2);
              r2 = Reflect.apply(r3, r4, [r2]);
              if (r2) { block = 367; continue; }
            case 361:
              handler = -1;
              r0[1] = r1;
              return r1;
            case 367:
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

  // F32404
  function make32404(env) {
    return H.capture(function fn32404(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, step;
      r5 = arg1;
      r3 = H.begin(r5);
      r4 = r5;
      step = H.next(r3); if (step) { r4 = step.value; } else { r3 = r4 = void 0; };
      r6 = r3;
      r1 = void 0;
      r0 = r6 === r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r4;
      }
      r4 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
        r6 = r3;
        r2 = r6 === r1;
        r4 = void 0;
        r0 = r2;
        if (!(r2)) {
          r4 = r5;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = env;
      r5 = arg2;
      r3 = r3[0];
      r6 = r3[r5];
      r6 = r6[0];
      r0 = r6 === r7;
      if (r0) {
        r3 = r3[r5];
        r3 = r3[1];
        r0 = r3 === r4;
      }
      return r0;
    }, env);
  }

  return make1818(void 0);
};
