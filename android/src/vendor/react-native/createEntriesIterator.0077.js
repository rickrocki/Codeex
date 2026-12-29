// Metro 77 · createEntriesIterator
module.exports = function(H) {
  // F78
  function make78(env) {
    return H.capture(function module77(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createEntriesIterator = make3776(env);
      exports.createKeyIterator = make3775(env);
      exports.createValueIterator = make3774(env);
      return void 0;
    }, env);
  }

  // F3774 · createValueIterator
  function make3774(env) {
    return H.capture(function createValueIterator(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make19360(scope));
    }, env);
  }

  // F3775 · createKeyIterator
  function make3775(env) {
    return H.capture(function createKeyIterator(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make19361(scope));
    }, env);
  }

  // F3776 · createEntriesIterator
  function make3776(env) {
    return H.capture(function createEntriesIterator(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make19362(scope));
    }, env);
  }

  // F19360 · createValueIterator
  function make19360(env) {
    return H.capture(function createValueIterator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 320; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 283; continue; }
              handler = 272;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r8 = 0;
              if (r8 === r5) { block = 130; continue; }
              r9 = 1;
              if (r3 === r9) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r7 = r7 + r9;
              r5[1] = r7;
              r7 = r5[1];
              r5 = r5[0];
              r5 = r5.length;
              if (r7 < r5) { block = 198; continue; }
              block = 179; continue;
            case 102:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 130:
              handler = 272;
              r5 = 1;
              if (r3 === r5) { block = 263; continue; }
              if (r3 === r4) { block = 244; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r5 = r1[0];
              r7[0] = r5;
              r7[1] = r8;
              r7 = r7[1];
              r5 = r5.length;
              if (r7 < r5) { block = 198; continue; }
            case 179:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 198:
              handler = 272;
              r5 = r1[1];
              r7 = r5[0];
              r5 = r5[1];
              r7 = r7[r5];
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 244:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 263:
              handler = 272;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 272:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 283:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 318; continue; }
              if (r3 === r4) { block = 306; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 306:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 318:
              handler = -1;
              throw r0;
            case 320:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19361 · createKeyIterator
  function make19361(env) {
    return H.capture(function createKeyIterator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 309; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 272; continue; }
              handler = 261;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r8 = 0;
              if (r8 === r5) { block = 130; continue; }
              r9 = 1;
              if (r3 === r9) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r7 = r7 + r9;
              r5[1] = r7;
              r7 = r5[1];
              r5 = r5[0];
              r5 = r5.length;
              if (r7 < r5) { block = 195; continue; }
              block = 176; continue;
            case 102:
              handler = 261;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 261;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 130:
              handler = 261;
              r5 = 1;
              if (r3 === r5) { block = 252; continue; }
              if (r3 === r4) { block = 233; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r5 = r1[0];
              r7[0] = r5;
              r7[1] = r8;
              r7 = r7[1];
              r5 = r5.length;
              if (r7 < r5) { block = 195; continue; }
            case 176:
              handler = 261;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 195:
              handler = 261;
              r5 = r1[1];
              r7 = r5[1];
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 233:
              handler = 261;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 252:
              handler = 261;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 261:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 272:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 307; continue; }
              if (r3 === r4) { block = 295; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 295:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 307:
              handler = -1;
              throw r0;
            case 309:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F19362 · createEntriesIterator
  function make19362(env) {
    return H.capture(function createEntriesIterator(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 336; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 299; continue; }
              handler = 288;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r8 = 0;
              if (r8 === r5) { block = 130; continue; }
              r9 = 1;
              if (r3 === r9) { block = 121; continue; }
              if (r3 === r4) { block = 102; continue; }
              r5 = r1[1];
              r7 = r5[1];
              r7 = r7 + r9;
              r5[1] = r7;
              r7 = r5[1];
              r5 = r5[0];
              r5 = r5.length;
              if (r7 < r5) { block = 198; continue; }
              block = 179; continue;
            case 102:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 121:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 130:
              handler = 288;
              r5 = 1;
              if (r3 === r5) { block = 279; continue; }
              if (r3 === r4) { block = 260; continue; }
              r7 = H.scope(null);
              r1[1] = r7;
              r5 = r1[0];
              r7[0] = r5;
              r7[1] = r8;
              r7 = r7[1];
              r5 = r5.length;
              if (r7 < r5) { block = 198; continue; }
            case 179:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 198:
              handler = 288;
              r5 = r1[1];
              r8 = r5[1];
              r7 = [];
              r7[0] = r8;
              r8 = r5[0];
              r5 = r5[1];
              r5 = r8[r5];
              r7[1] = r5;
              r5 = 1;
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 260:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 279:
              handler = 288;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 288:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 299:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 334; continue; }
              if (r3 === r4) { block = 322; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 322:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 334:
              handler = -1;
              throw r0;
            case 336:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make78(void 0);
};
