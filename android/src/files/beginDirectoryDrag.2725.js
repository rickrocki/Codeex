// Metro 2725 · beginDirectoryDrag
module.exports = function(H) {
  // F2726
  function make2726(env) {
    return H.capture(function module2725(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[7] = make18117(scope);
      scope[8] = make18119(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginDirectoryDrag = make18123(scope);
      exports.cancelDirectoryDrag = make18125(scope);
      exports.directoryDropContains = make18122(void 0);
      exports.finishDirectoryDrag = make18126(scope);
      exports.moveDirectoryDrag = make18124(scope);
      exports.registerDirectoryDropTarget = make18120(scope);
      exports.subscribeDirectoryDragOver = make18121(scope);
      exports.subscribeDirectoryDragPreview = make18118(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[0] = value3;
      const global_Map2 = H.globalValue("Map");
      const value4 = Reflect.construct(global_Map2, []);
      const value5 = H.isObject(value4) ? value4 : void 0;
      scope[1] = value5;
      scope[2] = null;
      scope[3] = null;
      scope[4] = false;
      const global_Set = H.globalValue("Set");
      const value6 = Reflect.construct(global_Set, []);
      const value7 = H.isObject(value6) ? value6 : void 0;
      scope[5] = value7;
      scope[6] = null;
      return void 0;
    }, env);
  }

  // F18117 · publishPreview
  function make18117(env) {
    return H.capture(function publishPreview(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r0[6] = r3;
              r0 = r0[5];
              r1 = r0;
              r2 = H.begin(r1);
              r0 = void 0;
            case 22:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 50; continue; }
              handler = 43;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 22; continue;
            case 43:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 50:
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

  // F18118 · subscribeDirectoryDragPreview
  function make18118(env) {
    return H.capture(function subscribeDirectoryDragPreview(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[5];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28682(scope);
    }, env);
  }

  // F18119 · setOver
  function make18119(env) {
    return H.capture(function setOver(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r3 = arg1;
              r1 = r0[4];
              if (r1 === r3) { block = 103; continue; }
              r0[4] = r3;
              r1 = r0[2];
              if (!r1) { block = 99; continue; }
              r2 = r0[1];
              r1 = r2.get;
              r0 = r0[2];
              r0 = r0.target;
              r0 = r0.key;
              r0 = Reflect.apply(r1, r2, [r0]);
              r1 = null;
              if (!(r0 == r1)) { block = 63; continue; }
              r0 = [];
            case 63:
              handler = -1;
              r2 = r0;
              r1 = H.begin(r2);
              r0 = void 0;
            case 71:
              handler = -1;
              r4 = r2;
              step = H.next(r1); if (step) { r4 = step.value; } else { r1 = r4 = void 0; };
              r5 = r1;
              if (r5 === r0) { block = 99; continue; }
              handler = 92;
              r4 = Reflect.apply(r4, r0, [r3]);
              block = 71; continue;
            case 92:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 99:
              handler = -1;
              r0 = void 0;
              return r0;
            case 103:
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

  // F18120 · registerDirectoryDropTarget
  function make18120(env) {
    return H.capture(function registerDirectoryDropTarget(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const get_set = value.set;
      const get_key = arg1.key;
      Reflect.apply(get_set, value, [get_key, arg1]);
      return make28683(scope);
    }, env);
  }

  // F18121 · subscribeDirectoryDragOver
  function make18121(env) {
    return H.capture(function subscribeDirectoryDragOver(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r0 = H.scope(env);
      r6 = arg1;
      r0[0] = r6;
      r3 = arg2;
      r0[1] = r3;
      r1 = env;
      r5 = r1[1];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      r0[2] = r1;
      r2 = r1;
      if (!(r2)) {
        r1 = globalThis;
        r1 = H.globalValue("Set");
        r4 = void 0;
        r9 = r4;
        r1 = Reflect.construct(r1, []);
        r1 = H.isObject(r1) ? r1 : r4;
        r0[2] = r1;
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r1]);
        r2 = r1;
      }
      r1 = r2.add;
      r1 = Reflect.apply(r1, r2, [r3]);
      r0 = make28684(r0);
      return r0;
    }, env);
  }

  // F18122 · directoryDropContains
  function make18122(env) {
    return H.capture(function directoryDropContains(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = arg1;
      r1 = !r3;
      r1 = !r1;
      if (r1) {
        r4 = r3.width;
        r0 = 0;
        r1 = r4 > r0;
      }
      if (r1) {
        r4 = r3.height;
        r0 = 0;
        r1 = r4 > r0;
      }
      r5 = arg2;
      if (r1) {
        r4 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r4 = r3.x;
        r0 = 0;
        r4 = Reflect.apply(r6, r7, [r0, r4]);
        r1 = r5 >= r4;
      }
      if (r1) {
        r6 = r3.x;
        r4 = r3.width;
        r4 = r6 + r4;
        r1 = r5 <= r4;
      }
      r4 = arg3;
      if (r1) {
        r5 = globalThis;
        r7 = H.globalValue("Math");
        r6 = r7.max;
        r5 = r3.y;
        r0 = 0;
        r5 = Reflect.apply(r6, r7, [r0, r5]);
        r1 = r4 >= r5;
      }
      if (r1) {
        r5 = r3.y;
        r3 = r3.height;
        r3 = r5 + r3;
        r1 = r4 <= r3;
      }
      return r1;
    }, env);
  }

  // F18123 · beginDirectoryDrag
  function make18123(env) {
    return H.capture(function beginDirectoryDrag(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r2 = r3[8];
      r0 = false;
      r1 = void 0;
      r0 = Reflect.apply(r2, r1, [r0]);
      r0 = null;
      r3[2] = r0;
      r3[3] = r0;
      r2 = r3[6];
      if (r2) {
        r2 = r3[7];
        r0 = Reflect.apply(r2, r1, [r0]);
      }
      r5 = arg1;
      r4 = r3[0];
      r2 = r4.get;
      r4 = Reflect.apply(r2, r4, [r5]);
      if (!(r4)) {
        return r1;
      }
      r2 = H.scope(env);
      r7 = arg2;
      r5 = arg3;
      r6 = {target: null, commit: null};
      r6.target = r4;
      r6.commit = r7;
      r2[0] = r6;
      r3[2] = r6;
      if (r5) {
        r3 = r3[7];
        r0 = Reflect.apply(r3, r1, [r5]);
      }
      r3 = r4.measure;
      r2 = make28685(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F18124 · moveDirectoryDrag
  function make18124(env) {
    return H.capture(function moveDirectoryDrag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = env;
      r3 = r4[2];
      if (!(r3)) {
        r2 = void 0;
        return r2;
      }
      r7 = arg1;
      r5 = arg2;
      r8 = r4[6];
      if (r8) {
        r6 = r4[7];
        r3 = {};
        r11 = r3;
        r10 = r8;
        r8 = H.spread(r11, r10);
        H.own(r3, "x", r7);
        H.own(r3, "y", r5);
        r2 = void 0;
        r2 = Reflect.apply(r6, r2, [r3]);
      }
      r3 = r4[8];
      r4 = r4[3];
      r2 = !r4;
      r1 = !r2;
      if (r1) {
        r6 = r4.width;
        r0 = 0;
        r1 = r6 > r0;
      }
      if (r1) {
        r6 = r4.height;
        r0 = 0;
        r1 = r6 > r0;
      }
      if (r1) {
        r6 = globalThis;
        r9 = H.globalValue("Math");
        r8 = r9.max;
        r6 = r4.x;
        r0 = 0;
        r6 = Reflect.apply(r8, r9, [r0, r6]);
        r1 = r7 >= r6;
      }
      if (r1) {
        r8 = r4.x;
        r6 = r4.width;
        r6 = r8 + r6;
        r1 = r7 <= r6;
      }
      if (r1) {
        r6 = globalThis;
        r8 = H.globalValue("Math");
        r7 = r8.max;
        r6 = r4.y;
        r0 = 0;
        r6 = Reflect.apply(r7, r8, [r0, r6]);
        r1 = r5 >= r6;
      }
      if (r1) {
        r6 = r4.y;
        r4 = r4.height;
        r4 = r6 + r4;
        r1 = r5 <= r4;
      }
      r2 = void 0;
      r1 = Reflect.apply(r3, r2, [r1]);
      return r2;
    }, env);
  }

  // F18125 · cancelDirectoryDrag
  function make18125(env) {
    return H.capture(function cancelDirectoryDrag() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[8];
      r0 = false;
      r1 = void 0;
      r0 = Reflect.apply(r3, r1, [r0]);
      r0 = null;
      r2[2] = r0;
      r2[3] = r0;
      r3 = r2[6];
      if (r3) {
        r2 = r2[7];
        r0 = Reflect.apply(r2, r1, [r0]);
      }
      return r1;
    }, env);
  }

  // F18126 · finishDirectoryDrag
  function make18126(env) {
    return H.capture(function finishDirectoryDrag(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = env;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = arg2;
      r2[1] = r3;
      r3 = r4[2];
      r2[2] = r3;
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r5 = r4[8];
      r0 = false;
      r0 = Reflect.apply(r5, r1, [r0]);
      r0 = null;
      r4[2] = r0;
      r4[3] = r0;
      r5 = r4[6];
      if (r5) {
        r4 = r4[7];
        r0 = Reflect.apply(r4, r1, [r0]);
      }
      r4 = r3.target;
      r3 = r4.measure;
      r2 = make28686(r2);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F28682
  function make28682(env) {
    return H.capture(function fn28682() {
      const get_p = env.p;
      const value = get_p[5];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F28683
  function make28683(env) {
    return H.capture(function fn28683() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = env.p;
      r5 = r4[0];
      r7 = r5.get;
      r3 = env;
      r3 = r3[0];
      r6 = r3.key;
      r6 = Reflect.apply(r7, r5, [r6]);
      if (!(!(r6 === r3))) {
        r7 = r4[2];
        r2 = null;
        r1 = r7 == r2;
        r0 = void 0;
        r6 = void 0;
        if (!(r1)) {
          r6 = r7.target;
        }
        if (!(!(r6 === r3))) {
          r6 = r4[8];
          r1 = false;
          r1 = Reflect.apply(r6, r0, [r1]);
          r4[2] = r2;
          r4[3] = r2;
          r6 = r4[6];
          if (r6) {
            r4 = r4[7];
            r2 = Reflect.apply(r4, r0, [r2]);
          }
        }
        r4 = r5.delete;
        r3 = r3.key;
        r3 = Reflect.apply(r4, r5, [r3]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28684
  function make28684(env) {
    return H.capture(function fn28684() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[2];
      r4 = r2.delete;
      r3 = r1[1];
      r3 = Reflect.apply(r4, r2, [r3]);
      r2 = r2.size;
      if (!(r2)) {
        r2 = env.p;
        r3 = r2[1];
        r2 = r3.delete;
        r1 = r1[0];
        r1 = Reflect.apply(r2, r3, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28685
  function make28685(env) {
    return H.capture(function fn28685(arg1) {
      var r0, r1, r2, r3;
      r2 = env.p;
      r3 = r2[2];
      r1 = env;
      r1 = r1[0];
      if (!(!(r3 === r1))) {
        r1 = arg1;
        r2[3] = r1;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F28686
  function make28686(env) {
    return H.capture(function fn28686(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r5 = env;
      r3 = env.p;
      r7 = r3[0];
      r6 = r7.get;
      r4 = r5[2];
      r3 = r4.target;
      r3 = r3.key;
      r6 = Reflect.apply(r6, r7, [r3]);
      r3 = r4.target;
      if (!(!(r6 === r3))) {
        r3 = arg1;
        r7 = r5[0];
        r5 = r5[1];
        r1 = !r3;
        r1 = !r1;
        if (r1) {
          r6 = r3.width;
          r0 = 0;
          r1 = r6 > r0;
        }
        if (r1) {
          r6 = r3.height;
          r0 = 0;
          r1 = r6 > r0;
        }
        if (r1) {
          r6 = globalThis;
          r9 = H.globalValue("Math");
          r8 = r9.max;
          r6 = r3.x;
          r0 = 0;
          r6 = Reflect.apply(r8, r9, [r0, r6]);
          r1 = r7 >= r6;
        }
        if (r1) {
          r8 = r3.x;
          r6 = r3.width;
          r6 = r8 + r6;
          r1 = r7 <= r6;
        }
        if (r1) {
          r6 = globalThis;
          r8 = H.globalValue("Math");
          r7 = r8.max;
          r6 = r3.y;
          r0 = 0;
          r6 = Reflect.apply(r7, r8, [r0, r6]);
          r1 = r5 >= r6;
        }
        if (r1) {
          r6 = r3.y;
          r3 = r3.height;
          r3 = r6 + r3;
          r1 = r5 <= r3;
        }
        if (r1) {
          r3 = r4.commit;
          r3 = Reflect.apply(r3, r4, []);
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  return make2726(void 0);
};
