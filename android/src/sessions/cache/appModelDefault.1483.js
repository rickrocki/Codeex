// Metro 1483 · appModelDefault
module.exports = function(H) {
  // F1484
  function make1484(env) {
    return H.capture(function module1483(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[8] = make10623(scope);
      scope[10] = make10625(scope);
      scope[11] = make10628(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appModelDefault = make10626(scope);
      exports.clearAppModelDefault = make10630(scope);
      exports.loadAppModelDefault = make10627(scope);
      exports.rememberAppModelDefault = make10629(scope);
      exports.subscribeAppModelDefault = make10624(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      scope[4] = "@dsh/app-model-default/v1/";
      const global_Map = H.globalValue("Map");
      const value8 = Reflect.construct(global_Map, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[5] = value9;
      const global_Map2 = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[6] = value11;
      const global_Map3 = H.globalValue("Map");
      const value12 = Reflect.construct(global_Map3, []);
      const value13 = H.isObject(value12) ? value12 : void 0;
      scope[7] = value13;
      scope[9] = make10631(scope);
      return void 0;
    }, env);
  }

  // F10623 · notify
  function make10623(env) {
    return H.capture(function notify(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = r0[7];
              r1 = r2.get;
              r0 = arg1;
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = null;
              if (!(r0 == r1)) { block = 30; continue; }
              r0 = [];
            case 30:
              handler = -1;
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 38:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 65; continue; }
              handler = 58;
              r3 = Reflect.apply(r3, r0, []);
              block = 38; continue;
            case 58:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 65:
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

  // F10624 · subscribeAppModelDefault
  function make10624(env) {
    return H.capture(function subscribeAppModelDefault(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = env;
      r1 = H.scope(env);
      r4 = arg2;
      r1[0] = r4;
      r3 = r2[9];
      if (!(typeof r3 === "function")) {
        r9 = "Trying to call a non-function";
        r3 = H.invalid(r9);
      }
      r6 = arg1;
      r5 = r2[4];
      r7 = r2[0];
      r3 = r2[1];
      r3 = r3[3];
      r0 = void 0;
      r3 = Reflect.apply(r7, r0, [r3]);
      r3 = r3.identitySegment;
      r3 = Reflect.apply(r3, r0, [r6]);
      r7 = r5 + r3;
      r1[1] = r7;
      r6 = r2[7];
      r2 = r6.get;
      r3 = Reflect.apply(r2, r6, [r7]);
      if (!(r3)) {
        r2 = globalThis;
        r2 = H.globalValue("Set");
        r5 = void 0;
        r10 = r5;
        r2 = Reflect.construct(r2, []);
        r2 = H.isObject(r2) ? r2 : r5;
        r5 = r6.set;
        r5 = Reflect.apply(r5, r6, [r7, r2]);
        r3 = r2;
      }
      r2 = r3.add;
      r2 = Reflect.apply(r2, r3, [r4]);
      r1 = make22710(r1);
      return r1;
    }, env);
  }

  // F10625 · selectionOf
  function make10625(env) {
    return H.capture(function selectionOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r4 = arg1;
            r2 = r1[0];
            r1 = r1[1];
            r1 = r1[3];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
            r1 = r1.isRecord;
            r1 = Reflect.apply(r1, r0, [r4]);
            if (!r1) { block = 166; continue; }
            r1 = r4.provider;
            if (!(typeof r1 === "string")) { block = 166; continue; }
            r1 = r4.provider;
            if (!r1) { block = 166; continue; }
            r1 = r4.model;
            if (!(typeof r1 === "string")) { block = 166; continue; }
            r1 = r4.model;
            if (!r1) { block = 166; continue; }
            r1 = {provider: null, model: null};
            r2 = r4.provider;
            r1.provider = r2;
            r2 = r4.model;
            r1.model = r2;
            r2 = r4.reasoningEffort;
            if (!(typeof r2 === "string")) { block = 131; continue; }
            r2 = r4.reasoningEffort;
            if (r2) { block = 135; continue; }
          case 131:
            r2 = {};
            block = 154; continue;
          case 135:
            r3 = {reasoningEffort: null};
            r4 = r4.reasoningEffort;
            r3.reasoningEffort = r4;
            r2 = r3;
          case 154:
            r6 = r1;
            r5 = r2;
            r2 = H.spread(r6, r5);
            return r1;
          case 166:
            r0 = null;
            return r0;
        }
      }
    }, env);
  }

  // F10626 · appModelDefault
  function make10626(env) {
    return H.capture(function appModelDefault(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r3 = r1[5];
      r2 = r3.get;
      r4 = r1[9];
      if (!(typeof r4 === "function")) {
        r7 = "Trying to call a non-function";
        r4 = H.invalid(r7);
      }
      r5 = arg1;
      r4 = r1[4];
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[3];
      r0 = void 0;
      r1 = Reflect.apply(r6, r0, [r1]);
      r1 = r1.identitySegment;
      r1 = Reflect.apply(r1, r0, [r5]);
      r1 = r4 + r1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = null;
      }
      return r1;
    }, env);
  }

  // F10627 · loadAppModelDefault
  function make10627(env) {
    return H.capture(function loadAppModelDefault(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[11];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F10628 · _loadAppModelDefault
  function make10628(env) {
    return H.capture(function _loadAppModelDefault() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make22711(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[11] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F10629 · rememberAppModelDefault
  function make10629(env) {
    return H.capture(function rememberAppModelDefault(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r8 = arg2;
            r5 = r6[0];
            r3 = r6[1];
            r2 = r3[3];
            r0 = void 0;
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.isRecord;
            r2 = Reflect.apply(r2, r0, [r8]);
            r9 = null;
            if (!r2) { block = 177; continue; }
            r2 = r8.provider;
            r9 = null;
            if (!(typeof r2 === "string")) { block = 177; continue; }
            r2 = r8.provider;
            r9 = null;
            if (!r2) { block = 177; continue; }
            r2 = r8.model;
            r9 = null;
            if (!(typeof r2 === "string")) { block = 177; continue; }
            r2 = r8.model;
            r9 = null;
            if (!r2) { block = 177; continue; }
            r2 = {provider: null, model: null};
            r4 = r8.provider;
            r2.provider = r4;
            r4 = r8.model;
            r2.model = r4;
            r4 = r8.reasoningEffort;
            if (!(typeof r4 === "string")) { block = 141; continue; }
            r4 = r8.reasoningEffort;
            if (r4) { block = 145; continue; }
          case 141:
            r4 = {};
            block = 164; continue;
          case 145:
            r7 = {reasoningEffort: null};
            r8 = r8.reasoningEffort;
            r7.reasoningEffort = r8;
            r4 = r7;
          case 164:
            r11 = r2;
            r10 = r4;
            r4 = H.spread(r11, r10);
            r9 = r2;
          case 177:
            r2 = H.scope(env);
            r2[0] = r9;
            if (r9) { block = 206; continue; }
            r4 = globalThis;
            r7 = H.globalValue("Promise");
            r4 = r7.resolve;
            r4 = Reflect.apply(r4, r7, []);
            return r4;
          case 206:
            r4 = r6[9];
            if (typeof r4 === "function") { block = 228; continue; }
            r11 = "Trying to call a non-function";
            r4 = H.invalid(r11);
          case 228:
            r8 = arg1;
            r7 = r6[4];
            r4 = r3[3];
            r4 = Reflect.apply(r5, r0, [r4]);
            r4 = r4.identitySegment;
            r4 = Reflect.apply(r4, r0, [r8]);
            r4 = r7 + r4;
            r2[1] = r4;
            r8 = r6[5];
            r7 = r8.set;
            r7 = Reflect.apply(r7, r8, [r4, r9]);
            r6 = r6[8];
            r1 = Reflect.apply(r6, r0, [r4]);
            r3 = r3[3];
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.enqueueWrite;
            r2 = make22712(r2);
            r2 = Reflect.apply(r3, r0, [r4, r2]);
            return r2;
        }
      }
    }, env);
  }

  // F10630 · clearAppModelDefault
  function make10630(env) {
    return H.capture(function clearAppModelDefault(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r5 = env;
      r2 = r5[9];
      if (!(typeof r2 === "function")) {
        r9 = "Trying to call a non-function";
        r2 = H.invalid(r9);
      }
      r7 = arg1;
      r6 = r5[4];
      r4 = r5[0];
      r2 = r5[1];
      r3 = r2[3];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r3 = r3.identitySegment;
      r3 = Reflect.apply(r3, r0, [r7]);
      r3 = r6 + r3;
      r7 = r5[5];
      r6 = r7.set;
      r1 = null;
      r6 = Reflect.apply(r6, r7, [r3, r1]);
      r5 = r5[8];
      r1 = Reflect.apply(r5, r0, [r3]);
      r2 = r2[3];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.removeByKey;
      r2 = Reflect.apply(r2, r0, [r3]);
      return r2;
    }, env);
  }

  // F10631 · keyOf
  function make10631(env) {
    return H.capture(function keyOf(arg1) {
      const value = env[4];
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[3];
      const value5 = value2(value4);
      const get_identitySegment = value5.identitySegment;
      const value6 = get_identitySegment(arg1);
      return value + value6;
    }, env);
  }

  // F22710
  function make22710(env) {
    return H.capture(function fn22710() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r4 = env.p;
      r5 = r4[7];
      r6 = r5.get;
      r4 = r3[1];
      r6 = Reflect.apply(r6, r5, [r4]);
      r1 = null;
      if (!(r6 == r1)) {
        r7 = r6.delete;
        r3 = r3[0];
        r3 = Reflect.apply(r7, r6, [r3]);
      }
      r2 = r6 == r1;
      r1 = void 0;
      r3 = void 0;
      if (!(r2)) {
        r3 = r6.size;
      }
      r0 = 0;
      if (!(!(r3 === r0))) {
        r3 = r5.delete;
        r3 = Reflect.apply(r3, r5, [r4]);
      }
      return r1;
    }, env);
  }

  // F22711
  function make22711(env) {
    return H.capture(function fn22711(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make31758(scope));
    }, env);
  }

  // F22712
  function make22712(env) {
    return H.capture(function fn22712() {
      const get_p = env.p;
      const value = get_p[3];
      const get_default = value.default;
      const get_setItem = get_default.setItem;
      const value2 = env[1];
      const global_JSON = H.globalValue("JSON");
      const get_stringify = global_JSON.stringify;
      const value3 = env[0];
      const value4 = Reflect.apply(get_stringify, global_JSON, [value3]);
      return Reflect.apply(get_setItem, get_default, [value2, value4]);
    }, env);
  }

  // F31758 · ?anon_0_
  function make31758(env) {
    return H.capture(function fn31758(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 657; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r12 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = null;
              r9 = void 0;
              r8 = env.p;
              if (r12 === r7) { block = 623; continue; }
            case 51:
              handler = 588;
              r2 = r4;
              r1[7] = r4;
              r12 = r1[6];
              if (r11 === r12) { block = 335; continue; }
              if (r5 === r12) { block = 262; continue; }
              if (r3 === r5) { block = 253; continue; }
              if (r3 === r4) { block = 170; continue; }
              r1[5] = r11;
              r12 = r1[2];
              r13 = r1[3];
              r15 = r13[6];
              r14 = r15.get;
              r13 = r12[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r12 = r12[1];
              if (!(r13 === r12)) { block = 151; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[6];
              r13 = r14.delete;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
            case 151:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 170:
              handler = 588;
              r1[5] = r11;
              r12 = r1[2];
              r13 = r1[3];
              r15 = r13[6];
              r14 = r15.get;
              r13 = r12[0];
              r13 = Reflect.apply(r14, r15, [r13]);
              r12 = r12[1];
              if (!(r13 === r12)) { block = 234; continue; }
              r12 = r1[2];
              r13 = r1[3];
              r14 = r13[6];
              r13 = r14.delete;
              r12 = r12[0];
              r12 = Reflect.apply(r13, r14, [r12]);
            case 234:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 253:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 262:
              handler = 588;
              r13 = r1[2];
              r14 = r1[3];
              r12 = r1[4];
              r6 = r12;
              r1[5] = r11;
              r16 = r14[6];
              r15 = r16.get;
              r14 = r13[0];
              r14 = Reflect.apply(r15, r16, [r14]);
              r13 = r13[1];
              if (!(r14 === r13)) { block = 333; continue; }
              r13 = r1[2];
              r14 = r1[3];
              r15 = r14[6];
              r14 = r15.delete;
              r13 = r13[0];
              r13 = Reflect.apply(r14, r15, [r13]);
            case 333:
              handler = 588;
              throw r12;
            case 335:
              handler = 588;
              if (r3 === r5) { block = 579; continue; }
              if (r3 === r4) { block = 560; continue; }
              r1[3] = r8;
              r12 = H.scope(r8);
              r1[2] = r12;
              r14 = r1[0];
              r12[0] = r9;
              r12[1] = r9;
              r13 = r8[9];
              r14 = Reflect.apply(r13, r9, [r14]);
              r12[0] = r14;
              r13 = r8[5];
              r15 = r13.has;
              r15 = Reflect.apply(r15, r13, [r14]);
              if (r15) { block = 515; continue; }
              r16 = r8[6];
              r15 = r16.get;
              r15 = Reflect.apply(r15, r16, [r14]);
              if (r15) { block = 496; continue; }
              r16 = r8[2];
              r17 = r16.default;
              r16 = make36549(r12);
              r16 = Reflect.apply(r17, r9, [r16]);
              r16 = Reflect.apply(r16, r9, []);
              r12[1] = r16;
              r17 = r8[6];
              r12 = r17.set;
              r12 = Reflect.apply(r12, r17, [r14, r16]);
              r1[5] = r5;
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r12 = {value: null, done: false};
              r12.value = r16;
              return r12;
            case 496:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r15;
              return r12;
            case 515:
              handler = 588;
              r12 = r13.get;
              r12 = Reflect.apply(r12, r13, [r14]);
              r1[1] = r12;
              if (!(r12 == r10)) { block = 537; continue; }
              r1[1] = r10;
            case 537:
              handler = 588;
              r13 = r1[1];
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r13;
              return r12;
            case 560:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r12 = {value: null, done: true};
              r12.value = r0;
              return r12;
            case 579:
              handler = 588;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 588:
              handler = -1;
              r12 = caught;
              r6 = r12;
              r1[4] = r12;
              r12 = r1[5];
              if (r11 === r12) { block = 614; continue; }
              r1[6] = r5;
              block = 51; continue;
            case 614:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 623:
              handler = -1;
              if (r3 === r5) { block = 655; continue; }
              if (r3 === r4) { block = 643; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 643:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 655:
              handler = -1;
              throw r0;
            case 657:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36549
  function make36549(env) {
    return H.capture(function fn36549() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make38271(scope));
    }, env);
  }

  // F38271 · ?anon_0_
  function make38271(env) {
    return H.capture(function fn38271() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 504; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = null;
              r9 = r12.p;
              r8 = globalThis;
              if (r6 === r7) { block = 470; continue; }
            case 57:
              handler = 442;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 329; continue; }
              if (r5 === r6) { block = 187; continue; }
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 155; continue; }
              r6 = r1[1];
              r6[1] = r0;
              r15 = r6[1];
              r14 = null;
              if (!r15) { block = 141; continue; }
              r15 = r1[2];
              r15 = r15.p;
              r15 = r15[10];
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r6 = r6[1];
              r6 = Reflect.apply(r16, r17, [r6]);
              r14 = Reflect.apply(r15, r11, [r6]);
            case 141:
              handler = 442;
              r6 = r1[1];
              r6[0] = r14;
              r1[3] = r13;
              block = 191; continue;
            case 155:
              handler = 442;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 178:
              handler = 442;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 187:
              handler = 442;
              r1[3] = r13;
            case 191:
              handler = 442;
              r6 = r1[2];
              r14 = r6.p;
              r15 = r14[5];
              r14 = r15.has;
              r6 = r6[0];
              r6 = Reflect.apply(r14, r15, [r6]);
              if (r6) { block = 268; continue; }
              r15 = r1[1];
              r6 = r1[2];
              r14 = r6.p;
              r18 = r14[5];
              r17 = r18.set;
              r16 = r6[0];
              r15 = r15[0];
              r15 = Reflect.apply(r17, r18, [r16, r15]);
              r14 = r14[8];
              r6 = r6[0];
              r6 = Reflect.apply(r14, r11, [r6]);
            case 268:
              handler = 442;
              r6 = r1[2];
              r14 = r6.p;
              r15 = r14[5];
              r14 = r15.get;
              r6 = r6[0];
              r6 = Reflect.apply(r14, r15, [r6]);
              r1[0] = r6;
              if (!(r6 == r10)) { block = 306; continue; }
              r1[0] = r10;
            case 306:
              handler = 442;
              r14 = r1[0];
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r14;
              return r6;
            case 329:
              handler = 442;
              if (r3 === r5) { block = 433; continue; }
              if (r3 === r4) { block = 414; continue; }
              r1[2] = r12;
              r6 = H.scope(null);
              r1[1] = r6;
              r6[1] = r11;
              r6[0] = r10;
              r1[3] = r5;
              r6 = r9[3];
              r15 = r6.default;
              r14 = r15.getItem;
              r6 = r12[0];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 414:
              handler = 442;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 433:
              handler = 442;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 442:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 461; continue; }
              r1[4] = r5;
              block = 57; continue;
            case 461:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 470:
              handler = -1;
              if (r3 === r5) { block = 502; continue; }
              if (r3 === r4) { block = 490; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 490:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 502:
              handler = -1;
              throw r0;
            case 504:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r20 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r20);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1484(void 0);
};
