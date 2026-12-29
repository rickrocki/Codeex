// Metro 1989 · writeBodyRequestOf
module.exports = function(H) {
  // F1990
  function make1990(env) {
    return H.capture(function module1989(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_writeBodyRequestOf = make13916(void 0);
      scope[6] = fn_writeBodyRequestOf;
      scope[7] = make13917(void 0);
      const fn_requestWriteBody = make13919(scope);
      scope[8] = fn_requestWriteBody;
      scope[9] = make13920(scope);
      scope[10] = make13922(scope);
      scope[13] = make13923(void 0);
      scope[14] = make13924(void 0);
      const fn_noteWrittenBody = make13925(scope);
      scope[15] = fn_noteWrittenBody;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.EXTENSION_BY_FORMAT = void 0;
      exports.forgetWrittenBody = make13928(scope);
      exports.joinHostPath = make13915(void 0);
      exports.noteWrittenBody = fn_noteWrittenBody;
      exports.requestWriteBody = fn_requestWriteBody;
      exports.saveAnswerAsFile = make13921(scope);
      exports.subscribeWrittenBody = make13927(scope);
      exports.suggestedFileName = make13914(scope);
      exports.writeBodyErrorKey = make13918(void 0);
      exports.writeBodyRequestOf = fn_writeBodyRequestOf;
      exports.writtenBodyFor = make13926(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {markdown: ".md", text: ".txt"};
      exports.EXTENSION_BY_FORMAT = value5;
      scope[3] = value5;
      scope[4] = 40;
      const value6 = new RegExp("[\\\\/:*?\"<>|\\u0000-\\u001f]", "g");
      scope[5] = value6;
      const global_Map = H.globalValue("Map");
      const value7 = Reflect.construct(global_Map, []);
      const value8 = H.isObject(value7) ? value7 : void 0;
      scope[11] = value8;
      const global_Set = H.globalValue("Set");
      const value9 = Reflect.construct(global_Set, []);
      const value10 = H.isObject(value9) ? value9 : void 0;
      scope[12] = value10;
      return void 0;
    }, env);
  }

  // F13914 · suggestedFileName
  function make13914(env) {
    return H.capture(function suggestedFileName(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r4 = void 0;
              r5 = void 0;
              r3 = "";
              r1 = r3;
              r2 = r6.split;
              r0 = "\n";
              r6 = Reflect.apply(r2, r6, [r0]);
              r0 = r6;
              r2 = H.begin(r0);
            case 34:
              handler = -1;
              r6 = r0;
              step = H.next(r2); if (step) { r7 = step.value; } else { r2 = r7 = void 0; };
              r6 = r2;
              if (r6 === r4) { block = 109; continue; }
              handler = 102;
              r6 = r7.trim;
              r6 = Reflect.apply(r6, r7, []);
              r5 = r6;
              if (r6 === r3) { block = 100; continue; }
              r8 = r5;
              r7 = r8.replace;
              r6 = new RegExp("^#{1,6}\\s+", "");
              r1 = Reflect.apply(r7, r8, [r6, r3]);
              handler = -1;
              r6 = r2;
              H.close(r6, false);
              block = 109; continue;
            case 100:
              handler = 102;
              block = 34; continue;
            case 102:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 109:
              handler = -1;
              r0 = env;
              r4 = r1;
              r2 = r4.replace;
              r1 = new RegExp("[*_`~[\\]]", "g");
              r4 = Reflect.apply(r2, r4, [r1, r3]);
              r2 = r4.replace;
              r1 = r0[5];
              r5 = " ";
              r4 = Reflect.apply(r2, r4, [r1, r5]);
              r2 = r4.replace;
              r1 = new RegExp("\\s+", "g");
              r2 = Reflect.apply(r2, r4, [r1, r5]);
              r1 = r2.trim;
              r5 = Reflect.apply(r1, r2, []);
              r4 = r5.slice;
              r2 = r0[4];
              r1 = 0;
              r2 = Reflect.apply(r4, r5, [r1, r2]);
              r1 = r2.trim;
              r1 = Reflect.apply(r1, r2, []);
              r2 = "answer";
              if (r1 === r3) { block = 230; continue; }
              r2 = r1;
            case 230:
              handler = -1;
              r1 = arg2;
              r0 = r0[3];
              r1 = r0[r1];
              r0 = globalThis;
              r0 = H.globalValue("HermesInternal");
              r0 = r0.concat;
              r0 = Reflect.apply(r0, r3, [r2, r1]);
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

  // F13915 · joinHostPath
  function make13915(env) {
    return H.capture(function joinHostPath(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = arg1;
      r0 = arg2;
      r2 = r3.replace;
      r4 = "";
      r1 = new RegExp("[\\\\/]+$", "");
      r3 = Reflect.apply(r2, r3, [r1, r4]);
      if (!(r3 === r4)) {
        r2 = r3.includes;
        r1 = "\\";
        r5 = Reflect.apply(r2, r3, [r1]);
        r2 = "/";
        if (r5) {
          r2 = r1;
        }
        r1 = globalThis;
        r1 = H.globalValue("HermesInternal");
        r1 = r1.concat;
        r1 = Reflect.apply(r1, r4, [r3, r2, r0]);
        return r1;
      }
      return r0;
    }, env);
  }

  // F13916 · writeBodyRequestOf
  function make13916(env) {
    return H.capture(function writeBodyRequestOf(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = arguments[4];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = false;
      }
      r6 = arg1;
      r5 = arg2;
      r4 = arg3;
      r3 = arg4;
      r1 = {sessionId: null, path: null, content: null, format: null};
      r1.sessionId = r6;
      r1.path = r5;
      r1.content = r4;
      r1.format = r3;
      if (!(r2)) {
        r2 = {};
      } else {
        r2 = {overwrite: true};
      }
      r8 = r1;
      r7 = r2;
      r2 = H.spread(r8, r7);
      return r1;
    }, env);
  }

  // F13917 · failureCodeOf
  function make13917(env) {
    return H.capture(function failureCodeOf(arg1) {
      var r0;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r0 = arg1;
            switch (r0) {
              case "bad-request": block = 21; break;
              case "invalid-content": block = 21; break;
              case "invalid-format": block = 21; break;
              case "no-cwd": block = 21; break;
              case "outside-allowed": block = 21; break;
              case "parent-missing": block = 21; break;
              case "file-exists": block = 21; break;
              case "not-a-file": block = 21; break;
              case "symlink-refused": block = 21; break;
              case "too-large": block = 21; break;
              default: block = 23;
            }
            continue;
          case 21:
            return r0;
          case 23:
            r0 = "write-failed";
            return r0;
        }
      }
    }, env);
  }

  // F13918 · writeBodyErrorKey
  function make13918(env) {
    return H.capture(function writeBodyErrorKey(arg1) {
      var r0, r1;
      r1 = arg1;
      r0 = "file-exists";
      if (!(r0 === r1)) {
        r0 = "outside-allowed";
        if (!(r0 === r1)) {
          r0 = "symlink-refused";
          if (!(r0 === r1)) {
            r0 = "parent-missing";
            if (!(r0 === r1)) {
              r0 = "no-cwd";
              if (!(r0 === r1)) {
                r0 = "too-large";
                if (!(r0 === r1)) {
                  r0 = "offline";
                  if (!(r0 === r1)) {
                    r0 = "notes.write.errFailed";
                    return r0;
                  }
                  r0 = "notes.write.errOffline";
                  return r0;
                }
                r0 = "notes.write.errTooLarge";
                return r0;
              }
              r0 = "notes.write.errNoCwd";
              return r0;
            }
            r0 = "notes.write.errMissing";
            return r0;
          }
        }
        r0 = "notes.write.errOutside";
        return r0;
      }
      r0 = "notes.write.errExists";
      return r0;
    }, env);
  }

  // F13919 · requestWriteBody
  function make13919(env) {
    return H.capture(function requestWriteBody(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[9];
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

  // F13920 · _requestWriteBody
  function make13920(env) {
    return H.capture(function _requestWriteBody() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24691(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[9] = r2;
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

  // F13921 · saveAnswerAsFile
  function make13921(env) {
    return H.capture(function saveAnswerAsFile(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[10];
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

  // F13922 · _saveAnswerAsFile
  function make13922(env) {
    return H.capture(function _saveAnswerAsFile() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make24692(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[10] = r2;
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

  // F13923 · keyOf
  function make13923(env) {
    return H.capture(function keyOf(arg1, arg2) {
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [arg1, "\u0000", arg2]);
    }, env);
  }

  // F13924 · baseNameOf
  function make13924(env) {
    return H.capture(function baseNameOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r1 = globalThis;
      r5 = H.globalValue("Math");
      r3 = r5.max;
      r2 = r4.lastIndexOf;
      r1 = "/";
      r2 = Reflect.apply(r2, r4, [r1]);
      r6 = r4.lastIndexOf;
      r1 = "\\";
      r1 = Reflect.apply(r6, r4, [r1]);
      r2 = Reflect.apply(r3, r5, [r2, r1]);
      r0 = 0;
      r1 = r4;
      if (!(!(r2 >= r0))) {
        r3 = r4.slice;
        r0 = 1;
        r2 = r2 + r0;
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F13925 · noteWrittenBody
  function make13925(env) {
    return H.capture(function noteWrittenBody(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r7 = arg1;
              r6 = arg2;
              r2 = arg3;
              r0 = {sessionId: null, turn: null, path: null, name: null, bytes: null};
              r0.sessionId = r7;
              r0.turn = r6;
              r3 = r2.path;
              r0.path = r3;
              r5 = r1[14];
              r4 = r2.path;
              r3 = void 0;
              r4 = Reflect.apply(r5, r3, [r4]);
              r0.name = r4;
              r2 = r2.bytes;
              r0.bytes = r2;
              r5 = r1[11];
              r4 = r5.set;
              r2 = r1[13];
              r2 = Reflect.apply(r2, r3, [r7, r6]);
              r2 = Reflect.apply(r4, r5, [r2, r0]);
              r4 = r1[12];
              r1 = r4;
              r2 = H.begin(r1);
            case 103:
              handler = -1;
              r4 = r1;
              step = H.next(r2); if (step) { r4 = step.value; } else { r2 = r4 = void 0; };
              r5 = r2;
              if (r5 === r3) { block = 130; continue; }
              handler = 123;
              r4 = Reflect.apply(r4, r3, []);
              block = 103; continue;
            case 123:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 130:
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

  // F13926 · writtenBodyFor
  function make13926(env) {
    return H.capture(function writtenBodyFor(arg1, arg2) {
      const value = env[11];
      const get_get = value.get;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [arg1, "\u0000", arg2]);
      return Reflect.apply(get_get, value, [value2]);
    }, env);
  }

  // F13927 · subscribeWrittenBody
  function make13927(env) {
    return H.capture(function subscribeWrittenBody(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[12];
      const get_add = value.add;
      Reflect.apply(get_add, value, [arg1]);
      return make24693(scope);
    }, env);
  }

  // F13928 · forgetWrittenBody
  function make13928(env) {
    return H.capture(function forgetWrittenBody(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r3 = arg1;
              r0 = void 0;
              r5 = void 0;
              r4 = void 0;
              r7 = r6[11];
              r1 = r7;
              r2 = H.begin(r1);
            case 22:
              handler = -1;
              r7 = r1;
              step = H.next(r2); if (step) { r8 = step.value; } else { r2 = r8 = void 0; };
              r7 = r2;
              if (r7 === r0) { block = 144; continue; }
              handler = 137;
              r10 = r8;
              r7 = H.begin(r10);
              r8 = r10;
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r8 = r7;
              r8 = r8 === r0;
              r9 = void 0;
              if (r8) { block = 64; continue; }
              r9 = r11;
            case 64:
              handler = 137;
              r5 = r9;
              r9 = void 0;
              if (r8) { block = 97; continue; }
              step = H.next(r7); if (step) { r11 = step.value; } else { r7 = r11 = void 0; };
              r10 = r7;
              r10 = r10 === r0;
              r9 = void 0;
              r8 = r10;
              if (r10) { block = 97; continue; }
              r9 = r11;
              r8 = r10;
            case 97:
              handler = 137;
              r4 = r9;
              if (r8) { block = 106; continue; }
              H.close(r7, false);
            case 106:
              handler = 137;
              r7 = r4;
              r7 = r7.sessionId;
              if (!(r7 === r3)) { block = 135; continue; }
              r9 = r6[11];
              r8 = r9.delete;
              r7 = r5;
              r7 = Reflect.apply(r8, r9, [r7]);
            case 135:
              handler = 137;
              block = 22; continue;
            case 137:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 144:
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

  // F24691
  function make24691(env) {
    return H.capture(function fn24691(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32864(scope));
    }, env);
  }

  // F24692
  function make24692(env) {
    return H.capture(function fn24692(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      const value = arguments[6];
      scope[6] = value;
      scope[9] = 0;
      scope[10] = 0;
      const value2 = H.generator(make32865(scope));
      const get_next = value2.next;
      Reflect.apply(get_next, value2, []);
      return value2;
    }, env);
  }

  // F24693
  function make24693(env) {
    return H.capture(function fn24693() {
      const get_p = env.p;
      const value = get_p[12];
      const get_delete = value.delete;
      const value2 = env[0];
      Reflect.apply(get_delete, value, [value2]);
      return void 0;
    }, env);
  }

  // F32864 · ?anon_0_
  function make32864(env) {
    return H.capture(function fn32864(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35;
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
              if (r0 === r4) { block = 1001; continue; }
              r0 = arg2;
              r3 = arg1;
              r19 = r2;
              r7 = 3;
              r5 = 1;
              r18 = 0;
              r17 = env.p;
              r16 = void 0;
              r15 = true;
              r14 = globalThis;
              r13 = "";
              r12 = "message";
              r11 = null;
              r10 = "code";
              r9 = "markdown";
              r8 = "text";
              if (r19 === r7) { block = 967; continue; }
            case 75:
              handler = 932;
              r2 = r4;
              r1[7] = r4;
              r19 = r1[6];
              if (r18 === r19) { block = 720; continue; }
              if (r5 === r19) { block = 454; continue; }
              if (r4 === r19) { block = 361; continue; }
              if (r3 === r5) { block = 352; continue; }
              if (r3 === r4) { block = 329; continue; }
              r19 = r1[2];
              r19[3] = r0;
              r19 = r19[3];
              r19 = r19.path;
              if (typeof r19 === "string") { block = 161; continue; }
              r19 = r1[2];
              r19 = r19[1];
              r21 = r19.path;
              block = 174; continue;
            case 161:
              handler = 932;
              r19 = r1[2];
              r19 = r19[3];
              r21 = r19.path;
            case 174:
              handler = 932;
              r19 = {path: null, created: null, overwritten: null, bytes: null, format: null};
              r20 = r1[2];
              r19.path = r21;
              r21 = r20[3];
              r21 = r21.created;
              r21 = r21 === r15;
              r19.created = r21;
              r21 = r20[3];
              r21 = r21.overwritten;
              r21 = r21 === r15;
              r19.overwritten = r21;
              r20 = r20[3];
              r20 = r20.bytes;
              r21 = 0;
              if (!(typeof r20 === "number")) { block = 260; continue; }
              r20 = r1[2];
              r20 = r20[3];
              r21 = r20.bytes;
            case 260:
              handler = 932;
              r20 = r1[2];
              r19.bytes = r21;
              r20 = r20[3];
              r20 = r20.format;
              r21 = r8;
              if (!(r20 === r9)) { block = 288; continue; }
              r21 = r9;
            case 288:
              handler = 932;
              r20 = {kind: "ok", response: null};
              r19.format = r21;
              r20.response = r19;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 329:
              handler = 932;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 352:
              handler = 932;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 361:
              handler = 932;
              if (r3 === r5) { block = 445; continue; }
              if (r3 === r4) { block = 422; continue; }
              r19 = r1[2];
              r19[2] = r0;
              r21 = r19[0];
              r20 = r21.unwrap;
              r19 = r19[2];
              r20 = Reflect.apply(r20, r21, [r19]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 422:
              handler = 932;
              r1[5] = r18;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 445:
              handler = 932;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 454:
              handler = 932;
              r19 = r1[2];
              r20 = r1[4];
              r6 = r20;
              r1[5] = r18;
              r19[6] = r20;
              r21 = r19[6];
              r20 = r13;
              if (!(typeof r21 === "object")) { block = 537; continue; }
              r21 = r19[6];
              r20 = r13;
              if (r21 === r11) { block = 537; continue; }
              r19 = r19[6];
              r19 = r10 in r19;
              r20 = r13;
              if (!r19) { block = 537; continue; }
              r19 = r1[2];
              r21 = H.globalValue("String");
              r19 = r19[6];
              r19 = r19.code;
              r20 = Reflect.apply(r21, r16, [r19]);
            case 537:
              handler = 932;
              r19 = r1[2];
              r19[4] = r20;
              r21 = r19[6];
              r20 = r13;
              if (!(typeof r21 === "object")) { block = 609; continue; }
              r21 = r19[6];
              r20 = r13;
              if (r21 === r11) { block = 609; continue; }
              r19 = r19[6];
              r19 = r12 in r19;
              r20 = r13;
              if (!r19) { block = 609; continue; }
              r19 = r1[2];
              r21 = H.globalValue("String");
              r19 = r19[6];
              r19 = r19.message;
              r20 = Reflect.apply(r21, r16, [r19]);
            case 609:
              handler = 932;
              r19 = r1[2];
              r19[5] = r20;
              r20 = r19[4];
              if (r20 === r13) { block = 683; continue; }
              r20 = r1[3];
              r21 = {kind: "failed", code: null, message: null};
              r22 = r20[7];
              r20 = r19[4];
              r20 = Reflect.apply(r22, r16, [r20]);
              r21.code = r20;
              r20 = r19[5];
              r21.message = r20;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r20 = {value: null, done: true};
              r20.value = r21;
              return r20;
            case 683:
              handler = 932;
              r20 = {kind: "failed", code: "offline", message: null};
              r19 = r19[5];
              r20.message = r19;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r20;
              return r19;
            case 720:
              handler = 932;
              if (r3 === r5) { block = 923; continue; }
              if (r3 === r4) { block = 904; continue; }
              r1[3] = r17;
              r19 = H.scope(null);
              r1[2] = r19;
              r22 = r1[0];
              r19[0] = r22;
              r25 = r1[1];
              r19[1] = r25;
              r19[2] = r16;
              r19[3] = r16;
              r19[4] = r16;
              r19[5] = r16;
              r1[5] = r5;
              r21 = r22.request;
              r20 = r22.base;
              r23 = r17[0];
              r19 = r17[1];
              r19 = r19[2];
              r19 = Reflect.apply(r23, r16, [r19]);
              r19 = r19.PATH;
              r19 = r19.sessionWriteBody;
              r20 = Reflect.apply(r20, r22, [r19]);
              r19 = {method: "POST", headers: null, body: null};
              r23 = r22.headers;
              r23 = Reflect.apply(r23, r22, [r15]);
              r19.headers = r23;
              r24 = H.globalValue("JSON");
              r23 = r24.stringify;
              r23 = Reflect.apply(r23, r24, [r25]);
              r19.body = r23;
              r20 = Reflect.apply(r21, r22, [r20, r19]);
              r1[6] = r4;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r19 = {value: null, done: false};
              r19.value = r20;
              return r19;
            case 904:
              handler = 932;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r19 = {value: null, done: true};
              r19.value = r0;
              return r19;
            case 923:
              handler = 932;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 932:
              handler = -1;
              r19 = caught;
              r6 = r19;
              r1[4] = r19;
              r19 = r1[5];
              if (r18 === r19) { block = 958; continue; }
              r1[6] = r5;
              block = 75; continue;
            case 958:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 967:
              handler = -1;
              if (r3 === r5) { block = 999; continue; }
              if (r3 === r4) { block = 987; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 987:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 999:
              handler = -1;
              throw r0;
            case 1001:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r27 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r27);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32865 · ?anon_0_
  function make32865(env) {
    return H.capture(function fn32865(arg1, arg2, arg3, arg4, arg5, arg6) {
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
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 515; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 478; continue; }
              handler = 467;
              r2 = r4;
              r1[10] = r4;
              r7 = r1[9];
              r5 = 0;
              if (r5 === r7) { block = 313; continue; }
              r5 = 1;
              if (r5 === r7) { block = 196; continue; }
              if (r3 === r5) { block = 187; continue; }
              if (r3 === r4) { block = 168; continue; }
              r7 = r1[7];
              r7[7] = r0;
              r7 = r7[7];
              r8 = r7.kind;
              r7 = "ok";
              if (!(r8 === r7)) { block = 141; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r11 = r8[15];
              r10 = r7[1];
              r9 = r7[2];
              r7 = r7[7];
              r8 = r7.response;
              r7 = void 0;
              r7 = Reflect.apply(r11, r7, [r10, r9, r8]);
            case 141:
              handler = 467;
              r7 = r1[7];
              r8 = r7[7];
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 168:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 187:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 196:
              handler = 467;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 285; continue; }
              r7 = r1[7];
              r8 = r1[8];
              r10 = r8[8];
              r9 = r7[0];
              r15 = r8[6];
              r20 = r7[1];
              r19 = r7[4];
              r18 = r7[3];
              r17 = r7[5];
              r16 = r7[6];
              r8 = void 0;
              r21 = void 0;
              r7 = Reflect.apply(r15, r21, [r20, r19, r18, r17, r16]);
              r7 = Reflect.apply(r10, r8, [r9, r7]);
              r1[9] = r4;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 285:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 304:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 313:
              handler = 467;
              r5 = 1;
              if (r3 === r5) { block = 458; continue; }
              if (r3 === r4) { block = 439; continue; }
              r7 = env.p;
              r1[8] = r7;
              r8 = H.scope(null);
              r1[7] = r8;
              r7 = void 0;
              r8[6] = r7;
              r9 = r1[0];
              r8[0] = r9;
              r9 = r1[1];
              r8[1] = r9;
              r9 = r1[2];
              r8[2] = r9;
              r9 = r1[3];
              r8[3] = r9;
              r9 = r1[4];
              r8[4] = r9;
              r9 = r1[5];
              r8[5] = r9;
              r9 = r1[6];
              if (!(r9 === r7)) { block = 408; continue; }
              r9 = false;
            case 408:
              handler = 467;
              r8[6] = r9;
              r8[7] = r7;
              r1[9] = r5;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r5 = {value: void 0, done: false};
              return r5;
            case 439:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 458:
              handler = 467;
              r2 = r6;
              r1[10] = r6;
              throw r0;
            case 467:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[10] = r6;
              throw r5;
            case 478:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 513; continue; }
              if (r3 === r4) { block = 501; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 501:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 513:
              handler = -1;
              throw r0;
            case 515:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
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

  return make1990(void 0);
};
