// Metro 1536 · isExecutionProgress
module.exports = function(H) {
  // F1537
  function make1537(env) {
    return H.capture(function module1536(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.isExecutionProgress = make11160(void 0);
      exports.streamExecution = make11159(scope);
      return void 0;
    }, env);
  }

  // F11159 · streamExecution
  function make11159(env) {
    return H.capture(function streamExecution(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r13 = env;
            r9 = H.scope(null);
            r12 = arg1;
            r14 = arg2;
            r10 = globalThis;
            r15 = H.globalValue("Set");
            r11 = r12.flatMap;
            r8 = void 0;
            r10 = make22981(r8);
            r18 = Reflect.apply(r11, r12, [r10]);
            r11 = void 0;
            r19 = r11;
            r10 = Reflect.construct(r15, [r18]);
            r10 = H.isObject(r10) ? r10 : r11;
            r9[0] = r10;
            r11 = r13[0];
            r10 = r13[1];
            r10 = r10[0];
            r10 = Reflect.apply(r11, r8, [r10]);
            r10 = r10.currentToolActionKind;
            r11 = r14.filter;
            r9 = make22982(r9);
            r9 = Reflect.apply(r11, r14, [r9]);
            r10 = Reflect.apply(r10, r8, [r9]);
            if (r10) { block = 244; continue; }
            r9 = r12.length;
            r2 = 1;
            r0 = r9 - r2;
            r3 = 0;
            r5 = false;
            r11 = "tool";
            r9 = "running";
            r6 = false;
            if (!(r3 <= r0)) { block = 232; continue; }
          case 139:
            r15 = r12[r0];
            r14 = r15.state;
            r1 = r0;
            r4 = r5;
            if (!(r14 === r9)) { block = 218; continue; }
            r14 = r15.kind;
            r4 = true;
            if (!(r14 === r11)) { block = 218; continue; }
            r14 = {toolAction: null, thinking: false};
            r17 = r13[0];
            r16 = r13[1];
            r16 = r16[0];
            r16 = Reflect.apply(r17, r8, [r16]);
            r16 = r16.toolActionKind;
            r15 = r15.name;
            r15 = Reflect.apply(r16, r8, [r15]);
            r14.toolAction = r15;
            return r14;
          case 218:
            r0 = r1 - r2;
            r5 = r4;
            r6 = r5;
            if (r3 <= r0) { block = 139; continue; }
          case 232:
            r9 = {toolAction: null, thinking: null};
            r9.thinking = r6;
            return r9;
          case 244:
            r9 = {toolAction: null, thinking: false};
            r9.toolAction = r10;
            return r9;
        }
      }
    }, env);
  }

  // F11160 · isExecutionProgress
  function make11160(env) {
    return H.capture(function isExecutionProgress(arg1) {
      var r0, r1, r2, r3, r4;
      r2 = arg1;
      r4 = r2.type;
      r3 = "session/resync-required";
      if (!(r4 === r3)) {
        r4 = r2.type;
        r3 = "session/live-steps";
        r0 = r4 !== r3;
        if (!(r0)) {
          r2 = r2.full;
          r1 = true;
          r0 = r2 !== r1;
        }
        return r0;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F22981
  function make22981(env) {
    return H.capture(function fn22981(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = r1.callId;
      if (!(r0)) {
        r0 = [];
      } else {
        r2 = r1.callId;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F22982
  function make22982(env) {
    return H.capture(function fn22982(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r3 = r2.callId;
      r0 = !r3;
      if (r3) {
        r3 = env;
        r4 = r3[0];
        r3 = r4.has;
        r2 = r2.callId;
        r2 = Reflect.apply(r3, r4, [r2]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  return make1537(void 0);
};
