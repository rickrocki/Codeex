// Metro 2141 · registerBatchTools
module.exports = function(H) {
  // F2142
  function make2142(env) {
    return H.capture(function module2141(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[4] = make15068(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.registerBatchTools = make15069(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {running: "localAgentChat.task.state.running", done: "localAgentChat.task.state.done", failed: "localAgentChat.batch.state.failed", stopped: "localAgentChat.task.state.stopped"};
      scope[3] = value5;
      return void 0;
    }, env);
  }

  // F15068 · result
  function make15068(env) {
    return H.capture(function result(arg1, arg2, arg3) {
      const value = {toolCallId: "", ok: null, summary: null};
      value.ok = arg1;
      value.summary = arg2;
      H.spread(value, arg3);
      return value;
    }, env);
  }

  // F15069 · registerBatchTools
  function make15069(env) {
    return H.capture(function registerBatchTools() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = env;
      r8 = arguments[0];
      r0 = void 0;
      if (!(!(r8 === r0))) {
        r2 = r6[0];
        r1 = r6[1];
        r1 = r1[3];
        r1 = Reflect.apply(r2, r0, [r1]);
        r8 = r1.sourceLocalAgentText;
      }
      r2 = r6[0];
      r1 = r6[1];
      r3 = r1[4];
      r3 = Reflect.apply(r2, r0, [r3]);
      r4 = r3.registerTool;
      r5 = H.scope(env);
      r5[0] = r8;
      r3 = {name: "dispatch_batch", description: null, async: true, parameters: null, execute: null};
      r7 = "localAgentChat.tool.dispatchBatch.desc";
      r7 = Reflect.apply(r8, r0, [r7]);
      r3.description = r7;
      r7 = {type: "object", properties: null, required: null, additionalProperties: false};
      r9 = {deviceIds: null, task: null};
      r10 = {type: "array", items: null, minItems: 1, description: null};
      r11 = {type: "string"};
      r10.items = r11;
      r11 = "localAgentChat.tool.param.deviceIds";
      r11 = Reflect.apply(r8, r0, [r11]);
      r10.description = r11;
      r9.deviceIds = r10;
      r10 = {type: "string", description: null};
      r11 = "localAgentChat.tool.param.batchTask";
      r11 = Reflect.apply(r8, r0, [r11]);
      r10.description = r11;
      r9.task = r10;
      r7.properties = r9;
      r9 = ["deviceIds", "task"];
      r7.required = r9;
      r3.parameters = r7;
      r5 = H.scope(r5);
      r5[0] = r0;
      r6 = r6[2];
      r7 = r6.default;
      r6 = make33299(r5);
      r6 = Reflect.apply(r7, r0, [r6]);
      r5[0] = r6;
      r5 = make33300(r5);
      r3.execute = r5;
      r3 = Reflect.apply(r4, r0, [r3]);
      r1 = r1[4];
      r1 = Reflect.apply(r2, r0, [r1]);
      r2 = r1.registerTool;
      r3 = H.scope(env);
      r3[0] = r8;
      r1 = {name: "batch_status", description: null, parameters: null, execute: null};
      r4 = "localAgentChat.tool.batchStatus.desc";
      r4 = Reflect.apply(r8, r0, [r4]);
      r1.description = r4;
      r4 = {type: "object", properties: null, required: null, additionalProperties: false};
      r5 = {batchId: null};
      r6 = {type: "string", description: null};
      r7 = "localAgentChat.tool.param.batchId";
      r7 = Reflect.apply(r8, r0, [r7]);
      r6.description = r7;
      r5.batchId = r6;
      r4.properties = r5;
      r5 = ["batchId"];
      r4.required = r5;
      r1.parameters = r4;
      r3 = make25667(r3);
      r1.execute = r3;
      r1 = Reflect.apply(r2, r0, [r1]);
      return r0;
    }, env);
  }

  // F25667 · execute
  function make25667(env) {
    return H.capture(function execute(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = arg1;
      r4 = r2.batchId;
      r3 = "";
      if (!(!(typeof r4 === "string"))) {
        r3 = r2.batchId;
      }
      r5 = env;
      r4 = env.p;
      r6 = r4[0];
      r2 = r4[1];
      r2 = r2[2];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r2 = r2.statusBatch;
      r5 = r5[0];
      r2 = Reflect.apply(r2, r0, [r3, r5]);
      r7 = r2.state;
      r6 = "running";
      if (!(r7 === r6)) {
        r6 = r4[3];
        r4 = r2.state;
        r4 = r6[r4];
        r4 = Reflect.apply(r5, r0, [r4]);
        r8 = r2.summary;
        r1 = null;
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r6 = r8.trim;
          r7 = Reflect.apply(r6, r8, []);
        }
        if (!(r7)) {
          r6 = {batchId: null, state: null};
          r6.batchId = r3;
          r6.state = r4;
          r4 = "localAgentChat.tool.batch.status";
          r7 = Reflect.apply(r5, r0, [r4, r6]);
        }
        r6 = {data: null};
        r6.data = r2;
        r4 = {toolCallId: "", ok: true, summary: null};
        r4.summary = r7;
        r10 = r4;
        r9 = r6;
        r6 = H.spread(r10, r9);
        return r4;
      }
      r4 = {batchId: null};
      r4.batchId = r3;
      r3 = "localAgentChat.tool.batch.running";
      r4 = Reflect.apply(r5, r0, [r3, r4]);
      r3 = {data: null};
      r3.data = r2;
      r2 = {toolCallId: "", ok: true, summary: null};
      r2.summary = r4;
      r10 = r2;
      r9 = r3;
      r3 = H.spread(r10, r9);
      return r2;
    }, env);
  }

  // F33299
  function make33299(env) {
    return H.capture(function fn33299(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[4] = 0;
      scope[5] = 0;
      return H.generator(make37188(scope));
    }, env);
  }

  // F33300 · execute
  function make33300(env) {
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

  // F37188 · ?anon_0_
  function make37188(env) {
    return H.capture(function fn37188(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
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
              if (r0 === r4) { block = 890; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 853; continue; }
              handler = 842;
              r2 = r4;
              r1[5] = r4;
              r5 = r1[4];
              r11 = 0;
              if (r11 === r5) { block = 448; continue; }
              r5 = 1;
              if (r3 === r5) { block = 439; continue; }
              if (r3 === r4) { block = 420; continue; }
              r5 = r1[2];
              r5[0] = r0;
              r7 = r5[0];
              r7 = r7.tasks;
              r7 = r7.length;
              r5[1] = r7;
              r7 = r5[0];
              r7 = r7.offline;
              r7 = r7.length;
              r5[2] = r7;
              r5 = r5[1];
              if (r5 === r11) { block = 332; continue; }
              r5 = r1[2];
              r5 = r5[2];
              r5 = r5 > r11;
              r7 = "";
              if (!r5) { block = 194; continue; }
              r5 = r1[2];
              r8 = r1[3];
              r8 = r8.p;
              r10 = r8[0];
              r9 = {count: null};
              r5 = r5[2];
              r9.count = r5;
              r8 = "localAgentChat.tool.batch.offlineNote";
              r5 = void 0;
              r7 = Reflect.apply(r10, r5, [r8, r9]);
            case 194:
              handler = 842;
              r12 = r1[2];
              r5 = r1[3];
              r12[3] = r7;
              r7 = r5.p.p;
              r10 = r7[4];
              r5 = r5.p;
              r8 = r5[0];
              r7 = {count: null, offlineNote: null, batchId: null};
              r5 = r12[1];
              r7.count = r5;
              r5 = r12[3];
              r7.offlineNote = r5;
              r5 = r12[0];
              r5 = r5.batchId;
              r7.batchId = r5;
              r5 = "localAgentChat.tool.batch.sent";
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r5, r7]);
              r7 = {data: null};
              r5 = {batchId: null};
              r12 = r12[0];
              r12 = r12.batchId;
              r5.batchId = r12;
              r7.data = r5;
              r5 = true;
              r7 = Reflect.apply(r10, r9, [r5, r8, r7]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 332:
              handler = 842;
              r5 = r1[2];
              r7 = r1[3];
              r8 = r7.p.p;
              r10 = r8[4];
              r7 = r7.p;
              r8 = r7[0];
              r7 = {count: null};
              r5 = r5[2];
              r7.count = r5;
              r5 = "localAgentChat.tool.batch.allOffline";
              r9 = void 0;
              r8 = Reflect.apply(r8, r9, [r5, r7]);
              r7 = false;
              r5 = {errorCode: "all-offline"};
              r7 = Reflect.apply(r10, r9, [r7, r8, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 420:
              handler = 842;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 439:
              handler = 842;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 448:
              handler = 842;
              r7 = 1;
              if (r3 === r7) { block = 833; continue; }
              if (r3 === r4) { block = 814; continue; }
              r5 = env.p;
              r1[3] = r5;
              r12 = H.scope(null);
              r1[2] = r12;
              r9 = r1[0];
              r8 = r1[1];
              r10 = void 0;
              r12[0] = r10;
              r12[1] = r10;
              r12[2] = r10;
              r12[3] = r10;
              r12 = globalThis;
              r14 = H.globalValue("Array");
              r13 = r14.isArray;
              r12 = r9.deviceIds;
              r12 = Reflect.apply(r13, r14, [r12]);
              if (r12) { block = 541; continue; }
              r14 = [];
              block = 547; continue;
            case 541:
              handler = 842;
              r14 = r9.deviceIds;
            case 547:
              handler = 842;
              r13 = r14.filter;
              r12 = make38504(r10);
              r13 = Reflect.apply(r13, r14, [r12]);
              r14 = r9.task;
              r12 = "";
              if (!(typeof r14 === "string")) { block = 586; continue; }
              r12 = r9.task;
            case 586:
              handler = 842;
              r9 = r13.length;
              if (r9 === r11) { block = 751; continue; }
              r9 = r12.trim;
              r11 = Reflect.apply(r9, r12, []);
              r9 = r5.p.p;
              if (r11) { block = 673; continue; }
              r16 = r9[4];
              r11 = r5.p;
              r14 = r11[0];
              r11 = "localAgentChat.tool.batch.emptyTask";
              r15 = Reflect.apply(r14, r10, [r11]);
              r14 = false;
              r11 = {errorCode: "bad-arguments"};
              r14 = Reflect.apply(r16, r10, [r14, r15, r11]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r14;
              return r11;
            case 673:
              handler = 842;
              r11 = r9[0];
              r9 = r9[1];
              r9 = r9[2];
              r9 = Reflect.apply(r11, r10, [r9]);
              r11 = r9.dispatchBatch;
              r9 = r5.p;
              r18 = r9[0];
              r17 = r8.chatId;
              r22 = void 0;
              r21 = r13;
              r20 = r12;
              r19 = void 0;
              r8 = Reflect.apply(r11, r22, [r21, r20, r19, r18, r17]);
              r1[4] = r7;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 751:
              handler = 842;
              r7 = r5.p.p;
              r9 = r7[4];
              r5 = r5.p;
              r7 = r5[0];
              r5 = "localAgentChat.tool.batch.noIds";
              r8 = Reflect.apply(r7, r10, [r5]);
              r7 = false;
              r5 = {errorCode: "bad-arguments"};
              r7 = Reflect.apply(r9, r10, [r7, r8, r5]);
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 814:
              handler = 842;
              r2 = r6;
              r1[5] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 833:
              handler = 842;
              r2 = r6;
              r1[5] = r6;
              throw r0;
            case 842:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[5] = r6;
              throw r5;
            case 853:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 888; continue; }
              if (r3 === r4) { block = 876; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 876:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 888:
              handler = -1;
              throw r0;
            case 890:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38504
  function make38504(env) {
    return H.capture(function fn38504(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r4 = arg1;
      r1 = typeof r4 === "string";
      if (!(!(typeof r4 === "string"))) {
        r3 = r4.trim;
        r3 = Reflect.apply(r3, r4, []);
        r3 = r3.length;
        r0 = 0;
        r1 = r3 > r0;
      }
      return r1;
    }, env);
  }

  return make2142(void 0);
};
