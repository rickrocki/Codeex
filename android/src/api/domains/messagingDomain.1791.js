// Metro 1791 · messagingDomain
module.exports = function(H) {
  // F1792
  function make1792(env) {
    return H.capture(function module1791(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.messagingDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {send: null, respondQuestion: null, respondApproval: null, respondActionCard: null, sendContent: null, sessionDelivery: null};
      value5.send = make12434(scope);
      value5.respondQuestion = make12435(scope);
      value5.respondApproval = make12436(scope);
      value5.respondActionCard = make12437(scope);
      value5.sendContent = make12438(scope);
      value5.sessionDelivery = make12439(scope);
      exports.messagingDomain = value5;
      return void 0;
    }, env);
  }

  // F12434 · send
  function make12434(env) {
    return H.capture(function send(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23716(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12435 · respondQuestion
  function make12435(env) {
    return H.capture(function respondQuestion(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23717(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12436 · respondApproval
  function make12436(env) {
    return H.capture(function respondApproval(arg1, arg2, arg3, arg4, arg5) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = H.thisArg(this);
      scope[5] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23718(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12437 · respondActionCard
  function make12437(env) {
    return H.capture(function respondActionCard(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23719(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12438 · sendContent
  function make12438(env) {
    return H.capture(function sendContent(arg1, arg2, arg3, arg4, arg5, target) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      const value = H.thisArg(this);
      scope[5] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23720(scope);
      const value4 = get_default(value3);
      return require('../../app/home/recentWorkspaces').trackSend(env[0], value, arg1, arg3,
        require('../../network/pairedLink').trackDelivery(value, value4()), false, target);
    }, env);
  }

  // F12439 · sessionDelivery
  function make12439(env) {
    return H.capture(function sessionDelivery(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23721(scope);
      const value4 = get_default(value3);
      return require('../../app/home/recentWorkspaces').trackSend(env[0], value, arg1, arg2,
        require('../../network/pairedLink').trackDelivery(value, value4(), true), true);
    }, env);
  }

  // F23716
  function make23716(env) {
    return H.capture(function fn23716() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32295(scope));
    }, env);
  }

  // F23717
  function make23717(env) {
    return H.capture(function fn23717() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32296(scope));
    }, env);
  }

  // F23718
  function make23718(env) {
    return H.capture(function fn23718() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32297(scope));
    }, env);
  }

  // F23719
  function make23719(env) {
    return H.capture(function fn23719() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32298(scope));
    }, env);
  }

  // F23720
  function make23720(env) {
    return H.capture(function fn23720() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32299(scope));
    }, env);
  }

  // F23721
  function make23721(env) {
    return H.capture(function fn23721() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32300(scope));
    }, env);
  }

  // F32295 · ?anon_0_
  function make32295(env) {
    return H.capture(function fn32295() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 549; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 512; continue; }
              handler = 501;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 214; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 121:
              handler = 501;
              if (r3 === r5) { block = 205; continue; }
              if (r3 === r4) { block = 186; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 186:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 205:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 214:
              handler = 501;
              r5 = 1;
              if (r3 === r5) { block = 492; continue; }
              if (r3 === r4) { block = 473; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = H.pilot.codeexControlRequest;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.send;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, content: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = {type: "text", text: null};
              r14 = r14[1];
              r15.text = r14;
              r14 = [];
              r14[0] = r15;
              r11.content = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 473:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 492:
              handler = 501;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 501:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 512:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 547; continue; }
              if (r3 === r4) { block = 535; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 535:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 547:
              handler = -1;
              throw r0;
            case 549:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32296 · ?anon_0_
  function make32296(env) {
    return H.capture(function fn32296() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 656; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 619; continue; }
              handler = 608;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 309; continue; }
              r5 = 1;
              if (r5 === r7) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 188; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = null;
              r10 = r7 == r8;
              r9 = void 0;
              r8 = void 0;
              if (r10) { block = 111; continue; }
              r8 = r7.accepted;
            case 111:
              handler = 608;
              r7 = true;
              if (!(r8 === r7)) { block = 136; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 136:
              handler = 608;
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r18 = "chat.question.submitFailed";
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 188:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 207:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 216:
              handler = 608;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[3];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 281:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 300:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 309:
              handler = 608;
              r5 = 1;
              if (r3 === r5) { block = 599; continue; }
              if (r3 === r4) { block = 580; continue; }
              r15 = env.p;
              r1[1] = r15;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r15[3];
              r9 = r10.request;
              r12 = r15[3];
              r8 = r12.base;
              r7 = r15.p;
              r14 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r14, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r14 = r7.questionRespond;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r14]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r14 = r15[3];
              r13 = r14.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r14, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, rpcId: null, answer: null};
              r14 = r15[0];
              r11.sessionId = r14;
              r14 = r15[1];
              r11.rpcId = r14;
              r14 = {answers: null};
              r15 = r15[2];
              r14.answers = r15;
              r11.answer = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 580:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 599:
              handler = 608;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 608:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 619:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 654; continue; }
              if (r3 === r4) { block = 642; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 642:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 654:
              handler = -1;
              throw r0;
            case 656:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32297 · ?anon_0_
  function make32297(env) {
    return H.capture(function fn32297() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 688; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 651; continue; }
              handler = 640;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 309; continue; }
              r5 = 1;
              if (r5 === r7) { block = 216; continue; }
              if (r3 === r5) { block = 207; continue; }
              if (r3 === r4) { block = 188; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = null;
              r10 = r7 == r8;
              r9 = void 0;
              r8 = void 0;
              if (r10) { block = 111; continue; }
              r8 = r7.accepted;
            case 111:
              handler = 640;
              r7 = true;
              if (!(r8 === r7)) { block = 136; continue; }
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 136:
              handler = 640;
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r18 = "chat.approval.submitFailed";
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 188:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 207:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 216:
              handler = 640;
              if (r3 === r5) { block = 300; continue; }
              if (r3 === r4) { block = 281; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[5];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 281:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 300:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 309:
              handler = 640;
              r5 = 1;
              if (r3 === r5) { block = 631; continue; }
              if (r3 === r4) { block = 612; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[5];
              r9 = r10.request;
              r12 = r14[5];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.approvalRespond;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[5];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, rpcId: null, approvalId: null, outcome: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.rpcId = r15;
              r15 = r14[2];
              r11.approvalId = r15;
              r15 = r14[3];
              r11.outcome = r15;
              r16 = r14[4];
              if (r16) { block = 547; continue; }
              r14 = {};
              block = 560; continue;
            case 547:
              handler = 640;
              r15 = {reason: null};
              r15.reason = r16;
              r14 = r15;
            case 560:
              handler = 640;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 612:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 631:
              handler = 640;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 640:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 651:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 686; continue; }
              if (r3 === r4) { block = 674; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 674:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 686:
              handler = -1;
              throw r0;
            case 688:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32298 · ?anon_0_
  function make32298(env) {
    return H.capture(function fn32298() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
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
              if (r0 === r4) { block = 800; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 763; continue; }
              handler = 752;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 429; continue; }
              r5 = 1;
              if (r5 === r7) { block = 336; continue; }
              if (r3 === r5) { block = 327; continue; }
              if (r3 === r4) { block = 308; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              r7 = null;
              r11 = r8 == r7;
              r9 = void 0;
              r10 = void 0;
              if (r11) { block = 114; continue; }
              r10 = r8.replayed;
            case 114:
              handler = 752;
              r8 = true;
              if (r10 === r8) { block = 279; continue; }
              r10 = r1[0];
              r10 = r10[1];
              r11 = r10 == r7;
              r7 = void 0;
              if (r11) { block = 146; continue; }
              r7 = r10.accepted;
            case 146:
              handler = 752;
              if (!(r7 === r8)) { block = 227; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.result;
              if (!r7) { block = 227; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.result;
              r7 = r7.status;
              if (!(typeof r7 === "string")) { block = 227; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.result;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 227:
              handler = 752;
              r7 = r1[1];
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r9, [r7]);
              r9 = r7.LocalizedError;
              r8 = void 0;
              r18 = "actionCard.submitFailed";
              r19 = r8;
              r7 = Reflect.construct(r9, [r18]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 279:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r8 = {status: "accepted"};
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 308:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 327:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 336:
              handler = 752;
              if (r3 === r5) { block = 420; continue; }
              if (r3 === r4) { block = 401; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[4];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 401:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 420:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 429:
              handler = 752;
              r5 = 1;
              if (r3 === r5) { block = 743; continue; }
              if (r3 === r4) { block = 724; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r7[1] = r13;
              r10 = r14[4];
              r9 = r10.request;
              r12 = r14[4];
              r8 = r12.base;
              r7 = r14.p;
              r15 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r15, r13, [r11]);
              r16 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.actionCardAct;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[4];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, callId: null, verb: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.callId = r15;
              r15 = r14[2];
              r11.verb = r15;
              r16 = r14[3];
              if (r16) { block = 659; continue; }
              r14 = {};
              block = 672; continue;
            case 659:
              handler = 752;
              r15 = {payload: null};
              r15.payload = r16;
              r14 = r15;
            case 672:
              handler = 752;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 724:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 743:
              handler = 752;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 752:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 763:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 798; continue; }
              if (r3 === r4) { block = 786; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 786:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 798:
              handler = -1;
              throw r0;
            case 800:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32299 · ?anon_0_
  function make32299(env) {
    return H.capture(function fn32299() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 912; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 875; continue; }
              handler = 864;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 386; continue; }
              r5 = 1;
              if (r5 === r7) { block = 293; continue; }
              if (r3 === r5) { block = 284; continue; }
              if (r3 === r4) { block = 265; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r7 = r7[1];
              r8 = r7.accepted;
              r7 = true;
              if (!(r8 === r7)) { block = 199; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.handledAs;
              if (typeof r7 === "string") { block = 133; continue; }
              r7 = {};
              block = 160; continue;
            case 133:
              handler = 864;
              r9 = r1[0];
              r8 = {handledAs: null};
              r9 = r9[1];
              r9 = r9.handledAs;
              r8.handledAs = r9;
              r7 = r8;
            case 160:
              handler = 864;
              r8 = {accepted: true};
              r20 = r8;
              r19 = r7;
              r7 = H.spread(r20, r19);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 199:
              handler = 864;
              r7 = r1[1];
              r7 = r7.p;
              r9 = r7[0];
              r7 = r7[1];
              r8 = r7[4];
              r7 = void 0;
              r7 = Reflect.apply(r9, r7, [r8]);
              r10 = r7.ApiError;
              r8 = void 0;
              r20 = "send-rejected";
              r19 = {key: "err.message.notAccepted"};
              r21 = r8;
              r7 = Reflect.construct(r10, [r20, r19]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 265:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 284:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 293:
              handler = 864;
              if (r3 === r5) { block = 377; continue; }
              if (r3 === r4) { block = 358; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[5];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 358:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 377:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 386:
              handler = 864;
              r5 = 1;
              if (r3 === r5) { block = 855; continue; }
              if (r3 === r4) { block = 836; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r16 = void 0;
              r7[0] = r16;
              r7[1] = r16;
              r15 = r14[1];
              r8 = r15.length;
              r7 = void 0;
              if (!(r8 === r5)) { block = 449; continue; }
              r7 = r15[0];
            case 449:
              handler = 864;
              r8 = null;
              r8 = r7 == r8;
              r9 = void 0;
              if (r8) { block = 465; continue; }
              r9 = r7.type;
            case 465:
              handler = 864;
              r8 = "text";
              r12 = r9 === r8;
              if (!r12) { block = 504; continue; }
              r8 = r7.text;
              r7 = r8.trim;
              r9 = Reflect.apply(r7, r8, []);
              r8 = r9.startsWith;
              r7 = "/";
              r12 = Reflect.apply(r8, r9, [r7]);
            case 504:
              handler = 864;
              r10 = r14[5];
              r9 = H.pilot.codeexControlRequest;
              r13 = r14[5];
              r8 = r13.base;
              r7 = r14.p;
              r17 = r7[0];
              r11 = r7[1];
              r11 = r11[2];
              r11 = Reflect.apply(r17, r16, [r11]);
              r18 = r11.API_BASE;
              r11 = r7[0];
              r7 = r7[1];
              r7 = r7[2];
              r7 = Reflect.apply(r11, r16, [r7]);
              r7 = r7.PATH;
              r17 = r7.send;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r16 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r16, r7, [r18, r17]);
              r8 = Reflect.apply(r8, r13, [r7]);
              r7 = {method: "POST", headers: null};
              r17 = r14[5];
              r16 = r17.headers;
              r13 = true;
              r13 = Reflect.apply(r16, r17, [r13]);
              r7.headers = r13;
              if (r12) { block = 641; continue; }
              r12 = {};
              block = 651; continue;
            case 641:
              handler = 864;
              r12 = {longRequest: true};
            case 651:
              handler = 864;
              r20 = r7;
              r19 = r12;
              r12 = H.spread(r20, r19);
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, content: null};
              r16 = r14[0];
              r11.sessionId = r16;
              r11.content = r15;
              r17 = r14[2];
              if (r17) { block = 701; continue; }
              r15 = {};
              block = 714; continue;
            case 701:
              handler = 864;
              r16 = {clientMessageId: null};
              r16.clientMessageId = r17;
              r15 = r16;
            case 714:
              handler = 864;
              r20 = r11;
              r19 = r15;
              r15 = H.spread(r20, r19);
              r17 = r14[3];
              if (r17) { block = 735; continue; }
              r15 = {};
              block = 748; continue;
            case 735:
              handler = 864;
              r16 = {mode: null};
              r16.mode = r17;
              r15 = r16;
            case 748:
              handler = 864;
              r20 = r11;
              r19 = r15;
              r15 = H.spread(r20, r19);
              r16 = r14[4];
              if (r16) { block = 769; continue; }
              r14 = {};
              block = 782; continue;
            case 769:
              handler = 864;
              r15 = {modelSelection: null};
              r15.modelSelection = r16;
              r14 = r15;
            case 782:
              handler = 864;
              r20 = r11;
              r19 = r14;
              r14 = H.spread(r20, r19);
              r11 = Reflect.apply(r12, r13, [r11]);
              H.own(r7, "body", r11);
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 836:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 855:
              handler = 864;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 864:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 875:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 910; continue; }
              if (r3 === r4) { block = 898; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 898:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 910:
              handler = -1;
              throw r0;
            case 912:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  // F32300 · ?anon_0_
  function make32300(env) {
    return H.capture(function fn32300() {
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
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 796; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 759; continue; }
              handler = 748;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 459; continue; }
              r5 = 1;
              if (r5 === r7) { block = 366; continue; }
              if (r3 === r5) { block = 357; continue; }
              if (r3 === r4) { block = 338; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              r7 = null;
              r9 = r8 == r7;
              r11 = void 0;
              r7 = void 0;
              if (r9) { block = 114; continue; }
              r7 = r8.delivered;
            case 114:
              handler = 748;
              if (!(typeof r7 === "boolean")) { block = 256; continue; }
              r7 = r1[0];
              r8 = {delivered: null};
              r9 = r7[1];
              r9 = r9.delivered;
              r8.delivered = r9;
              r7 = r7[1];
              r7 = r7.seq;
              if (!(typeof r7 === "number")) { block = 197; continue; }
              r7 = r1[0];
              r9 = globalThis;
              r10 = H.globalValue("Number");
              r9 = r10.isFinite;
              r7 = r7[1];
              r7 = r7.seq;
              r7 = Reflect.apply(r9, r10, [r7]);
              if (r7) { block = 201; continue; }
            case 197:
              handler = 748;
              r7 = {};
              block = 227; continue;
            case 201:
              handler = 748;
              r10 = r1[0];
              r9 = {seq: null};
              r10 = r10[1];
              r10 = r10.seq;
              r9.seq = r10;
              r7 = r9;
            case 227:
              handler = 748;
              r20 = r8;
              r19 = r7;
              r7 = H.spread(r20, r19);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 256:
              handler = 748;
              r7 = r1[1];
              r8 = globalThis;
              r10 = H.globalValue("Object");
              r9 = r10.assign;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r7[1];
              r7 = r7[3];
              r7 = Reflect.apply(r8, r11, [r7]);
              r8 = r7.LocalizedError;
              r11 = void 0;
              r20 = "err.net.failed";
              r21 = r11;
              r7 = Reflect.construct(r8, [r20]);
              r8 = {code: "response-unknown"};
              r7 = H.isObject(r7) ? r7 : r11;
              r7 = Reflect.apply(r9, r10, [r7, r8]);
              throw r7;
            case 338:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 357:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 366:
              handler = 748;
              if (r3 === r5) { block = 450; continue; }
              if (r3 === r4) { block = 431; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[2];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 431:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 450:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 459:
              handler = 748;
              r5 = 1;
              if (r3 === r5) { block = 739; continue; }
              if (r3 === r4) { block = 720; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r17 = void 0;
              r7[0] = r17;
              r7[1] = r17;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r13 = Reflect.apply(r9, r17, [r8]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[1];
              r12 = Reflect.apply(r9, r17, [r8]);
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r9 = "&clientMessageId=";
              r8 = "?sessionId=";
              r16 = Reflect.apply(r10, r8, [r13, r9, r12]);
              r10 = r11[2];
              r9 = r10.request;
              r12 = r11[2];
              r8 = r12.base;
              r13 = r11.p;
              r15 = r13[0];
              r14 = r13[1];
              r14 = r14[2];
              r14 = Reflect.apply(r15, r17, [r14]);
              r15 = r14.API_BASE;
              r14 = r13[0];
              r13 = r13[1];
              r13 = r13[2];
              r13 = Reflect.apply(r14, r17, [r13]);
              r13 = r13.PATH;
              r14 = r13.sessionDelivery;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r15, r14, r16]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[2];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 720:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 739:
              handler = 748;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 748:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 759:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 794; continue; }
              if (r3 === r4) { block = 782; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 782:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 794:
              handler = -1;
              throw r0;
            case 796:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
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

  return make1792(void 0);
};
