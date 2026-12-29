// Metro 1496 · ensureWorkspacePinsLoaded
module.exports = function(H) {
  // F1497
  function make1497(env) {
    return H.capture(function module1496(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[9] = make10784(scope);
      scope[10] = make10785(void 0);
      scope[11] = make10786(scope);
      scope[12] = make10787(scope);
      scope[13] = make10788(scope);
      const fn_ensureWorkspacePinsLoaded = make10789(scope);
      scope[14] = fn_ensureWorkspacePinsLoaded;
      scope[15] = make10792(scope);
      scope[16] = make10793(scope);
      scope[17] = make10796(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.PINNED_WORKSPACES_KEY = void 0;
      exports.clearWorkspacePinsForDevice = make10795(scope);
      exports.ensureWorkspacePinsLoaded = fn_ensureWorkspacePinsLoaded;
      exports.getWorkspacePins = make10790(scope);
      exports.subscribeWorkspacePins = make10791(scope);
      exports.toggleWorkspacePin = make10794(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[0] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[1] = value7;
      exports.PINNED_WORKSPACES_KEY = "dsh.drawer.pinnedWorkspaces";
      scope[2] = "dsh.drawer.pinnedWorkspaces";
      scope[3] = null;
      scope[4] = false;
      scope[5] = null;
      const global_Set = H.globalValue("Set");
      const value8 = Reflect.construct(global_Set, []);
      const value9 = H.isObject(value8) ? value8 : void 0;
      scope[6] = value9;
      const global_Set2 = H.globalValue("Set");
      const value10 = Reflect.construct(global_Set2, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[7] = value11;
      const value12 = [];
      scope[8] = value12;
      return void 0;
    }, env);
  }

  // F10784 · notify
  function make10784(env) {
    return H.capture(function notify() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r0 = r0[7];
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

  // F10785 · parse
  function make10785(env) {
    return H.capture(function parse(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r4 = void 0;
              r5 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r1 = r2.isArray;
              r1 = Reflect.apply(r1, r2, [r6]);
              if (r1) { block = 34; continue; }
              r1 = [];
              return r1;
            case 34:
              handler = -1;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r9 = r1;
              r0 = Reflect.construct(r0, []);
              r3 = H.isObject(r0) ? r0 : r1;
              r0 = [];
              r1 = r6;
              r2 = H.begin(r1);
            case 65:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r4) { block = 146; continue; }
              handler = 139;
              r5 = r6;
              if (!(typeof r6 === "string")) { block = 137; continue; }
              r6 = r5;
              if (!r6) { block = 137; continue; }
              r7 = r3.has;
              r6 = r5;
              r6 = Reflect.apply(r7, r3, [r6]);
              if (r6) { block = 137; continue; }
              r6 = r3.add;
              r7 = r5;
              r6 = Reflect.apply(r6, r3, [r7]);
              r6 = r0.push;
              r6 = Reflect.apply(r6, r0, [r7]);
              block = 65; continue;
            case 137:
              handler = 139;
              block = 65; continue;
            case 139:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 146:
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

  // F10786 · matchesClearedDevice
  function make10786(env) {
    return H.capture(function matchesClearedDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r0 = env;
              r0 = r0[6];
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 18:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r5 = step.value; } else { r1 = r5 = void 0; };
              r4 = r1;
              if (r4 === r0) { block = 64; continue; }
              handler = 57;
              r4 = r3.startsWith;
              r4 = Reflect.apply(r4, r3, [r5]);
              if (r4) { block = 47; continue; }
              block = 18; continue;
            case 47:
              handler = -1;
              r0 = r1;
              H.close(r0, false);
              r0 = true;
              return r0;
            case 57:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 64:
              handler = -1;
              r0 = false;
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

  // F10787 · load
  function make10787(env) {
    return H.capture(function load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[13];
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

  // F10788 · _load
  function make10788(env) {
    return H.capture(function _load() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22786(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[13] = r2;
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

  // F10789 · ensureWorkspacePinsLoaded
  function make10789(env) {
    return H.capture(function ensureWorkspacePinsLoaded() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = env;
      r0 = r3[4];
      if (!(r0)) {
        r1 = r3[5];
        if (!(r1)) {
          r2 = r3[12];
          r0 = void 0;
          r5 = Reflect.apply(r2, r0, []);
          r4 = r5.finally;
          r2 = make22787(r3);
          r2 = Reflect.apply(r4, r5, [r2]);
          r3[5] = r2;
          r1 = r2;
        }
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Promise");
      r1 = r2.resolve;
      r1 = Reflect.apply(r1, r2, []);
      return r1;
    }, env);
  }

  // F10790 · getWorkspacePins
  function make10790(env) {
    return H.capture(function getWorkspacePins() {
      var r0, r1, r2;
      r2 = env;
      r1 = r2[3];
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[8];
      }
      return r1;
    }, env);
  }

  // F10791 · subscribeWorkspacePins
  function make10791(env) {
    return H.capture(function subscribeWorkspacePins(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[7];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make22788(scope);
    }, env);
  }

  // F10792 · persist
  function make10792(env) {
    return H.capture(function persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[16];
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

  // F10793 · _persist
  function make10793(env) {
    return H.capture(function _persist() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22789(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[16] = r2;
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

  // F10794 · toggleWorkspacePin
  function make10794(env) {
    return H.capture(function toggleWorkspacePin(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = H.scope(null);
              r4 = arg1;
              r3[0] = r4;
              r0 = void 0;
              r6 = void 0;
              if (!(typeof r4 === "string")) { block = 204; continue; }
              if (!r4) { block = 204; continue; }
              r1 = env;
              r7 = r1[6];
              r2 = r7;
              r5 = H.begin(r2);
            case 44:
              handler = -1;
              r7 = r2;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r7 = r5;
              if (r7 === r0) { block = 100; continue; }
              handler = 93;
              r6 = r8;
              r7 = r4.startsWith;
              r7 = Reflect.apply(r7, r4, [r8]);
              if (!r7) { block = 91; continue; }
              r9 = r1[6];
              r8 = r9.delete;
              r7 = r6;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 91:
              handler = 93;
              block = 44; continue;
            case 93:
              handler = -1;
              r2 = caught;
              H.close(r5, true);
              throw r2;
            case 100:
              handler = -1;
              r5 = r1[3];
              r2 = null;
              if (!(r5 == r2)) { block = 114; continue; }
              r5 = [];
            case 114:
              handler = -1;
              r2 = r5.includes;
              r2 = Reflect.apply(r2, r5, [r4]);
              if (r2) { block = 150; continue; }
              r2 = [];
              r2[0] = r4;
              r10 = 1;
              r12 = r2;
              r11 = r5;
              r4 = H.append(r12, r11, r10);
              block = 165; continue;
            case 150:
              handler = -1;
              r4 = r5.filter;
              r3 = make22790(r3);
              r2 = Reflect.apply(r4, r5, [r3]);
            case 165:
              handler = -1;
              r1[3] = r2;
              r2 = r1[9];
              r2 = Reflect.apply(r2, r0, []);
              r2 = r1[4];
              if (r2) { block = 194; continue; }
              r2 = r1[14];
              r2 = Reflect.apply(r2, r0, []);
              block = 202; continue;
            case 194:
              handler = -1;
              r1 = r1[15];
              r1 = Reflect.apply(r1, r0, []);
            case 202:
              handler = -1;
              return r0;
            case 204:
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

  // F10795 · clearWorkspacePinsForDevice
  function make10795(env) {
    return H.capture(function clearWorkspacePinsForDevice(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[17];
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

  // F10796 · _clearWorkspacePinsForDevice
  function make10796(env) {
    return H.capture(function _clearWorkspacePinsForDevice() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[0];
      r5 = r2.default;
      r2 = make22791(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[17] = r2;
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

  // F22786
  function make22786(env) {
    return H.capture(function fn22786() {
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make31789(scope));
    }, env);
  }

  // F22787
  function make22787(env) {
    return H.capture(function fn22787() {
      env[5] = null;
      return void 0;
    }, env);
  }

  // F22788
  function make22788(env) {
    return H.capture(function fn22788() {
      const get_p = env.p;
      const value = get_p[7];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F22789
  function make22789(env) {
    return H.capture(function fn22789() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[1] = 0;
      scope[3] = 0;
      return H.generator(make31790(scope));
    }, env);
  }

  // F22790
  function make22790(env) {
    return H.capture(function fn22790(arg1) {
      const value = env[0];
      return arg1 !== value;
    }, env);
  }

  // F22791
  function make22791(env) {
    return H.capture(function fn22791(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make31791(scope));
    }, env);
  }

  // F31789 · ?anon_0_
  function make31789(env) {
    return H.capture(function fn31789() {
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
              if (r0 === r4) { block = 666; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r13 = 0;
              r12 = env.p;
              r11 = void 0;
              r10 = true;
              r9 = null;
              r8 = globalThis;
              if (r6 === r7) { block = 632; continue; }
            case 55:
              handler = 604;
              r2 = r4;
              r1[5] = r4;
              r6 = r1[4];
              if (r13 === r6) { block = 474; continue; }
              if (r5 === r6) { block = 227; continue; }
              if (r4 === r6) { block = 123; continue; }
              if (r3 === r5) { block = 114; continue; }
              if (!(r3 === r4)) { block = 416; continue; }
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 114:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 123:
              handler = 604;
              if (r3 === r5) { block = 218; continue; }
              if (r3 === r4) { block = 195; continue; }
              r14 = r1[1];
              r6 = r1[2];
              r14[1] = r0;
              r15 = r6[10];
              r16 = r14[1];
              r6 = null;
              if (!r16) { block = 176; continue; }
              r17 = H.globalValue("JSON");
              r16 = r17.parse;
              r14 = r14[1];
              r6 = Reflect.apply(r16, r17, [r14]);
            case 176:
              handler = 604;
              r14 = r1[1];
              r6 = Reflect.apply(r15, r11, [r6]);
              r14[0] = r6;
              r1[3] = r13;
              block = 243; continue;
            case 195:
              handler = 604;
              r1[3] = r13;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 218:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 227:
              handler = 604;
              r14 = r1[1];
              r1[3] = r13;
              r6 = [];
              r14[0] = r6;
            case 243:
              handler = 604;
              r6 = r1[2];
              r6 = r6[3];
              r1[0] = r6;
              if (!(r6 == r9)) { block = 267; continue; }
              r6 = [];
              r1[0] = r6;
            case 267:
              handler = 604;
              r6 = r1[1];
              r14 = r1[2];
              r15 = r1[0];
              r6[2] = r15;
              r17 = r6[2];
              r16 = r17.filter;
              r15 = make36557(r6);
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[3] = r15;
              r17 = r6[0];
              r16 = r17.filter;
              r15 = r6.p;
              r15 = make36558(r15);
              r15 = Reflect.apply(r16, r17, [r15]);
              r6[4] = r15;
              r19 = r6[3];
              r15 = [];
              r20 = r15;
              r18 = 0;
              r18 = H.append(r20, r19, r18);
              r19 = r6[4];
              r20 = r15;
              r16 = H.append(r20, r19, r18);
              r14[3] = r15;
              r14[4] = r10;
              r14 = r14[9];
              r14 = Reflect.apply(r14, r11, []);
              r6 = r6[3];
              r6 = r6.length;
              if (r6 > r13) { block = 435; continue; }
              r6 = r1[1];
              r14 = r6[4];
              r14 = r14.length;
              r6 = r6[0];
              r6 = r6.length;
              if (!(r14 === r6)) { block = 435; continue; }
            case 416:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 435:
              handler = 604;
              r6 = r1[2];
              r6 = r6[15];
              r14 = Reflect.apply(r6, r11, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 474:
              handler = 604;
              if (r3 === r5) { block = 595; continue; }
              if (r3 === r4) { block = 576; continue; }
              r1[2] = r12;
              r14 = H.scope(r12);
              r1[1] = r14;
              r14[1] = r11;
              r14[2] = r11;
              r14[3] = r11;
              r14[4] = r11;
              r6 = [];
              r14[0] = r6;
              r1[3] = r5;
              r6 = r12[1];
              r15 = r6.default;
              r14 = r15.getItem;
              r6 = r12[2];
              r14 = Reflect.apply(r14, r15, [r6]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r14;
              return r6;
            case 576:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 595:
              handler = 604;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 604:
              handler = -1;
              r6 = caught;
              r14 = r1[3];
              if (r13 === r14) { block = 623; continue; }
              r1[4] = r5;
              block = 55; continue;
            case 623:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 632:
              handler = -1;
              if (r3 === r5) { block = 664; continue; }
              if (r3 === r4) { block = 652; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 652:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 664:
              handler = -1;
              throw r0;
            case 666:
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

  // F31790 · ?anon_0_
  function make31790(env) {
    return H.capture(function fn31790() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 333; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r6 = r2;
              r7 = 3;
              r5 = 1;
              r11 = 0;
              r10 = env.p;
              r9 = globalThis;
              r8 = null;
              if (r6 === r7) { block = 299; continue; }
            case 51:
              handler = 271;
              r2 = r4;
              r1[1] = r4;
              r6 = r1[2];
              if (r11 === r6) { block = 139; continue; }
              if (r5 === r6) { block = 116; continue; }
              if (r3 === r5) { block = 107; continue; }
              if (r3 === r4) { block = 84; continue; }
              r1[3] = r11;
              block = 120; continue;
            case 84:
              handler = 271;
              r1[3] = r11;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 107:
              handler = 271;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 116:
              handler = 271;
              r1[3] = r11;
            case 120:
              handler = 271;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: void 0, done: true};
              return r6;
            case 139:
              handler = 271;
              if (r3 === r5) { block = 262; continue; }
              if (r3 === r4) { block = 243; continue; }
              r1[3] = r5;
              r6 = r10[1];
              r14 = r6.default;
              r13 = r14.setItem;
              r12 = r10[2];
              r16 = H.globalValue("JSON");
              r15 = r16.stringify;
              r6 = r10[3];
              r1[0] = r6;
              if (!(r6 == r8)) { block = 201; continue; }
              r6 = [];
              r1[0] = r6;
            case 201:
              handler = 271;
              r6 = r1[0];
              r6 = Reflect.apply(r15, r16, [r6]);
              r12 = Reflect.apply(r13, r14, [r12, r6]);
              r1[2] = r4;
              r2 = r5;
              r1[1] = r5;
              handler = -1;
              r6 = {value: null, done: false};
              r6.value = r12;
              return r6;
            case 243:
              handler = 271;
              r2 = r7;
              r1[1] = r7;
              handler = -1;
              r6 = {value: null, done: true};
              r6.value = r0;
              return r6;
            case 262:
              handler = 271;
              r2 = r7;
              r1[1] = r7;
              throw r0;
            case 271:
              handler = -1;
              r6 = caught;
              r12 = r1[3];
              if (r11 === r12) { block = 290; continue; }
              r1[2] = r5;
              block = 51; continue;
            case 290:
              handler = -1;
              r2 = r7;
              r1[1] = r7;
              throw r6;
            case 299:
              handler = -1;
              if (r3 === r5) { block = 331; continue; }
              if (r3 === r4) { block = 319; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 319:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 331:
              handler = -1;
              throw r0;
            case 333:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F31791 · ?anon_0_
  function make31791(env) {
    return H.capture(function fn31791(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 533; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 496; continue; }
              handler = 485;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 173; continue; }
              r5 = 1;
              if (r5 === r7) { block = 118; continue; }
              if (r3 === r5) { block = 109; continue; }
              if (r3 === r4) { block = 90; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 90:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 109:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 118:
              handler = 485;
              if (r3 === r5) { block = 164; continue; }
              if (r3 === r4) { block = 145; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 145:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 164:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 173:
              handler = 485;
              r5 = 1;
              if (r3 === r5) { block = 476; continue; }
              if (r3 === r4) { block = 457; continue; }
              r8 = r1[0];
              r12 = "";
              r11 = r12;
              if (!(typeof r8 === "string")) { block = 218; continue; }
              r7 = r8.trim;
              r11 = Reflect.apply(r7, r8, []);
            case 218:
              handler = 485;
              if (r11) { block = 240; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 240:
              handler = 485;
              r7 = env.p;
              r8 = H.scope(null);
              r9 = globalThis;
              r9 = H.globalValue("HermesInternal");
              r10 = r9.concat;
              r9 = ":";
              r11 = Reflect.apply(r10, r12, [r11, r9]);
              r8[0] = r11;
              r10 = r7[6];
              r9 = r10.add;
              r9 = Reflect.apply(r9, r10, [r11]);
              r9 = r7[4];
              if (r9) { block = 334; continue; }
              r10 = r7[14];
              r9 = void 0;
              r10 = Reflect.apply(r10, r9, []);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r9 = {value: null, done: false};
              r9.value = r10;
              return r9;
            case 334:
              handler = 485;
              r10 = r7[3];
              r1[1] = r10;
              r9 = null;
              if (!(r10 == r9)) { block = 356; continue; }
              r9 = [];
              r1[1] = r9;
            case 356:
              handler = 485;
              r9 = r1[1];
              r10 = r9.filter;
              r8 = make36559(r8);
              r8 = Reflect.apply(r10, r9, [r8]);
              r10 = r8.length;
              r9 = r9.length;
              if (r10 === r9) { block = 438; continue; }
              r7[3] = r8;
              r9 = r7[9];
              r8 = void 0;
              r9 = Reflect.apply(r9, r8, []);
              r7 = r7[15];
              r7 = Reflect.apply(r7, r8, []);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 438:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 457:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 476:
              handler = 485;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 485:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 496:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 519; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 519:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 531:
              handler = -1;
              throw r0;
            case 533:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F36557
  function make36557(env) {
    return H.capture(function fn36557(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = r4.includes;
      r2 = Reflect.apply(r2, r4, [r3]);
      r0 = !r2;
      if (!(r2)) {
        r2 = env.p;
        r2 = r2[11];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, [r3]);
        r0 = !r1;
      }
      return r0;
    }, env);
  }

  // F36558
  function make36558(env) {
    return H.capture(function fn36558(arg1) {
      const value = env[11];
      const value2 = value(arg1);
      return !value2;
    }, env);
  }

  // F36559
  function make36559(env) {
    return H.capture(function fn36559(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[0];
      const value2 = Reflect.apply(get_startsWith, arg1, [value]);
      return !value2;
    }, env);
  }

  return make1497(void 0);
};
