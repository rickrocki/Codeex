// Metro 2133 · registerDeviceTools
module.exports = function(H) {
  // F2134
  function make2134(env) {
    return H.capture(function module2133(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make14998(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerDeviceTools = make14999(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {running: "localAgentChat.task.state.running", done: "localAgentChat.task.state.done", failed: "localAgentChat.task.state.failed", timeout: "localAgentChat.task.state.timeout", stopped: "localAgentChat.task.state.stopped", offline: "localAgentChat.task.state.offline"};
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F14998 · result
  function make14998(env) {
    return H.capture(function result(arg1, arg2, arg3) {
      const value = {toolCallId: "", ok: null, summary: null};
      value.ok = arg1;
      value.summary = arg2;
      H.spread(value, arg3);
      return value;
    }, env);
  }

  // F14999 · registerDeviceTools
  function make14999(env) {
    return H.capture(function registerDeviceTools() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = env;
      r9 = arguments[0];
      r0 = void 0;
      if (!(!(r9 === r0))) {
        r2 = r4[0];
        r1 = r4[1];
        r1 = r1[3];
        r1 = Reflect.apply(r2, r0, [r1]);
        r9 = r1.sourceLocalAgentText;
      }
      r2 = r4[0];
      r1 = r4[1];
      r3 = r1[4];
      r3 = Reflect.apply(r2, r0, [r3]);
      r5 = r3.registerTool;
      r6 = H.scope(env);
      r6[0] = r9;
      r3 = {name: "list_devices", description: null, parameters: null, execute: null};
      r7 = "localAgentChat.tool.listDevices.desc";
      r7 = Reflect.apply(r9, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, additionalProperties: false};
      r8 = {};
      r7.properties = r8;
      r3.parameters = r7;
      r6 = H.scope(r6);
      r6[0] = r0;
      r4 = r4[2];
      r8 = r4.default;
      r7 = make33277(r6);
      r7 = Reflect.apply(r8, r0, [r7]);
      r6[0] = r7;
      r6 = make33278(r6);
      r3.execute = r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r1[4];
      r3 = Reflect.apply(r2, r0, [r3]);
      r5 = r3.registerTool;
      r6 = H.scope(env);
      r6[0] = r9;
      r3 = {name: "dispatch_task", description: null, async: true, parameters: null, execute: null};
      r7 = "localAgentChat.tool.dispatchTask.desc";
      r7 = Reflect.apply(r9, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, required: null, additionalProperties: false};
      r8 = {deviceId: null, task: null, workspaceId: null};
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.deviceId";
      r11 = Reflect.apply(r9, r0, [r11]);
      r10.description = r11;
      r8.deviceId = r10;
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.task";
      r11 = Reflect.apply(r9, r0, [r11]);
      r10.description = r11;
      r8.task = r10;
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.workspaceId";
      r11 = Reflect.apply(r9, r0, [r11]);
      r10.description = r11;
      r8.workspaceId = r10;
      r7.properties = r8;
      r8 = ["deviceId", "task"];
      r7.required = r8;
      r3.parameters = r7;
      r6 = H.scope(r6);
      r6[0] = r0;
      r8 = r4.default;
      r7 = make33279(r6);
      r7 = Reflect.apply(r8, r0, [r7]);
      r6[0] = r7;
      r6 = make33280(r6);
      r3.execute = r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r1[4];
      r3 = Reflect.apply(r2, r0, [r3]);
      r5 = r3.registerTool;
      r6 = H.scope(env);
      r6[0] = r9;
      r3 = {name: "task_status", description: null, parameters: null, execute: null};
      r7 = "localAgentChat.tool.taskStatus.desc";
      r7 = Reflect.apply(r9, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, required: null, additionalProperties: false};
      r10 = {taskId: null};
      r11 = {type: "string", description: null};
      r8 = "localAgentChat.tool.param.taskId";
      r12 = Reflect.apply(r9, r0, [r8]);
      r11.description = r12;
      r10.taskId = r11;
      r7.properties = r10;
      r10 = ["taskId"];
      r7.required = r10;
      r3.parameters = r7;
      r6 = make25624(r6);
      r3.execute = r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r3 = r1[4];
      r3 = Reflect.apply(r2, r0, [r3]);
      r5 = r3.registerTool;
      r6 = H.scope(env);
      r6[0] = r9;
      r3 = {name: "task_result", description: null, parameters: null, execute: null};
      r7 = "localAgentChat.tool.taskResult.desc";
      r7 = Reflect.apply(r9, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, required: null, additionalProperties: false};
      r10 = {taskId: null};
      r11 = {type: "string", description: null};
      r12 = Reflect.apply(r9, r0, [r8]);
      r11.description = r12;
      r10.taskId = r11;
      r7.properties = r10;
      r10 = ["taskId"];
      r7.required = r10;
      r3.parameters = r7;
      r6 = make25625(r6);
      r3.execute = r6;
      r3 = Reflect.apply(r5, r0, [r3]);
      r1 = r1[4];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.registerTool;
      r3 = H.scope(env);
      r3[0] = r9;
      r1 = {name: "task_stop", description: null, parameters: null, execute: null};
      r5 = "localAgentChat.tool.taskStop.desc";
      r5 = Reflect.apply(r9, r0, [r5]);
      r1.description = r5;
      r5 = {type: "object", properties: null, required: null, additionalProperties: false};
      r6 = {taskId: null};
      r7 = {type: "string", description: null};
      r8 = Reflect.apply(r9, r0, [r8]);
      r7.description = r8;
      r6.taskId = r7;
      r5.properties = r6;
      r6 = ["taskId"];
      r5.required = r6;
      r1.parameters = r5;
      r3 = H.scope(r3);
      r3[0] = r0;
      r5 = r4.default;
      r4 = make33281(r3);
      r4 = Reflect.apply(r5, r0, [r4]);
      r3[0] = r4;
      r3 = make33282(r3);
      r1.execute = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F25624 · execute
  function make25624(env) {
    return H.capture(function execute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r1 = arg1;
      r3 = env.p;
      r4 = r3[0];
      r2 = r3[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.createDeviceBridge;
      r5 = Reflect.apply(r2, r0, []);
      r4 = r1.taskId;
      r2 = "";
      r6 = r2;
      if (!(!(typeof r4 === "string"))) {
        r6 = r1.taskId;
      }
      r4 = env;
      r1 = r5.status;
      r1 = Reflect.apply(r1, r5, [r6]);
      r4 = r4[0];
      r5 = r3[3];
      r3 = r1.state;
      r3 = r5[r3];
      r5 = Reflect.apply(r4, r0, [r3]);
      r3 = r1.errorCode;
      if (r3) {
        r7 = {code: null};
        r3 = r1.errorCode;
        r7.code = r3;
        r3 = "localAgentChat.common.errorNote";
        r2 = Reflect.apply(r4, r0, [r3, r7]);
      }
      r3 = {taskId: null, state: null, errorNote: null};
      r3.taskId = r6;
      r3.state = r5;
      r3.errorNote = r2;
      r2 = "localAgentChat.tool.task.status";
      r3 = Reflect.apply(r4, r0, [r2, r3]);
      r2 = {data: null};
      r2.data = r1;
      r1 = {toolCallId: "", ok: true, summary: null};
      r1.summary = r3;
      r9 = r1;
      r8 = r2;
      r2 = H.spread(r9, r8);
      return r1;
    }, env);
  }

  // F25625 · execute
  function make25625(env) {
    return H.capture(function execute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = arg1;
            r2 = env.p;
            r4 = r2[0];
            r3 = r2[1];
            r3 = r3[2];
            r0 = void 0;
            r3 = Reflect.apply(r4, r0, [r3]);
            r3 = r3.createDeviceBridge;
            r4 = Reflect.apply(r3, r0, []);
            r5 = r1.taskId;
            r3 = "";
            r6 = r3;
            if (!(typeof r5 === "string")) { block = 62; continue; }
            r6 = r1.taskId;
          case 62:
            r1 = r4.status;
            r1 = Reflect.apply(r1, r4, [r6]);
            r5 = r1.state;
            r4 = "done";
            r7 = r6;
            if (!(r5 === r4)) { block = 99; continue; }
            r4 = r1.summary;
            if (r4) { block = 256; continue; }
          case 99:
            r4 = env;
            r5 = r4[0];
            r4 = r2[3];
            r2 = r1.state;
            r2 = r4[r2];
            r6 = Reflect.apply(r5, r0, [r2]);
            r4 = r1.errorCode;
            r2 = r3;
            if (!r4) { block = 162; continue; }
            r8 = {code: null};
            r4 = r1.errorCode;
            r8.code = r4;
            r4 = "localAgentChat.common.errorNote";
            r2 = Reflect.apply(r5, r0, [r4, r8]);
          case 162:
            r8 = r1.state;
            r4 = "running";
            if (!(r8 === r4)) { block = 184; continue; }
            r4 = "localAgentChat.tool.task.waiting";
            r3 = Reflect.apply(r5, r0, [r4]);
          case 184:
            r4 = {taskId: null, state: null, errorNote: null};
            r4.taskId = r7;
            r4.state = r6;
            r4.errorNote = r2;
            r2 = "localAgentChat.tool.task.status";
            r2 = Reflect.apply(r5, r0, [r2, r4]);
            r4 = r2 + r3;
            r3 = {data: null};
            r3.data = r1;
            r2 = {toolCallId: "", ok: true, summary: null};
            r2.summary = r4;
            r10 = r2;
            r9 = r3;
            r3 = H.spread(r10, r9);
            return r2;
          case 256:
            r3 = r1.summary;
            r2 = {data: null};
            r2.data = r1;
            r1 = {toolCallId: "", ok: true, summary: null};
            r1.summary = r3;
            r10 = r1;
            r9 = r2;
            r2 = H.spread(r10, r9);
            return r1;
        }
      }
    }, env);
  }

  // F33277
  function make33277(env) {
    return H.capture(function fn33277() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make37168(scope));
    }, env);
  }

  // F33278 · execute
  function make33278(env) {
    return H.capture(function execute() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F33279
  function make33279(env) {
    return H.capture(function fn33279(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make37169(scope));
    }, env);
  }

  // F33280 · execute
  function make33280(env) {
    return H.capture(function execute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F33281
  function make33281(env) {
    return H.capture(function fn33281(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37170(scope));
    }, env);
  }

  // F33282 · execute
  function make33282(env) {
    return H.capture(function execute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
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

  // F37168 · ?anon_0_
  function make37168(env) {
    return H.capture(function fn37168() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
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
              if (r0 === r4) { block = 588; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 551; continue; }
              handler = 540;
              r2 = r4;
              r1[3] = r4;
              r5 = r1[2];
              r7 = 0;
              if (r7 === r5) { block = 394; continue; }
              r5 = 1;
              if (r3 === r5) { block = 385; continue; }
              if (r3 === r4) { block = 366; continue; }
              r5 = r1[0];
              r5[0] = r0;
              r5 = r5[0];
              r5 = r5.length;
              if (r5 === r7) { block = 289; continue; }
              r5 = r1[0];
              r8 = r1[1];
              r10 = r5[0];
              r9 = r10.map;
              r7 = r5.p;
              r7 = make38499(r7);
              r7 = Reflect.apply(r9, r10, [r7]);
              r5[1] = r7;
              r12 = r5[1];
              r11 = r12.join;
              r7 = r8.p;
              r13 = r7[0];
              r9 = "localAgentChat.common.listSep";
              r10 = void 0;
              r9 = Reflect.apply(r13, r10, [r9]);
              r9 = Reflect.apply(r11, r12, [r9]);
              r5[2] = r9;
              r8 = r8.p.p;
              r9 = r8[4];
              r11 = r7[0];
              r8 = {count: null, list: null};
              r7 = r5[0];
              r7 = r7.length;
              r8.count = r7;
              r7 = r5[2];
              r8.list = r7;
              r7 = "localAgentChat.tool.devices.available";
              r8 = Reflect.apply(r11, r10, [r7, r8]);
              r7 = {data: null, content: null};
              r11 = r5[0];
              r7.data = r11;
              r11 = globalThis;
              r12 = H.globalValue("JSON");
              r11 = r12.stringify;
              r5 = r5[0];
              r5 = Reflect.apply(r11, r12, [r5]);
              r7.content = r5;
              r5 = true;
              r7 = Reflect.apply(r9, r10, [r5, r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 289:
              handler = 540;
              r5 = r1[0];
              r7 = r1[1];
              r8 = r7.p.p;
              r10 = r8[4];
              r7 = r7.p;
              r8 = r7[0];
              r7 = "localAgentChat.tool.devices.none";
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r7]);
              r7 = {data: null};
              r5 = r5[0];
              r7.data = r5;
              r5 = true;
              r7 = Reflect.apply(r10, r9, [r5, r8, r7]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 366:
              handler = 540;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 385:
              handler = 540;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 394:
              handler = 540;
              r5 = 1;
              if (r3 === r5) { block = 531; continue; }
              if (r3 === r4) { block = 512; continue; }
              r7 = env.p;
              r1[1] = r7;
              r8 = r7.p;
              r9 = H.scope(r8);
              r1[0] = r9;
              r8 = void 0;
              r9[0] = r8;
              r9[1] = r8;
              r9[2] = r8;
              r7 = r7.p.p;
              r9 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r9, r8, [r7]);
              r7 = r7.createDeviceBridge;
              r8 = Reflect.apply(r7, r8, []);
              r7 = r8.listDevices;
              r7 = Reflect.apply(r7, r8, []);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 512:
              handler = 540;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 531:
              handler = 540;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 540:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 551:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 586; continue; }
              if (r3 === r4) { block = 574; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 574:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 586:
              handler = -1;
              throw r0;
            case 588:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37169 · ?anon_0_
  function make37169(env) {
    return H.capture(function fn37169(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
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
              if (r0 === r4) { block = 1129; continue; }
              r0 = arg2;
              r3 = arg1;
              r22 = r2;
              r7 = 3;
              r21 = 0;
              r5 = 1;
              r20 = void 0;
              r19 = "";
              r18 = env.p;
              r17 = r18.p.p;
              r16 = "localAgentChat.tool.devices.notFound";
              r15 = false;
              r14 = "localAgentChat.tool.dispatch.offline";
              r13 = "localAgentChat.tool.dispatch.failed";
              r12 = "device-offline";
              r11 = "dispatch-failed";
              r10 = globalThis;
              r9 = "localAgentChat.tool.dispatch.sent";
              r8 = true;
              if (r22 === r7) { block = 1095; continue; }
            case 91:
              handler = 1060;
              r2 = r4;
              r1[7] = r4;
              r22 = r1[6];
              if (r21 === r22) { block = 814; continue; }
              if (r5 === r22) { block = 512; continue; }
              if (r4 === r22) { block = 326; continue; }
              if (r3 === r5) { block = 317; continue; }
              if (r3 === r4) { block = 294; continue; }
              r26 = r1[2];
              r22 = r1[3];
              r26[7] = r0;
              r23 = r22.p.p;
              r24 = r23[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = {deviceId: null, taskId: null};
              r25 = r26[7];
              r25 = r25.deviceId;
              r22.deviceId = r25;
              r25 = r26[7];
              r25 = r25.taskId;
              r22.taskId = r25;
              r23 = Reflect.apply(r23, r20, [r9, r22]);
              r22 = {data: null};
              r25 = {taskId: null, deviceId: null, sessionId: null};
              r27 = r26[7];
              r27 = r27.taskId;
              r25.taskId = r27;
              r27 = r26[7];
              r27 = r27.deviceId;
              r25.deviceId = r27;
              r26 = r26[7];
              r26 = r26.sessionId;
              r25.sessionId = r26;
              r22.data = r25;
              r23 = Reflect.apply(r24, r20, [r8, r23, r22]);
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 294:
              handler = 1060;
              r1[5] = r21;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 317:
              handler = 1060;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 326:
              handler = 1060;
              r22 = r1[2];
              r23 = r1[4];
              r6 = r23;
              r1[5] = r21;
              r22[9] = r23;
              r23 = r22[9];
              r22 = H.globalValue("Error");
              r22 = r23 instanceof r22;
              r23 = r11;
              if (!r22) { block = 397; continue; }
              r22 = r1[2];
              r22 = r22[9];
              r24 = r22.message;
              r22 = r24.startsWith;
              r22 = Reflect.apply(r22, r24, [r12]);
              r23 = r11;
              if (!r22) { block = 397; continue; }
              r23 = r12;
            case 397:
              handler = 1060;
              r26 = r1[2];
              r22 = r1[3];
              r26[8] = r23;
              r23 = r22.p.p;
              r24 = r23[4];
              r23 = r26[8];
              if (r23 === r12) { block = 440; continue; }
              r23 = r22.p;
              r23 = r23[0];
              r23 = Reflect.apply(r23, r20, [r13]);
              block = 468; continue;
            case 440:
              handler = 1060;
              r22 = r22.p;
              r25 = r22[0];
              r22 = {deviceId: null};
              r26 = r26[2];
              r22.deviceId = r26;
              r23 = Reflect.apply(r25, r20, [r14, r22]);
            case 468:
              handler = 1060;
              r25 = r1[2];
              r22 = {errorCode: null};
              r25 = r25[8];
              r22.errorCode = r25;
              r23 = Reflect.apply(r24, r20, [r15, r23, r22]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 512:
              handler = 1060;
              if (r3 === r5) { block = 805; continue; }
              if (r3 === r4) { block = 786; continue; }
              r22 = r1[2];
              r22[5] = r0;
              r25 = r22[5];
              r24 = r25.find;
              r23 = make38500(r22);
              r23 = Reflect.apply(r24, r25, [r23]);
              r22[6] = r23;
              r22 = r22[6];
              if (!r22) { block = 581; continue; }
              r22 = r1[2];
              r22 = r22[6];
              r22 = r22.online;
              if (r22) { block = 661; continue; }
            case 581:
              handler = 1060;
              r25 = r1[2];
              r22 = r1[3];
              r23 = r22.p.p;
              r24 = r23[4];
              r22 = r22.p;
              r23 = r22[0];
              r22 = {deviceId: null};
              r25 = r25[2];
              r22.deviceId = r25;
              r23 = Reflect.apply(r23, r20, [r16, r22]);
              r22 = {errorCode: "device-offline"};
              r23 = Reflect.apply(r24, r20, [r15, r23, r22]);
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r23;
              return r22;
            case 661:
              handler = 1060;
              r22 = r1[2];
              r1[5] = r5;
              r28 = r22[1];
              r27 = r28.dispatch;
              r26 = r22[2];
              r25 = r22[3];
              r22 = r22[4];
              r24 = void 0;
              if (!r22) { block = 717; continue; }
              r23 = r1[2];
              r22 = {workspaceId: null};
              r23 = r23[4];
              r22.workspaceId = r23;
              r24 = r22;
            case 717:
              handler = 1060;
              r22 = r1[2];
              r23 = r1[3];
              r23 = r23.p;
              r30 = r23[0];
              r22 = r22[0];
              r29 = r22.chatId;
              r34 = r28;
              r33 = r26;
              r32 = r25;
              r31 = r24;
              r23 = Reflect.apply(r27, r34, [r33, r32, r31, r30, r29]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 786:
              handler = 1060;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 805:
              handler = 1060;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 814:
              handler = 1060;
              if (r3 === r5) { block = 1051; continue; }
              if (r3 === r4) { block = 1032; continue; }
              r1[3] = r18;
              r24 = H.scope(null);
              r1[2] = r24;
              r25 = r1[0];
              r22 = r1[1];
              r24[0] = r22;
              r24[1] = r20;
              r24[2] = r20;
              r24[3] = r20;
              r24[4] = r20;
              r24[5] = r20;
              r24[6] = r20;
              r24[7] = r20;
              r24[8] = r20;
              r23 = r17[0];
              r22 = r17[1];
              r22 = r22[2];
              r22 = Reflect.apply(r23, r20, [r22]);
              r22 = r22.createDeviceBridge;
              r23 = Reflect.apply(r22, r20, []);
              r24[1] = r23;
              r26 = r25.deviceId;
              r22 = r19;
              if (!(typeof r26 === "string")) { block = 938; continue; }
              r22 = r25.deviceId;
            case 938:
              handler = 1060;
              r24[2] = r22;
              r26 = r25.task;
              r22 = r19;
              if (!(typeof r26 === "string")) { block = 965; continue; }
              r22 = r25.task;
            case 965:
              handler = 1060;
              r24[3] = r22;
              r26 = r25.workspaceId;
              r22 = void 0;
              if (!(typeof r26 === "string")) { block = 991; continue; }
              r22 = r25.workspaceId;
            case 991:
              handler = 1060;
              r24[4] = r22;
              r22 = r23.listDevices;
              r23 = Reflect.apply(r22, r23, []);
              r1[6] = r5;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r22 = {value: null, done: false};
              r22.value = r23;
              return r22;
            case 1032:
              handler = 1060;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r22 = {value: null, done: true};
              r22.value = r0;
              return r22;
            case 1051:
              handler = 1060;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 1060:
              handler = -1;
              r22 = caught;
              r6 = r22;
              r1[4] = r22;
              r22 = r1[5];
              if (r21 === r22) { block = 1086; continue; }
              r1[6] = r4;
              block = 91; continue;
            case 1086:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 1095:
              handler = -1;
              if (r3 === r5) { block = 1127; continue; }
              if (r3 === r4) { block = 1115; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1115:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1127:
              handler = -1;
              throw r0;
            case 1129:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r33 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r33);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37170 · ?anon_0_
  function make37170(env) {
    return H.capture(function fn37170(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 389; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 352; continue; }
              handler = 341;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 172; continue; }
              r5 = 1;
              if (r3 === r5) { block = 163; continue; }
              if (r3 === r4) { block = 144; continue; }
              r5 = r1[1];
              r7 = r1[2];
              r8 = r7.p.p;
              r9 = r8[4];
              r7 = r7.p;
              r10 = r7[0];
              r7 = {taskId: null};
              r5 = r5[0];
              r7.taskId = r5;
              r5 = "localAgentChat.tool.task.stopRequested";
              r8 = void 0;
              r7 = Reflect.apply(r10, r8, [r5, r7]);
              r5 = true;
              r7 = Reflect.apply(r9, r8, [r5, r7]);
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 144:
              handler = 341;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 163:
              handler = 341;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 172:
              handler = 341;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 313; continue; }
              r8 = env.p;
              r1[2] = r8;
              r7 = H.scope(null);
              r1[1] = r7;
              r10 = r1[0];
              r9 = void 0;
              r7[0] = r9;
              r8 = r8.p.p;
              r11 = r8[0];
              r8 = r8[1];
              r8 = r8[2];
              r8 = Reflect.apply(r11, r9, [r8]);
              r8 = r8.createDeviceBridge;
              r9 = Reflect.apply(r8, r9, []);
              r11 = r10.taskId;
              r8 = "";
              if (!(typeof r11 === "string")) { block = 271; continue; }
              r8 = r10.taskId;
            case 271:
              handler = 341;
              r7[0] = r8;
              r7 = r9.stop;
              r7 = Reflect.apply(r7, r9, [r8]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 313:
              handler = 341;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 332:
              handler = 341;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 341:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 352:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 387; continue; }
              if (r3 === r4) { block = 375; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 375:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 387:
              handler = -1;
              throw r0;
            case 389:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38499
  function make38499(env) {
    return H.capture(function fn38499(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r6 = r1.name;
      r1 = r1.online;
      r2 = env;
      r2 = r2[0];
      r0 = void 0;
      if (!(r1)) {
        r1 = "localAgentChat.tool.devices.offline";
        r5 = Reflect.apply(r2, r0, [r1]);
      } else {
        r1 = "localAgentChat.tool.devices.online";
        r5 = Reflect.apply(r2, r0, [r1]);
      }
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r7 = "）";
      r9 = "（";
      r11 = "";
      r10 = r6;
      r8 = r5;
      r1 = Reflect.apply(r4, r11, [r10, r9, r8, r7]);
      return r1;
    }, env);
  }

  // F38500
  function make38500(env) {
    return H.capture(function fn38500(arg1) {
      const get_deviceId = arg1.deviceId;
      const value = env[2];
      return get_deviceId === value;
    }, env);
  }

  return make2134(void 0);
};
