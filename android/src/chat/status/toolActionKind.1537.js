// Metro 1537 · toolActionKind
module.exports = function(H) {
  // F1538
  function make1538(env) {
    return H.capture(function module1537(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const fn_toolActionKind = make11161(scope);
      scope[2] = fn_toolActionKind;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.currentToolActionKind = make11163(scope);
      exports.toolActionKind = fn_toolActionKind;
      exports.toolActionLabelKey = make11162(void 0);
      const value2 = ["todo", "plan", "ask", "question", "present", "schedule", "skill", "memory", "task", "agent", "notify", "status"];
      scope[0] = value2;
      const value3 = ["search"];
      const value4 = ["search", "grep", "glob", "find", "lookup"];
      value3[1] = value4;
      const value5 = [];
      value5[0] = value3;
      const value6 = ["edit"];
      const value7 = ["edit", "patch", "replace", "insert"];
      value6[1] = value7;
      value5[1] = value6;
      const value8 = ["write"];
      const value9 = ["write", "create", "mkdir", "save"];
      value8[1] = value9;
      value5[2] = value8;
      const value10 = ["code"];
      const value11 = ["code", "notebook", "python", "repl", "script"];
      value10[1] = value11;
      value5[3] = value10;
      const value12 = ["bash"];
      const value13 = ["bash", "shell", "exec", "run", "command", "terminal", "zsh", "powershell"];
      value12[1] = value13;
      value5[4] = value12;
      const value14 = ["read"];
      const value15 = ["read", "view", "cat", "open", "list", "ls"];
      value14[1] = value15;
      value5[5] = value14;
      scope[1] = value5;
      return void 0;
    }, env);
  }

  // F11161 · toolActionKind
  function make11161(env) {
    return H.capture(function toolActionKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r4 = void 0;
              r0 = void 0;
              r5 = void 0;
              r1 = "";
              if (!(typeof r3 === "string")) { block = 39; continue; }
              r2 = r3.trim;
              r3 = Reflect.apply(r2, r3, []);
              r2 = r3.toLowerCase;
              r1 = Reflect.apply(r2, r3, []);
            case 39:
              handler = -1;
              r3 = H.scope(null);
              r3[0] = r1;
              if (r1) { block = 58; continue; }
              r1 = "others";
              return r1;
            case 58:
              handler = -1;
              r1 = env;
              r7 = r1[0];
              r6 = r7.some;
              r2 = make22983(r3);
              r2 = Reflect.apply(r6, r7, [r2]);
              if (r2) { block = 224; continue; }
              r6 = r1[1];
              r2 = r6;
              r1 = H.begin(r2);
            case 96:
              handler = -1;
              r6 = r2;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r6 = r1;
              if (r6 === r4) { block = 218; continue; }
              handler = 211;
              r9 = r7;
              r6 = H.begin(r9);
              r7 = r9;
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r7 = r6;
              r7 = r7 === r4;
              r8 = void 0;
              if (r7) { block = 138; continue; }
              r8 = r10;
            case 138:
              handler = 211;
              r0 = r8;
              r8 = void 0;
              if (r7) { block = 171; continue; }
              step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
              r9 = r6;
              r9 = r9 === r4;
              r8 = void 0;
              r7 = r9;
              if (r9) { block = 171; continue; }
              r8 = r10;
              r7 = r9;
            case 171:
              handler = 211;
              r5 = r8;
              if (r7) { block = 180; continue; }
              H.close(r6, false);
            case 180:
              handler = 211;
              r8 = r5;
              r7 = r8.some;
              r6 = make22984(r3);
              r6 = Reflect.apply(r7, r8, [r6]);
              if (r6) { block = 203; continue; }
              block = 96; continue;
            case 203:
              handler = -1;
              r2 = r1;
              H.close(r2, false);
              return r0;
            case 211:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 218:
              handler = -1;
              r0 = "others";
              return r0;
            case 224:
              handler = -1;
              r0 = "others";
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

  // F11162 · toolActionLabelKey
  function make11162(env) {
    return H.capture(function toolActionLabelKey(arg1) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "chat.tool.doing.", [arg1]);
    }, env);
  }

  // F11163 · currentToolActionKind
  function make11163(env) {
    return H.capture(function currentToolActionKind(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arg1;
            r5 = r6.length;
            r2 = 1;
            r0 = r5 - r2;
            r3 = 0;
            r5 = "running";
            r4 = void 0;
            if (!(r3 <= r0)) { block = 82; continue; }
          case 27:
            r7 = r6[r0];
            r1 = r0;
            if (!r7) { block = 74; continue; }
            r8 = r7.state;
            if (r8 === r4) { block = 55; continue; }
            r8 = r7.state;
            if (!(r8 === r5)) { block = 74; continue; }
          case 55:
            r8 = env;
            r8 = r8[2];
            r7 = r7.name;
            r7 = Reflect.apply(r8, r4, [r7]);
            return r7;
          case 74:
            r0 = r1 - r2;
            if (r3 <= r0) { block = 27; continue; }
          case 82:
            r4 = null;
            return r4;
        }
      }
    }, env);
  }

  // F22983
  function make22983(env) {
    return H.capture(function fn22983(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  // F22984
  function make22984(env) {
    return H.capture(function fn22984(arg1) {
      const value = env[0];
      const get_includes = value.includes;
      return Reflect.apply(get_includes, value, [arg1]);
    }, env);
  }

  return make1538(void 0);
};
