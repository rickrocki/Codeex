// Metro 2650 · beginDeliverableAction
module.exports = function(H) {
  // F2651
  function make2651(env) {
    return H.capture(function module2650(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17786(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.beginDeliverableAction = make17788(scope);
      exports.clearDeliverableNote = make17792(scope);
      exports.clearDeliverableNoteIf = make17793(scope);
      exports.clearDeliverableProgress = make17790(scope);
      exports.deliverableActionOf = make17787(scope);
      exports.deliverableActionsRevision = make17796(scope);
      exports.endDeliverableAction = make17794(scope);
      exports.setDeliverableNote = make17791(scope);
      exports.setDeliverableProgress = make17789(scope);
      exports.subscribeDeliverableActions = make17795(scope);
      const value2 = {};
      scope[0] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[1] = value4;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[2] = value6;
      scope[3] = 0;
      return void 0;
    }, env);
  }

  // F17786 · emit
  function make17786(env) {
    return H.capture(function emit() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r3 = void 0;
              r4 = r1[3];
              r2 = 1;
              r2 = r4 + r2;
              r1[3] = r2;
              r7 = r1[2];
              r4 = [];
              r6 = 0;
              r8 = r4;
              r1 = H.append(r8, r7, r6);
              r1 = r4;
              r2 = H.begin(r1);
            case 45:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r0) { block = 82; continue; }
              handler = 75;
              r3 = r4;
              handler = 71;
              r4 = r3;
              r4 = Reflect.apply(r4, r0, []);
              block = 73; continue;
            case 71:
              handler = 75;
              r4 = caught;
            case 73:
              handler = 75;
              block = 45; continue;
            case 75:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 82:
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

  // F17787 · deliverableActionOf
  function make17787(env) {
    return H.capture(function deliverableActionOf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r4 = r2[1];
      r3 = r4.get;
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r8 = r1.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r1 = arg1;
      r1 = Reflect.apply(r8, r6, [r1, r7, r5]);
      r1 = Reflect.apply(r3, r4, [r1]);
      r0 = null;
      if (!(!(r1 == r0))) {
        r1 = r2[0];
      }
      return r1;
    }, env);
  }

  // F17788 · beginDeliverableAction
  function make17788(env) {
    return H.capture(function beginDeliverableAction(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r4 = arg1;
      r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
      r4 = r2[1];
      r6 = r4.get;
      r7 = Reflect.apply(r6, r4, [r5]);
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r2[0];
      }
      r8 = arg3;
      r6 = {busy: null};
      r6.busy = r8;
      if (!(r6 === r7)) {
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r6]);
        } else {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[4];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17789 · setDeliverableProgress
  function make17789(env) {
    return H.capture(function setDeliverableProgress(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r4 = arg1;
      r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
      r4 = r2[1];
      r6 = r4.get;
      r7 = Reflect.apply(r6, r4, [r5]);
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r2[0];
      }
      r8 = arg3;
      r6 = {};
      r12 = r6;
      r11 = r7;
      r9 = H.spread(r12, r11);
      H.own(r6, "progress", r8);
      if (!(r6 === r7)) {
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r6]);
        } else {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[4];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17790 · clearDeliverableProgress
  function make17790(env) {
    return H.capture(function clearDeliverableProgress(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r4 = arg1;
      r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
      r4 = r2[1];
      r6 = r4.get;
      r7 = Reflect.apply(r6, r4, [r5]);
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r2[0];
      }
      r9 = "progress";
      r1 = r9 in r7;
      r6 = r7;
      if (r1) {
        r8 = {};
        r13 = r8;
        r12 = r7;
        r10 = H.spread(r13, r12);
        r1 = delete r8[r9];
        r6 = r8;
      }
      if (!(r6 === r7)) {
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r6]);
        } else {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[4];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17791 · setDeliverableNote
  function make17791(env) {
    return H.capture(function setDeliverableNote(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r4 = arg1;
      r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
      r4 = r2[1];
      r6 = r4.get;
      r7 = Reflect.apply(r6, r4, [r5]);
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r2[0];
      }
      r8 = arg3;
      r6 = {};
      r12 = r6;
      r11 = r7;
      r9 = H.spread(r12, r11);
      H.own(r6, "note", r8);
      if (!(r6 === r7)) {
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r6]);
        } else {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[4];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17792 · clearDeliverableNote
  function make17792(env) {
    return H.capture(function clearDeliverableNote(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r2 = env;
      r3 = globalThis;
      r4 = H.globalValue("HermesInternal");
      r8 = r4.concat;
      r7 = "\u0000";
      r6 = "";
      r5 = arg2;
      r4 = arg1;
      r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
      r4 = r2[1];
      r6 = r4.get;
      r7 = Reflect.apply(r6, r4, [r5]);
      r1 = null;
      if (!(!(r7 == r1))) {
        r7 = r2[0];
      }
      r9 = "note";
      r1 = r9 in r7;
      r6 = r7;
      if (r1) {
        r8 = {};
        r13 = r8;
        r12 = r7;
        r10 = H.spread(r13, r12);
        r1 = delete r8[r9];
        r6 = r8;
      }
      if (!(r6 === r7)) {
        r7 = H.globalValue("Object");
        r3 = r7.keys;
        r3 = Reflect.apply(r3, r7, [r6]);
        r3 = r3.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r3 = r4.set;
          r3 = Reflect.apply(r3, r4, [r5, r6]);
        } else {
          r3 = r4.delete;
          r3 = Reflect.apply(r3, r4, [r5]);
        }
        r2 = r2[4];
        r1 = void 0;
        r1 = Reflect.apply(r2, r1, []);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F17793 · clearDeliverableNoteIf
  function make17793(env) {
    return H.capture(function clearDeliverableNoteIf(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r3 = env;
      r4 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r9 = r5.concat;
      r8 = "\u0000";
      r7 = "";
      r6 = arg2;
      r5 = arg1;
      r6 = Reflect.apply(r9, r7, [r5, r8, r6]);
      r5 = r3[1];
      r7 = r5.get;
      r8 = Reflect.apply(r7, r5, [r6]);
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = r3[0];
      }
      r7 = r8.note;
      r2 = r7 == r1;
      r1 = void 0;
      r10 = void 0;
      if (!(r2)) {
        r10 = r7.tone;
      }
      r9 = arg3;
      r7 = r8;
      if (!(!(r10 === r9))) {
        r9 = {};
        r13 = r9;
        r12 = r8;
        r10 = H.spread(r13, r12);
        r10 = "note";
        r2 = delete r9[r10];
        r7 = r9;
      }
      if (!(r7 === r8)) {
        r8 = H.globalValue("Object");
        r4 = r8.keys;
        r4 = Reflect.apply(r4, r8, [r7]);
        r4 = r4.length;
        r0 = 0;
        if (!(r4 === r0)) {
          r4 = r5.set;
          r4 = Reflect.apply(r4, r5, [r6, r7]);
        } else {
          r4 = r5.delete;
          r4 = Reflect.apply(r4, r5, [r6]);
        }
        r3 = r3[4];
        r2 = Reflect.apply(r3, r1, []);
      }
      return r1;
    }, env);
  }

  // F17794 · endDeliverableAction
  function make17794(env) {
    return H.capture(function endDeliverableAction(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = globalThis;
            r4 = H.globalValue("HermesInternal");
            r8 = r4.concat;
            r7 = "\u0000";
            r6 = "";
            r5 = arg2;
            r4 = arg1;
            r5 = Reflect.apply(r8, r6, [r4, r7, r5]);
            r4 = r2[1];
            r6 = r4.get;
            r7 = Reflect.apply(r6, r4, [r5]);
            r1 = null;
            if (!(r7 == r1)) { block = 63; continue; }
            r7 = r2[0];
          case 63:
            r9 = "busy";
            r1 = r9 in r7;
            if (r1) { block = 88; continue; }
            r6 = "progress";
            r1 = r6 in r7;
            r6 = r7;
            if (!r1) { block = 117; continue; }
          case 88:
            r8 = {};
            r13 = r8;
            r12 = r7;
            r10 = H.spread(r13, r12);
            r1 = delete r8[r9];
            r9 = "progress";
            r1 = delete r8[r9];
            r6 = r8;
          case 117:
            if (r6 === r7) { block = 181; continue; }
            r7 = H.globalValue("Object");
            r3 = r7.keys;
            r3 = Reflect.apply(r3, r7, [r6]);
            r3 = r3.length;
            r0 = 0;
            if (r3 === r0) { block = 161; continue; }
            r3 = r4.set;
            r3 = Reflect.apply(r3, r4, [r5, r6]);
            block = 171; continue;
          case 161:
            r3 = r4.delete;
            r3 = Reflect.apply(r3, r4, [r5]);
          case 171:
            r2 = r2[4];
            r1 = void 0;
            r1 = Reflect.apply(r2, r1, []);
          case 181:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F17795 · subscribeDeliverableActions
  function make17795(env) {
    return H.capture(function subscribeDeliverableActions(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[2];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make28233(scope);
    }, env);
  }

  // F17796 · deliverableActionsRevision
  function make17796(env) {
    return H.capture(function deliverableActionsRevision() {
      return env[3];
    }, env);
  }

  // F28233
  function make28233(env) {
    return H.capture(function fn28233() {
      const get_p = env.p;
      const value = get_p[2];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  return make2651(void 0);
};
