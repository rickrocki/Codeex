// Metro 1423 · bindings-createBarcodeScanner
module.exports = function(H) {
  // F1424
  function make1424(env) {
    return H.capture(function module1423(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = exports;
      scope[2] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const value3 = Reflect.apply(get_keys, global_Object2, [imported]);
      const get_forEach = value3.forEach;
      const value4 = make10009(scope);
      Reflect.apply(get_forEach, value3, [value4]);
      const global_Object3 = H.globalValue("Object");
      const get_keys2 = global_Object3.keys;
      const value5 = dependencies[1];
      const imported2 = metroRequire(value5);
      const value6 = Reflect.apply(get_keys2, global_Object3, [imported2]);
      const get_forEach2 = value6.forEach;
      const value7 = make10010(scope);
      Reflect.apply(get_forEach2, value6, [value7]);
      const global_Object4 = H.globalValue("Object");
      const get_keys3 = global_Object4.keys;
      const value8 = dependencies[2];
      const imported3 = metroRequire(value8);
      const value9 = Reflect.apply(get_keys3, global_Object4, [imported3]);
      const get_forEach3 = value9.forEach;
      const value10 = make10011(scope);
      Reflect.apply(get_forEach3, value9, [value10]);
      const global_Object5 = H.globalValue("Object");
      const get_keys4 = global_Object5.keys;
      const value11 = dependencies[3];
      const imported4 = metroRequire(value11);
      const value12 = Reflect.apply(get_keys4, global_Object5, [imported4]);
      const get_forEach4 = value12.forEach;
      const value13 = make10012(scope);
      Reflect.apply(get_forEach4, value12, [value13]);
      const global_Object6 = H.globalValue("Object");
      const get_keys5 = global_Object6.keys;
      const value14 = dependencies[4];
      const imported5 = metroRequire(value14);
      const value15 = Reflect.apply(get_keys5, global_Object6, [imported5]);
      const get_forEach5 = value15.forEach;
      const value16 = make10013(scope);
      Reflect.apply(get_forEach5, value15, [value16]);
      const global_Object7 = H.globalValue("Object");
      const get_keys6 = global_Object7.keys;
      const value17 = dependencies[5];
      const imported6 = metroRequire(value17);
      const value18 = Reflect.apply(get_keys6, global_Object7, [imported6]);
      const get_forEach6 = value18.forEach;
      const value19 = make10014(scope);
      Reflect.apply(get_forEach6, value18, [value19]);
      const global_Object8 = H.globalValue("Object");
      const get_keys7 = global_Object8.keys;
      const value20 = dependencies[6];
      const imported7 = metroRequire(value20);
      const value21 = Reflect.apply(get_keys7, global_Object8, [imported7]);
      const get_forEach7 = value21.forEach;
      const value22 = make10015(scope);
      Reflect.apply(get_forEach7, value21, [value22]);
      const global_Object9 = H.globalValue("Object");
      const get_keys8 = global_Object9.keys;
      const value23 = dependencies[7];
      const imported8 = metroRequire(value23);
      const value24 = Reflect.apply(get_keys8, global_Object9, [imported8]);
      const get_forEach8 = value24.forEach;
      const value25 = make10016(scope);
      Reflect.apply(get_forEach8, value24, [value25]);
      const global_Object10 = H.globalValue("Object");
      const get_keys9 = global_Object10.keys;
      const value26 = dependencies[8];
      const imported9 = metroRequire(value26);
      const value27 = Reflect.apply(get_keys9, global_Object10, [imported9]);
      const get_forEach9 = value27.forEach;
      const value28 = make10017(scope);
      Reflect.apply(get_forEach9, value27, [value28]);
      const global_Object11 = H.globalValue("Object");
      const get_keys10 = global_Object11.keys;
      const value29 = dependencies[9];
      const imported10 = metroRequire(value29);
      const value30 = Reflect.apply(get_keys10, global_Object11, [imported10]);
      const get_forEach10 = value30.forEach;
      const value31 = make10018(scope);
      Reflect.apply(get_forEach10, value30, [value31]);
      const global_Object12 = H.globalValue("Object");
      const get_keys11 = global_Object12.keys;
      const value32 = dependencies[10];
      const imported11 = metroRequire(value32);
      const value33 = Reflect.apply(get_keys11, global_Object12, [imported11]);
      const get_forEach11 = value33.forEach;
      const value34 = make10019(scope);
      Reflect.apply(get_forEach11, value33, [value34]);
      const global_Object13 = H.globalValue("Object");
      const get_keys12 = global_Object13.keys;
      const value35 = dependencies[11];
      const imported12 = metroRequire(value35);
      const value36 = Reflect.apply(get_keys12, global_Object13, [imported12]);
      const get_forEach12 = value36.forEach;
      const value37 = make10020(scope);
      Reflect.apply(get_forEach12, value36, [value37]);
      return void 0;
    }, env);
  }

  // F10009
  function make10009(env) {
    return H.capture(function fn10009(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[0];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22453(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10010
  function make10010(env) {
    return H.capture(function fn10010(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[1];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22454(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10011
  function make10011(env) {
    return H.capture(function fn10011(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[2];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22455(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10012
  function make10012(env) {
    return H.capture(function fn10012(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[3];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22456(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10013
  function make10013(env) {
    return H.capture(function fn10013(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[4];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22457(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10014
  function make10014(env) {
    return H.capture(function fn10014(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[5];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22458(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10015
  function make10015(env) {
    return H.capture(function fn10015(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[6];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22459(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10016
  function make10016(env) {
    return H.capture(function fn10016(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[7];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22460(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10017
  function make10017(env) {
    return H.capture(function fn10017(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[8];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22461(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10018
  function make10018(env) {
    return H.capture(function fn10018(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[9];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22462(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10019
  function make10019(env) {
    return H.capture(function fn10019(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[10];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22463(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F10020
  function make10020(env) {
    return H.capture(function fn10020(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(env);
            r6 = arg1;
            r7[0] = r6;
            r2 = "default";
            if (r6 === r2) { block = 112; continue; }
            r2 = "__esModule";
            if (r6 === r2) { block = 112; continue; }
            r2 = env;
            r5 = r2[1];
            r0 = r6 in r5;
            if (!r0) { block = 71; continue; }
            r3 = r5[r6];
            r4 = r2[0];
            r2 = r2[2];
            r2 = r2[11];
            r0 = void 0;
            r2 = Reflect.apply(r4, r0, [r2]);
            r2 = r2[r6];
            if (r3 === r2) { block = 110; continue; }
          case 71:
            r2 = globalThis;
            r4 = H.globalValue("Object");
            r3 = r4.defineProperty;
            r2 = {enumerable: true, get: null};
            r7 = make22464(r7);
            r2.get = r7;
            r2 = Reflect.apply(r3, r4, [r5, r6, r2]);
            r1 = void 0;
            return r1;
          case 110:
            return r0;
          case 112:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F22453 · get
  function make22453(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[0];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22454 · get
  function make22454(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[1];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22455 · get
  function make22455(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[2];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22456 · get
  function make22456(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[3];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22457 · get
  function make22457(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[4];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22458 · get
  function make22458(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[5];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22459 · get
  function make22459(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[6];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22460 · get
  function make22460(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[7];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22461 · get
  function make22461(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[8];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22462 · get
  function make22462(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[9];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22463 · get
  function make22463(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[10];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  // F22464 · get
  function make22464(env) {
    return H.capture(function get() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[2];
      const value3 = value2[11];
      const value4 = value(value3);
      const value5 = env[0];
      return value4[value5];
    }, env);
  }

  return make1424(void 0);
};
