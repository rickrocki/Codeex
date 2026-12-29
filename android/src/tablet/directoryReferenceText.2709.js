// Metro 2709 · directoryReferenceText
module.exports = function(H) {
  // F2710
  function make2710(env) {
    return H.capture(function module2709(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_directoryReferenceText = make18002(scope);
      scope[4] = fn_directoryReferenceText;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appendDirectoryReferences = make18003(scope);
      exports.directoryComposerKey = make18000(scope);
      exports.directoryReferenceText = fn_directoryReferenceText;
      exports.registerDirectoryComposer = make18001(scope);
      exports.sortedDirectoryEntries = make18004(void 0);
      exports.subscribeDirectoryComposers = make17999(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      const global_Set = H.globalValue("Set");
      const value4 = Reflect.construct(global_Set, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F17999 · subscribeDirectoryComposers
  function make17999(env) {
    return H.capture(function subscribeDirectoryComposers(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[3];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28565(scope);
    }, env);
  }

  // F18000 · directoryComposerKey
  function make18000(env) {
    return H.capture(function directoryComposerKey(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[2];
      r2 = r3.get;
      r1 = arg1;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = "";
      }
      return r1;
    }, env);
  }

  // F18001 · registerDirectoryComposer
  function make18001(env) {
    return H.capture(function registerDirectoryComposer(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r5 = arg1;
              r0[0] = r5;
              r4 = arg2;
              r0[1] = r4;
              r3 = r1[2];
              r2 = r3.set;
              r2 = Reflect.apply(r2, r3, [r5, r4]);
              r1 = r1[3];
              r3 = r1;
              r2 = H.begin(r3);
              r1 = void 0;
            case 47:
              handler = -1;
              r4 = r3;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r1) { block = 74; continue; }
              handler = 67;
              r4 = Reflect.apply(r4, r1, []);
              block = 47; continue;
            case 67:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 74:
              handler = -1;
              r0 = make28566(r0);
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

  // F18002 · directoryReferenceText
  function make18002(env) {
    return H.capture(function directoryReferenceText(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r10 = env;
              r8 = void 0;
              r9 = void 0;
              r0 = globalThis;
              r0 = H.globalValue("Set");
              r1 = void 0;
              r17 = r1;
              r0 = Reflect.construct(r0, []);
              r7 = H.isObject(r0) ? r0 : r1;
              r3 = [];
              r6 = arg1;
              r1 = H.begin(r6);
              r5 = false;
              r4 = "directory";
              r2 = "file";
              r0 = "folder";
            case 56:
              handler = -1;
              r11 = r6;
              step = H.next(r1); if (step) { r13 = step.value; } else { r1 = r13 = void 0; };
              r11 = r1;
              if (r11 === r8) { block = 208; continue; }
              handler = 201;
              r12 = r10[0];
              r11 = r10[1];
              r11 = r11[0];
              r11 = Reflect.apply(r12, r8, [r11]);
              r12 = r11.formatFileMention;
              r11 = {path: null, kind: null};
              r14 = r13.path;
              r11.path = r14;
              r14 = r13.kind;
              r13 = r2;
              if (!(r14 === r0)) { block = 126; continue; }
              r13 = r4;
            case 126:
              handler = 201;
              r11.kind = r13;
              r11 = Reflect.apply(r12, r8, [r11, r5]);
              r9 = r11;
              if (r11) { block = 152; continue; }
              handler = -1;
              r11 = r1;
              H.close(r11, false);
              r11 = null;
              return r11;
            case 152:
              handler = 201;
              r12 = r7.has;
              r11 = r9;
              r11 = Reflect.apply(r12, r7, [r11]);
              if (r11) { block = 196; continue; }
              r11 = r7.add;
              r12 = r9;
              r11 = Reflect.apply(r11, r7, [r12]);
              r11 = r3.push;
              r11 = Reflect.apply(r11, r3, [r12]);
              block = 56; continue;
            case 196:
              handler = 201;
              block = 56; continue;
            case 201:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 208:
              handler = -1;
              r1 = r3.length;
              r0 = null;
              if (!r1) { block = 232; continue; }
              r2 = r3.join;
              r1 = "\n";
              r0 = Reflect.apply(r2, r3, [r1]);
            case 232:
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

  // F18003 · appendDirectoryReferences
  function make18003(env) {
    return H.capture(function appendDirectoryReferences(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r6 = arg1;
      r1 = env;
      r2 = r1[4];
      r0 = void 0;
      r1 = arg2;
      r5 = Reflect.apply(r2, r0, [r1]);
      if (!(r5)) {
        return r6;
      }
      r4 = "";
      r3 = r4;
      if (r6) {
        r2 = new RegExp("\\s$", "");
        r1 = r2.test;
        r1 = Reflect.apply(r1, r2, [r6]);
        r3 = r4;
        if (!(r1)) {
          r3 = "\n";
        }
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r7 = "\n";
      r11 = r4;
      r10 = r6;
      r9 = r3;
      r8 = r5;
      r1 = Reflect.apply(r2, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F18004 · sortedDirectoryEntries
  function make18004(env) {
    return H.capture(function sortedDirectoryEntries(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const value = [];
      H.append(value, arg1, 0);
      const get_sort = value.sort;
      const value2 = make28567(scope);
      return Reflect.apply(get_sort, value, [value2]);
    }, env);
  }

  // F28565
  function make28565(env) {
    return H.capture(function fn28565() {
      const get_p = env.p;
      const value = get_p[3];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28566
  function make28566(env) {
    return H.capture(function fn28566() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = env.p;
              r3 = r0[2];
              r4 = r3.get;
              r2 = r1[0];
              r4 = Reflect.apply(r4, r3, [r2]);
              r1 = r1[1];
              if (!(r4 === r1)) { block = 83; continue; }
              r1 = r3.delete;
              r1 = Reflect.apply(r1, r3, [r2]);
              r0 = r0[3];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 54:
              handler = -1;
              r3 = r1;
              step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
              r4 = r2;
              if (r4 === r0) { block = 81; continue; }
              handler = 74;
              r3 = Reflect.apply(r3, r0, []);
              block = 54; continue;
            case 74:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 81:
              handler = -1;
              return r0;
            case 83:
              handler = -1;
              r0 = void 0;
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

  // F28567
  function make28567(env) {
    return H.capture(function fn28567(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = arg2;
            r6 = r3.kind;
            r4 = r5.kind;
            if (!(r6 === r4)) { block = 93; continue; }
            r4 = env;
            r6 = r4[0];
            r4 = "modified";
            if (!(r6 === r4)) { block = 68; continue; }
            r6 = r5.modified;
            r2 = null;
            if (!(r6 == r2)) { block = 49; continue; }
            r6 = 0;
          case 49:
            r4 = r3.modified;
            if (!(r4 == r2)) { block = 61; continue; }
            r4 = 0;
          case 61:
            r4 = r6 - r4;
            if (r4) { block = 91; continue; }
          case 68:
            r7 = r3.name;
            r6 = r7.localeCompare;
            r5 = r5.name;
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
          case 91:
            return r4;
          case 93:
            r4 = r3.kind;
            r0 = 1;
            r3 = "folder";
            if (!(r4 === r3)) { block = 117; continue; }
            r0 = -1;
          case 117:
            return r0;
        }
      }
    }, env);
  }

  return make2710(void 0);
};
