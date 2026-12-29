// Metro 605 · clearDiagnosticRing
module.exports = function(H) {
  // F606
  function make606(env) {
    return H.capture(function module605(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make5818(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.clearDiagnosticRing = make5821(scope);
      exports.noteDiagnosticError = make5819(scope);
      exports.readDiagnosticRing = make5820(scope);
      const value2 = [];
      scope[2] = value2;
      return void 0;
    }, env);
  }

  // F5818 · extract
  function make5818(env) {
    return H.capture(function extract(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = globalThis;
            r2 = H.globalValue("Error");
            r0 = r3 instanceof r2;
            if (r0) { block = 126; continue; }
            if (typeof r3 === "string") { block = 110; continue; }
            if (!r3) { block = 37; continue; }
            if (typeof r3 === "object") { block = 49; continue; }
          case 37:
            r2 = {message: "", stack: ""};
            return r2;
          case 49:
            r2 = r3.message;
            r4 = "";
            r5 = r4;
            if (!(typeof r2 === "string")) { block = 74; continue; }
            r5 = r3.message;
          case 74:
            r2 = {message: null, stack: null};
            r2.message = r5;
            r5 = r3.stack;
            if (!(typeof r5 === "string")) { block = 104; continue; }
            r4 = r3.stack;
          case 104:
            r2.stack = r4;
            return r2;
          case 110:
            r2 = {message: null, stack: ""};
            r2.message = r3;
            return r2;
          case 126:
            r2 = r3.message;
            if (r2) { block = 147; continue; }
            r1 = H.globalValue("String");
            r0 = void 0;
            r2 = Reflect.apply(r1, r0, [r3]);
          case 147:
            r1 = {message: null, stack: null};
            r1.message = r2;
            r4 = r3.stack;
            r2 = "";
            if (!(typeof r4 === "string")) { block = 181; continue; }
            r2 = r3.stack;
          case 181:
            r1.stack = r2;
            return r1;
        }
      }
    }, env);
  }

  // F5819 · noteDiagnosticError
  function make5819(env) {
    return H.capture(function noteDiagnosticError(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = arguments[1];
              r0 = void 0;
              if (!(r8 === r0)) { block = 11; continue; }
              r8 = false;
            case 11:
              handler = -1;
              r5 = void 0;
              r9 = void 0;
              r3 = void 0;
              r4 = void 0;
              handler = 279;
              r2 = env;
              r6 = arg1;
              r1 = r2[3];
              r7 = Reflect.apply(r1, r0, [r6]);
              r5 = r7;
              r6 = r2[0];
              r1 = r2[1];
              r10 = r1[0];
              r10 = Reflect.apply(r6, r0, [r10]);
              r11 = r10.trimText;
              r10 = r7.message;
              r7 = r1[0];
              r7 = Reflect.apply(r6, r0, [r7]);
              r7 = r7.DIAGNOSTIC_MESSAGE_MAX;
              r10 = Reflect.apply(r11, r0, [r10, r7]);
              r9 = r10;
              r7 = r10.trim;
              r7 = Reflect.apply(r7, r10, []);
              r10 = r7.length;
              r7 = 0;
              if (r10 === r7) { block = 277; continue; }
              r7 = {at: null, message: null};
              r10 = globalThis;
              r11 = H.globalValue("Date");
              r10 = r11.now;
              r10 = Reflect.apply(r10, r11, []);
              r7.at = r10;
              r7.message = r9;
              if (r8) { block = 150; continue; }
              r8 = {};
              block = 160; continue;
            case 150:
              handler = 279;
              r8 = {fatal: true};
            case 160:
              handler = 279;
              r14 = r7;
              r13 = r8;
              r8 = H.spread(r14, r13);
              r3 = r7;
              r7 = r1[0];
              r7 = Reflect.apply(r6, r0, [r7]);
              r8 = r7.trimText;
              r7 = r5.stack;
              r5 = r1[0];
              r5 = Reflect.apply(r6, r0, [r5]);
              r5 = r5.DIAGNOSTIC_STACK_MAX;
              r5 = Reflect.apply(r8, r0, [r7, r5]);
              r4 = r5;
              if (!r5) { block = 230; continue; }
              r5 = r3;
              r5.stack = r4;
            case 230:
              handler = 279;
              r4 = r1[0];
              r4 = Reflect.apply(r6, r0, [r4]);
              r5 = r4.pushRing;
              r4 = r2[2];
              r1 = r1[0];
              r1 = Reflect.apply(r6, r0, [r1]);
              r1 = r1.DIAGNOSTIC_RING_MAX;
              r1 = Reflect.apply(r5, r0, [r4, r3, r1]);
              r2[2] = r1;
              block = 281; continue;
            case 277:
              handler = -1;
              return r0;
            case 279:
              handler = -1;
              r1 = caught;
            case 281:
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

  // F5820 · readDiagnosticRing
  function make5820(env) {
    return H.capture(function readDiagnosticRing() {
      const value = env[2];
      const get_slice = value.slice;
      const value2 = Reflect.apply(get_slice, value, []);
      const get_reverse = value2.reverse;
      return Reflect.apply(get_reverse, value2, []);
    }, env);
  }

  // F5821 · clearDiagnosticRing
  function make5821(env) {
    return H.capture(function clearDiagnosticRing() {
      const value = [];
      env[2] = value;
      return void 0;
    }, env);
  }

  return make606(void 0);
};
