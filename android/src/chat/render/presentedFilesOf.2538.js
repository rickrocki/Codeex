// Metro 2538 · presentedFilesOf
module.exports = function(H) {
  // F2539
  function make2539(env) {
    return H.capture(function module2538(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = make17324(void 0);
      const fn_presentedFilesOf = make17325(scope);
      scope[1] = fn_presentedFilesOf;
      const fn_foldPresented = make17326(void 0);
      scope[2] = fn_foldPresented;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.foldPresented = fn_foldPresented;
      exports.mergePresented = make17329(scope);
      exports.presentedByTurn = make17328(scope);
      exports.presentedFilesOf = fn_presentedFilesOf;
      exports.presentedForTurn = make17327(void 0);
      exports.presentedFromMessages = make17330(scope);
      exports.withPresentedFiles = make17331(scope);
      const global_WeakMap = H.globalValue("WeakMap");
      const value2 = Reflect.construct(global_WeakMap, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[3] = value3;
      return void 0;
    }, env);
  }

  // F17324 · presentedFileOf
  function make17324(env) {
    return H.capture(function presentedFileOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r9 = arg1;
            if (!(typeof r9 === "object")) { block = 445; continue; }
            r1 = null;
            if (r9 === r1) { block = 445; continue; }
            r3 = globalThis;
            r5 = H.globalValue("Array");
            r4 = r5.isArray;
            r4 = Reflect.apply(r4, r5, [r9]);
            if (r4) { block = 445; continue; }
            r4 = r9.path;
            if (!(typeof r4 === "string")) { block = 441; continue; }
            r5 = r9.path;
            r4 = r5.trim;
            r4 = Reflect.apply(r4, r5, []);
            r8 = "";
            if (r4 === r8) { block = 441; continue; }
            r4 = r9.size;
            r1 = void 0;
            r7 = void 0;
            if (!(typeof r4 === "number")) { block = 147; continue; }
            r6 = H.globalValue("Number");
            r5 = r6.isInteger;
            r4 = r9.size;
            r4 = Reflect.apply(r5, r6, [r4]);
            r7 = void 0;
            if (!r4) { block = 147; continue; }
            r4 = r9.size;
            r0 = 0;
            r2 = r4 >= r0;
            r7 = void 0;
            if (!r2) { block = 147; continue; }
            r7 = r9.size;
          case 147:
            r4 = r9.mtime;
            r6 = void 0;
            if (!(typeof r4 === "number")) { block = 214; continue; }
            r10 = H.globalValue("Number");
            r5 = r10.isInteger;
            r4 = r9.mtime;
            r4 = Reflect.apply(r5, r10, [r4]);
            r6 = void 0;
            if (!r4) { block = 214; continue; }
            r4 = r9.mtime;
            r0 = 0;
            r2 = r4 > r0;
            r6 = void 0;
            if (!r2) { block = 214; continue; }
            r6 = r9.mtime;
          case 214:
            r4 = r9.duration;
            r5 = void 0;
            if (!(typeof r4 === "number")) { block = 277; continue; }
            r10 = H.globalValue("Number");
            r4 = r10.isInteger;
            r3 = r9.duration;
            r3 = Reflect.apply(r4, r10, [r3]);
            r5 = void 0;
            if (!r3) { block = 277; continue; }
            r3 = r9.duration;
            r0 = 0;
            r2 = r3 > r0;
            r5 = void 0;
            if (!r2) { block = 277; continue; }
            r5 = r9.duration;
          case 277:
            r3 = {path: null};
            r4 = r9.path;
            r3.path = r4;
            r4 = r9.description;
            if (!(typeof r4 === "string")) { block = 323; continue; }
            r10 = r9.description;
            r4 = r10.trim;
            r4 = Reflect.apply(r4, r10, []);
            if (!(r4 === r8)) { block = 327; continue; }
          case 323:
            r4 = {};
            block = 345; continue;
          case 327:
            r8 = {description: null};
            r9 = r9.description;
            r8.description = r9;
            r4 = r8;
          case 345:
            r12 = r3;
            r11 = r4;
            r4 = H.spread(r12, r11);
            if (r7 === r1) { block = 371; continue; }
            r4 = {size: null};
            r4.size = r7;
            block = 373; continue;
          case 371:
            r4 = {};
          case 373:
            r12 = r3;
            r11 = r4;
            r4 = H.spread(r12, r11);
            if (r6 === r1) { block = 399; continue; }
            r4 = {mtime: null};
            r4.mtime = r6;
            block = 401; continue;
          case 399:
            r4 = {};
          case 401:
            r12 = r3;
            r11 = r4;
            r4 = H.spread(r12, r11);
            if (r5 === r1) { block = 427; continue; }
            r4 = {duration: null};
            r4.duration = r5;
            block = 429; continue;
          case 427:
            r4 = {};
          case 429:
            r12 = r3;
            r11 = r4;
            r4 = H.spread(r12, r11);
            return r3;
          case 441:
            r1 = void 0;
            return r1;
          case 445:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F17325 · presentedFilesOf
  function make17325(env) {
    return H.capture(function presentedFilesOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r1 = arg1;
              r0 = void 0;
              r6 = void 0;
              if (!(typeof r1 === "object")) { block = 314; continue; }
              r3 = null;
              if (r1 === r3) { block = 314; continue; }
              r4 = r1.type;
              r2 = "deliverables/presented";
              if (!(r4 === r2)) { block = 312; continue; }
              r2 = r1.data;
              if (!(typeof r2 === "object")) { block = 310; continue; }
              r2 = r1.data;
              if (r2 === r3) { block = 310; continue; }
              r4 = r1.data;
              r1 = r4.turn;
              if (!(typeof r1 === "number")) { block = 308; continue; }
              r1 = globalThis;
              r5 = H.globalValue("Number");
              r3 = r5.isFinite;
              r2 = r4.turn;
              r2 = Reflect.apply(r3, r5, [r2]);
              if (!r2) { block = 308; continue; }
              r5 = H.globalValue("Array");
              r3 = r5.isArray;
              r2 = r4.files;
              r2 = Reflect.apply(r3, r5, [r2]);
              if (r2) { block = 144; continue; }
              return r0;
            case 144:
              handler = -1;
              r3 = [];
              r1 = H.globalValue("Set");
              r2 = void 0;
              r12 = r2;
              r1 = Reflect.construct(r1, []);
              r5 = H.isObject(r1) ? r1 : r2;
              r8 = r4.files;
              r1 = r8;
              r2 = H.begin(r1);
            case 181:
              handler = -1;
              r8 = r1;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r8 = r2;
              if (r8 === r0) { block = 271; continue; }
              handler = 264;
              r8 = r7[0];
              r8 = Reflect.apply(r8, r0, [r9]);
              r6 = r8;
              if (r8 === r0) { block = 262; continue; }
              r9 = r5.has;
              r8 = r6;
              r8 = r8.path;
              r8 = Reflect.apply(r9, r5, [r8]);
              if (r8) { block = 262; continue; }
              r10 = r5.add;
              r9 = r6;
              r8 = r9.path;
              r8 = Reflect.apply(r10, r5, [r8]);
              r8 = r3.push;
              r8 = Reflect.apply(r8, r3, [r9]);
              block = 181; continue;
            case 262:
              handler = 264;
              block = 181; continue;
            case 264:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 271:
              handler = -1;
              r5 = r3.length;
              r2 = 0;
              r1 = void 0;
              if (r5 === r2) { block = 306; continue; }
              r2 = {turn: null, files: null};
              r4 = r4.turn;
              r2.turn = r4;
              r2.files = r3;
              r1 = r2;
            case 306:
              handler = -1;
              return r1;
            case 308:
              handler = -1;
              return r0;
            case 310:
              handler = -1;
              return r0;
            case 312:
              handler = -1;
              return r0;
            case 314:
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

  // F17326 · foldPresented
  function make17326(env) {
    return H.capture(function foldPresented(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r4 = arg1;
              r3 = arg2;
              r0 = r4.get;
              r6 = Reflect.apply(r0, r4, [r3]);
              r0 = null;
              if (!(r6 == r0)) { block = 26; continue; }
              r6 = [];
            case 26:
              handler = -1;
              r1 = H.scope(env);
              r0 = arg3;
              r2 = [];
              r9 = 0;
              r11 = r2;
              r10 = r6;
              r5 = H.append(r11, r10, r9);
              r1[0] = r2;
              r6 = make27780(r1);
              r5 = r0;
              r1 = H.begin(r5);
              r0 = void 0;
            case 65:
              handler = -1;
              r7 = r5;
              step = H.next(r1); if (step) { r7 = step.value; } else { r1 = r7 = void 0; };
              r8 = r1;
              if (r8 === r0) { block = 93; continue; }
              handler = 86;
              r7 = Reflect.apply(r6, r0, [r7]);
              block = 65; continue;
            case 86:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 93:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Map");
              r1 = void 0;
              r12 = r1;
              r11 = r4;
              r0 = Reflect.construct(r0, [r11]);
              r0 = H.isObject(r0) ? r0 : r1;
              r1 = r0.set;
              r1 = Reflect.apply(r1, r0, [r3, r2]);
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

  // F17327 · presentedForTurn
  function make17327(env) {
    return H.capture(function presentedForTurn(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg2;
      r1 = null;
      if (!(r4 === r1)) {
        r0 = void 0;
        if (!(r4 === r0)) {
          r3 = arg1;
          r2 = r3.get;
          r2 = Reflect.apply(r2, r3, [r4]);
          if (!(!(r2 == r1))) {
            r2 = [];
          }
          return r2;
        }
      }
      r2 = [];
      return r2;
    }, env);
  }

  // F17328 · presentedByTurn
  function make17328(env) {
    return H.capture(function presentedByTurn(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = env;
              r4 = void 0;
              r0 = void 0;
              r5 = void 0;
              r1 = globalThis;
              r2 = H.globalValue("Map");
              r3 = void 0;
              r14 = r3;
              r2 = Reflect.construct(r2, []);
              r0 = H.isObject(r2) ? r2 : r3;
              r2 = arg1;
              r3 = H.begin(r2);
            case 38:
              handler = -1;
              r7 = r2;
              step = H.next(r3); if (step) { r8 = step.value; } else { r3 = r8 = void 0; };
              r7 = r3;
              if (r7 === r4) { block = 107; continue; }
              handler = 100;
              r7 = r6[1];
              r7 = Reflect.apply(r7, r4, [r8]);
              r5 = r7;
              if (r7 === r4) { block = 98; continue; }
              r10 = r6[2];
              r9 = r0;
              r7 = r5;
              r8 = r7.turn;
              r7 = r7.files;
              r0 = Reflect.apply(r10, r4, [r9, r8, r7]);
              block = 38; continue;
            case 98:
              handler = 100;
              block = 38; continue;
            case 100:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 107:
              handler = -1;
              r2 = H.globalValue("Map");
              r13 = r0;
              r1 = void 0;
              r14 = r1;
              r0 = Reflect.construct(r2, [r13]);
              r0 = H.isObject(r0) ? r0 : r1;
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

  // F17329 · mergePresented
  function make17329(env) {
    return H.capture(function mergePresented(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r7 = env;
              r0 = arg1;
              r8 = arg2;
              r4 = void 0;
              r1 = void 0;
              r6 = void 0;
              r5 = void 0;
              r3 = r8.size;
              r2 = 0;
              if (r3 === r2) { block = 155; continue; }
              r1 = r0;
              r2 = r8;
              r3 = H.begin(r2);
            case 40:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r4) { block = 153; continue; }
              handler = 146;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r4;
              r10 = void 0;
              if (r9) { block = 82; continue; }
              r10 = r12;
            case 82:
              handler = 146;
              r6 = r10;
              r10 = void 0;
              if (r9) { block = 115; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r4;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 115; continue; }
              r10 = r12;
              r9 = r11;
            case 115:
              handler = 146;
              r5 = r10;
              if (r9) { block = 124; continue; }
              H.close(r8, false);
            case 124:
              handler = 146;
              r11 = r7[2];
              r10 = r1;
              r9 = r6;
              r8 = r5;
              r1 = Reflect.apply(r11, r4, [r10, r9, r8]);
              block = 40; continue;
            case 146:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 153:
              handler = -1;
              return r1;
            case 155:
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

  // F17330 · presentedFromMessages
  function make17330(env) {
    return H.capture(function presentedFromMessages(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r3 = void 0;
              r0 = void 0;
              r4 = void 0;
              r1 = globalThis;
              r1 = H.globalValue("Map");
              r2 = void 0;
              r13 = r2;
              r1 = Reflect.construct(r1, []);
              r0 = H.isObject(r1) ? r1 : r2;
              r1 = arg1;
              r2 = H.begin(r1);
            case 38:
              handler = -1;
              r6 = r1;
              step = H.next(r2); if (step) { r6 = step.value; } else { r2 = r6 = void 0; };
              r7 = r2;
              if (r7 === r3) { block = 116; continue; }
              handler = 109;
              r4 = r6;
              r6 = r6.turn;
              if (r6 === r3) { block = 107; continue; }
              r6 = r4;
              r6 = r6.presentedFiles;
              if (r6 === r3) { block = 107; continue; }
              r9 = r5[2];
              r8 = r0;
              r6 = r4;
              r7 = r6.turn;
              r6 = r6.presentedFiles;
              r0 = Reflect.apply(r9, r3, [r8, r7, r6]);
              block = 38; continue;
            case 107:
              handler = 109;
              block = 38; continue;
            case 109:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 116:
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

  // F17331 · withPresentedFiles
  function make17331(env) {
    return H.capture(function withPresentedFiles(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = H.scope(env);
      r2 = arg1;
      r4 = arg2;
      r3[0] = r4;
      r4 = r4.size;
      r0 = 0;
      if (!(r4 === r0)) {
        r1 = false;
        r3[1] = r1;
        r5 = r2.map;
        r4 = make27781(r3);
        r4 = Reflect.apply(r5, r2, [r4]);
        r1 = r3[1];
        r3 = r2;
        if (r1) {
          r3 = r4;
        }
        return r3;
      }
      return r2;
    }, env);
  }

  // F27780 · _loop
  function make27780(env) {
    return H.capture(function _loop(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = H.scope(null);
      r4 = arg1;
      r2[0] = r4;
      r3 = env;
      r3 = r3[0];
      r5 = r3.findIndex;
      r2 = make34465(r2);
      r2 = Reflect.apply(r5, r3, [r2]);
      r0 = 0;
      if (!(r2 < r0)) {
        r3[r2] = r4;
      } else {
        r2 = r3.push;
        r2 = Reflect.apply(r2, r3, [r4]);
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F27781
  function make27781(env) {
    return H.capture(function fn27781(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = r3.role;
            r4 = "assistant";
            if (!(r5 === r4)) { block = 218; continue; }
            r4 = r3.turn;
            r2 = void 0;
            if (r4 === r2) { block = 218; continue; }
            r4 = r3.presentedFiles;
            if (r4 === r2) { block = 63; continue; }
            r4 = r3.presentedFiles;
            r4 = r4.length;
            r0 = 0;
            if (r4 > r0) { block = 216; continue; }
          case 63:
            r4 = env;
            r7 = r4[0];
            r6 = r7.get;
            r5 = r3.turn;
            r9 = Reflect.apply(r6, r7, [r5]);
            if (r9 === r2) { block = 214; continue; }
            r5 = r9.length;
            r0 = 0;
            if (r5 === r0) { block = 214; continue; }
            r1 = true;
            r4[1] = r1;
            r4 = env.p;
            r8 = r4[3];
            r4 = r8.get;
            r4 = Reflect.apply(r4, r8, [r3]);
            r1 = null;
            r1 = r4 == r1;
            r5 = void 0;
            if (r1) { block = 143; continue; }
            r5 = r4.files;
          case 143:
            if (r5 === r9) { block = 207; continue; }
            r5 = {};
            r11 = r5;
            r10 = r3;
            r6 = H.spread(r11, r10);
            r7 = r9.map;
            r6 = make34466(r2);
            r6 = Reflect.apply(r7, r9, [r6]);
            H.own(r5, "presentedFiles", r6);
            r7 = r8.set;
            r6 = {files: null, value: null};
            r6.files = r9;
            r6.value = r5;
            r6 = Reflect.apply(r7, r8, [r3, r6]);
            return r5;
          case 207:
            r4 = r4.value;
            return r4;
          case 214:
            return r3;
          case 216:
            return r3;
          case 218:
            return r3;
        }
      }
    }, env);
  }

  // F34465
  function make34465(env) {
    return H.capture(function fn34465(arg1) {
      const get_path = arg1.path;
      const value = env[0];
      const get_path2 = value.path;
      return get_path === get_path2;
    }, env);
  }

  // F34466
  function make34466(env) {
    return H.capture(function fn34466(arg1) {
      const value = {};
      H.spread(value, arg1);
      return value;
    }, env);
  }

  return make2539(void 0);
};
