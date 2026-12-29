// Metro 2539 · parseTodoArgs
module.exports = function(H) {
  // F2540
  function make2540(env) {
    return H.capture(function module2539(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[3] = make17332(scope);
      scope[4] = make17333(scope);
      const fn_parseTodoArgs = make17334(scope);
      scope[5] = fn_parseTodoArgs;
      const fn_phaseOfTodos = make17335(scope);
      scope[6] = fn_phaseOfTodos;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.TODO_PHASE_CONTENT_MAX = void 0;
      exports.buildPhaseRows = make17336(scope);
      exports.parseTodoArgs = fn_parseTodoArgs;
      exports.phaseOfTodos = fn_phaseOfTodos;
      exports.TODO_PHASE_CONTENT_MAX = 72;
      scope[0] = 72;
      scope[1] = "in_progress";
      scope[2] = "pending";
      return void 0;
    }, env);
  }

  // F17332 · todoItemOf
  function make17332(env) {
    return H.capture(function todoItemOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arg1;
      if (r5) {
        if (!(!(typeof r5 === "object"))) {
          r3 = globalThis;
          r6 = H.globalValue("Array");
          r4 = r6.isArray;
          r4 = Reflect.apply(r4, r6, [r5]);
          if (!(r4)) {
            r4 = r5.content;
            if (!(typeof r4 === "string")) {
              r4 = r5.c;
              r10 = "";
              if (!(!(typeof r4 === "string"))) {
                r10 = r5.c;
              }
            } else {
              r10 = r5.content;
            }
            r4 = r5.status;
            if (!(typeof r4 === "string")) {
              r6 = r5.s;
              r4 = "";
              if (!(!(typeof r6 === "string"))) {
                r4 = r5.s;
              }
            } else {
              r4 = r5.status;
            }
            r8 = "";
            if (!(r10 === r8)) {
              r5 = env;
              r9 = r10.replace;
              r7 = " ";
              r6 = new RegExp("\\s+", "g");
              r7 = Reflect.apply(r9, r10, [r6, r7]);
              r6 = r7.trim;
              r7 = Reflect.apply(r6, r7, []);
              r6 = r7.length;
              r2 = r5[0];
              r5 = r7;
              if (!(r6 <= r2)) {
                r6 = r7.slice;
                r1 = 0;
                r0 = 1;
                r0 = r2 - r0;
                r7 = Reflect.apply(r6, r7, [r1, r0]);
                r3 = H.globalValue("HermesInternal");
                r6 = r3.concat;
                r3 = "…";
                r5 = Reflect.apply(r6, r8, [r7, r3]);
              }
              r3 = {content: null, status: null};
              r3.content = r5;
              r3.status = r4;
              return r3;
            }
            r2 = null;
            return r2;
          }
        }
      }
      r2 = null;
      return r2;
    }, env);
  }

  // F17333 · todoListOf
  function make17333(env) {
    return H.capture(function todoListOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r0 = arg1;
              r4 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r3 = H.globalValue("Array");
              r2 = r3.isArray;
              r2 = Reflect.apply(r2, r3, [r0]);
              r7 = r0;
              if (r2) { block = 82; continue; }
              r7 = null;
              if (!r0) { block = 82; continue; }
              r7 = null;
              if (!(typeof r0 === "object")) { block = 82; continue; }
              r8 = H.globalValue("Array");
              r3 = r8.isArray;
              r1 = r0.todos;
              r1 = Reflect.apply(r3, r8, [r1]);
              r7 = null;
              if (!r1) { block = 82; continue; }
              r7 = r0.todos;
            case 82:
              handler = -1;
              r0 = null;
              if (r7 === r0) { block = 152; continue; }
              r1 = [];
              r2 = r7;
              r3 = H.begin(r2);
            case 98:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 150; continue; }
              handler = 143;
              r7 = r6[3];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (r7 === r0) { block = 141; continue; }
              r8 = r1.push;
              r7 = r5;
              r7 = Reflect.apply(r8, r1, [r7]);
            case 141:
              handler = 143;
              block = 98; continue;
            case 143:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 150:
              handler = -1;
              return r1;
            case 152:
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

  // F17334 · parseTodoArgs
  function make17334(env) {
    return H.capture(function parseTodoArgs(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r2 = void 0;
              r0 = void 0;
              if (!(typeof r4 === "string")) { block = 70; continue; }
              r1 = r4.trim;
              r3 = Reflect.apply(r1, r4, []);
              r1 = "";
              if (r3 === r1) { block = 70; continue; }
              handler = 64;
              r1 = globalThis;
              r3 = H.globalValue("JSON");
              r1 = r3.parse;
              r0 = Reflect.apply(r1, r3, [r4]);
              handler = -1;
              r1 = env;
              r1 = r1[4];
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 64:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 70:
              handler = -1;
              r0 = null;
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

  // F17335 · phaseOfTodos
  function make17335(env) {
    return H.capture(function phaseOfTodos(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r4 = r2[4];
      r1 = void 0;
      r3 = arg1;
      r4 = Reflect.apply(r4, r1, [r3]);
      r1 = null;
      if (!(r4 === r1)) {
        r3 = r4.length;
        r0 = 0;
        if (!(r3 === r0)) {
          r5 = r4.findIndex;
          r3 = make27782(r2);
          r3 = Reflect.apply(r5, r4, [r3]);
          r0 = -1;
          if (!(!(r3 === r0))) {
            r5 = r4.findIndex;
            r2 = make27783(r2);
            r3 = Reflect.apply(r5, r4, [r2]);
          }
          if (!(r3 === r0)) {
            r2 = {index: null, total: null, label: null};
            r0 = 1;
            r5 = r3 + r0;
            r2.index = r5;
            r5 = r4.length;
            r2.total = r5;
            r3 = r4[r3];
            r3 = r3.content;
            r2.label = r3;
            return r2;
          }
          return r1;
        }
      }
      return r1;
    }, env);
  }

  // F17336 · buildPhaseRows
  function make17336(env) {
    return H.capture(function buildPhaseRows(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = env;
              r2 = arguments[1];
              r15 = void 0;
              if (!(r2 === r15)) { block = 14; continue; }
              r2 = null;
            case 14:
              handler = -1;
              r1 = arg1;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r10 = void 0;
              r0 = [];
              r14 = r2;
              r9 = r1;
              r2 = H.begin(r9);
              r8 = globalThis;
              r7 = "-";
              r6 = "phase-";
              r5 = null;
              r4 = "todo_write";
              r3 = "tool-call";
              r1 = "assistant";
            case 68:
              handler = -1;
              r17 = r9;
              step = H.next(r2); if (step) { r17 = step.value; } else { r2 = r17 = void 0; };
              r18 = r2;
              if (r18 === r15) { block = 397; continue; }
              handler = 390;
              r13 = r17;
              if (!r17) { block = 385; continue; }
              r17 = r13;
              r17 = r17.role;
              if (!(r17 === r1)) { block = 385; continue; }
              r17 = r13;
              r19 = r17.blocks;
              if (!(r19 == r5)) { block = 126; continue; }
              r19 = [];
            case 126:
              handler = 390;
              r17 = r19;
              r18 = H.begin(r17);
            case 132:
              handler = 390;
              r19 = r17;
              step = H.next(r18); if (step) { r19 = step.value; } else { r18 = r19 = void 0; };
              r20 = r18;
              if (r20 === r15) { block = 380; continue; }
              handler = 373;
              r12 = r19;
              r19 = r19.type;
              if (!(r19 === r3)) { block = 368; continue; }
              r19 = r12;
              r19 = r19.name;
              if (!(r19 === r4)) { block = 368; continue; }
              r20 = r16[5];
              r19 = r12;
              r19 = r19.argsRaw;
              r19 = Reflect.apply(r20, r15, [r19]);
              r11 = r19;
              if (r19 === r5) { block = 363; continue; }
              r20 = r16[6];
              r19 = r11;
              r19 = Reflect.apply(r20, r15, [r19]);
              r10 = r19;
              if (r19 === r5) { block = 358; continue; }
              r19 = r10;
              r20 = r19.label;
              r19 = r14;
              if (r20 === r19) { block = 358; continue; }
              r22 = r10;
              r14 = r22.label;
              r21 = r13;
              r23 = r21.id;
              r20 = r22.index;
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r23 = Reflect.apply(r19, r6, [r23, r7, r20]);
              r20 = r0.push;
              r19 = {id: null, messageId: null, index: null, total: null, label: null, time: null};
              r19.id = r23;
              r23 = r21.id;
              r19.messageId = r23;
              r23 = r22.index;
              r19.index = r23;
              r23 = r22.total;
              r19.total = r23;
              r22 = r22.label;
              r19.label = r22;
              r21 = r21.time;
              r19.time = r21;
              r19 = Reflect.apply(r20, r0, [r19]);
              block = 132; continue;
            case 358:
              handler = 373;
              block = 132; continue;
            case 363:
              handler = 373;
              block = 132; continue;
            case 368:
              handler = 373;
              block = 132; continue;
            case 373:
              handler = 390;
              r17 = caught;
              H.close(r18, true);
              throw r17;
            case 380:
              handler = 390;
              block = 68; continue;
            case 385:
              handler = 390;
              block = 68; continue;
            case 390:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 397:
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

  // F27782
  function make27782(env) {
    return H.capture(function fn27782(arg1) {
      const get_status = arg1.status;
      const value = env[1];
      return get_status === value;
    }, env);
  }

  // F27783
  function make27783(env) {
    return H.capture(function fn27783(arg1) {
      const get_status = arg1.status;
      const value = env[2];
      return get_status === value;
    }, env);
  }

  return make2540(void 0);
};
