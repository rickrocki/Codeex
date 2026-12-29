// Metro 134 · SyntheticError
module.exports = function(H) {
  // F135
  function make135(env) {
    return H.capture(function module134(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = H.scope(env);
      r3 = global;
      r5[0] = r3;
      r3 = metroRequire;
      r5[1] = r3;
      r4 = exports;
      r3 = dependencies;
      r5[2] = r3;
      r3 = make4134(r5);
      r5[7] = r3;
      r3 = make4135(r5);
      r5[9] = r3;
      r3 = make4137(r5);
      r5[11] = r3;
      r3 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r4, r7, r6]);
      r2 = void 0;
      r4.SyntheticError = r2;
      r4.default = r2;
      r6 = H.globalValue("Error");
      r6 = H.derived(make4139(r5), r6); r3 = r6.prototype;
      r5[12] = r6;
      r5[3] = r6;
      r4.SyntheticError = r6;
      r1 = false;
      r5[5] = r1;
      r3 = "RN$ErrorExtraDataKey";
      r5[6] = r3;
      r0 = 0;
      r5[8] = r0;
      r5[10] = r1;
      r3 = {decoratedExtraDataKey: "RN$ErrorExtraDataKey", handleException: null, installConsoleErrorReporter: null, SyntheticError: null, unstable_setExceptionDecorator: null};
      r7 = make4136(r5);
      r3.handleException = r7;
      r7 = make4138(r5);
      r3.installConsoleErrorReporter = r7;
      r3.SyntheticError = r6;
      r5 = make4133(r5);
      r3.unstable_setExceptionDecorator = r5;
      r4.default = r3;
      return r2;
    }, env);
  }

  // F4133 · unstable_setExceptionDecorator
  function make4133(env) {
    return H.capture(function unstable_setExceptionDecorator(arg1) {
      "use strict";
      env[4] = arg1;
      return void 0;
    }, env);
  }

  // F4134 · preprocessException
  function make4134(env) {
    return H.capture(function preprocessException(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r0 = arg1;
              r1 = r3[4];
              if (!r1) { block = 65; continue; }
              r1 = r3[5];
              if (r1) { block = 65; continue; }
              r1 = true;
              r3[5] = r1;
              handler = 45;
              r2 = r3[4];
              r1 = void 0;
              r1 = Reflect.apply(r2, r1, [r0]);
              handler = -1;
              r2 = false;
              r3[5] = r2;
              return r1;
            case 45:
              handler = 55;
              r1 = caught;
              handler = -1;
              r1 = false;
              r3[5] = r1;
              block = 65; continue;
            case 55:
              handler = -1;
              r1 = caught;
              r2 = false;
              r3[5] = r2;
              throw r1;
            case 65:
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

  // F4135 · reportException
  function make4135(env) {
    return H.capture(function reportException(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r9 = arg1;
            r8 = r4[1];
            r5 = r4[2];
            r6 = r5[0];
            r3 = void 0;
            r6 = Reflect.apply(r8, r3, [r6]);
            r7 = r6.default;
            r1 = null;
            r2 = r9 == r1;
            r6 = void 0;
            if (r2) { block = 47; continue; }
            r6 = r9.stack;
          case 47:
            r12 = Reflect.apply(r7, r3, [r6]);
            r2 = r4[8];
            r0 = H.inc(r2);
            r4[8] = r0;
            r13 = r9.message;
            if (r13) { block = 75; continue; }
            r13 = "";
          case 75:
            r6 = r9.componentStack;
            r7 = r13;
            if (r6 == r1) { block = 122; continue; }
            r11 = r9.componentStack;
            r6 = globalThis;
            r6 = H.globalValue("HermesInternal");
            r10 = r6.concat;
            r6 = "\n\nThis error is located at:";
            r6 = Reflect.apply(r10, r6, [r11]);
            r7 = r13 + r6;
          case 122:
            r6 = r9.name;
            r2 = r6 == r1;
            r14 = "";
            r6 = r14;
            if (r2) { block = 183; continue; }
            r10 = r9.name;
            r6 = r14;
            if (r10 === r6) { block = 183; continue; }
            r15 = r9.name;
            r10 = globalThis;
            r10 = H.globalValue("HermesInternal");
            r11 = r10.concat;
            r10 = ": ";
            r6 = Reflect.apply(r11, r14, [r15, r10]);
          case 183:
            r10 = r7.startsWith;
            r10 = Reflect.apply(r10, r7, [r6]);
            r15 = r7;
            if (r10) { block = 203; continue; }
            r15 = r6 + r7;
          case 203:
            r11 = {};
            r6 = r4[6];
            r16 = r9[r6];
            r17 = r11;
            r6 = H.spread(r17, r16);
            r6 = r9.jsEngine;
            H.own(r11, "jsEngine", r6);
            r6 = r9.stack;
            H.own(r11, "rawStack", r6);
            r6 = r9.cause;
            if (r6 == r1) { block = 324; continue; }
            r6 = r9.cause;
            if (!(typeof r6 === "object")) { block = 324; continue; }
            r6 = r9.cause;
            r6 = r6.stackSymbols;
            r11.stackSymbols = r6;
            r6 = r9.cause;
            r6 = r6.stackReturnAddresses;
            r11.stackReturnAddresses = r6;
            r6 = r9.cause;
            r6 = r6.stackElements;
            r11.stackElements = r6;
          case 324:
            r10 = r4[7];
            r6 = {message: null, originalMessage: null, name: null, componentStack: null, stack: null, id: null, isFatal: null, extraData: null};
            r6.message = r15;
            r7 = null;
            if (r15 === r13) { block = 347; continue; }
            r7 = r13;
          case 347:
            r6.originalMessage = r7;
            r7 = r9.name;
            r2 = r7 == r1;
            r7 = null;
            if (r2) { block = 381; continue; }
            r13 = r9.name;
            r7 = null;
            if (r13 === r14) { block = 381; continue; }
            r7 = r9.name;
          case 381:
            r6.name = r7;
            r7 = r9.componentStack;
            r13 = null;
            if (!(typeof r7 === "string")) { block = 407; continue; }
            r13 = r9.componentStack;
          case 407:
            r7 = arg2;
            r6.componentStack = r13;
            r6.stack = r12;
            r6.id = r0;
            r6.isFatal = r7;
            r6.extraData = r11;
            r0 = 0;
            r6 = Reflect.apply(r10, r0, [r6]);
            if (r7) { block = 453; continue; }
            r10 = r9.type;
            r9 = "warn";
            if (r10 === r9) { block = 528; continue; }
          case 453:
            r5 = r5[1];
            r5 = Reflect.apply(r8, r3, [r5]);
            r5 = r5.default;
            if (!r5) { block = 528; continue; }
            if (!r7) { block = 517; continue; }
            r7 = r4[0];
            r8 = r7.RN$hasHandledFatalException;
            r2 = r8 == r1;
            r4 = void 0;
            if (r2) { block = 498; continue; }
            r4 = Reflect.apply(r8, r7, []);
          case 498:
            if (r4) { block = 530; continue; }
            r4 = r7.RN$notifyOfFatalException;
            if (r4 == r1) { block = 517; continue; }
            r4 = Reflect.apply(r4, r7, []);
          case 517:
            r4 = r5.reportException;
            r4 = Reflect.apply(r4, r5, [r6]);
          case 528:
            return r3;
          case 530:
            return r3;
        }
      }
    }, env);
  }

  // F4136 · handleException
  function make4136(env) {
    return H.capture(function handleException(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg1;
              r4 = arg2;
              r3 = r2[0];
              r0 = r3.RN$handleException;
              if (!r0) { block = 40; continue; }
              r1 = r3.RN$handleException;
              r0 = true;
              r0 = Reflect.apply(r1, r3, [r5, r4, r0]);
              if (r0) { block = 112; continue; }
            case 40:
              handler = -1;
              r0 = globalThis;
              r0 = H.globalValue("Error");
              r0 = r5 instanceof r0;
              r3 = r5;
              if (r0) { block = 75; continue; }
              r1 = r2[3];
              r0 = void 0;
              r9 = void 0;
              r8 = r5;
              r3 = Reflect.construct(r1, [r8]);
            case 75:
              handler = 102;
              r0 = true;
              r2[10] = r0;
              r1 = r2[9];
              r0 = 0;
              r0 = Reflect.apply(r1, r0, [r3, r4, r0]);
              handler = -1;
              r0 = false;
              r2[10] = r0;
              block = 112; continue;
            case 102:
              handler = -1;
              r0 = caught;
              r1 = false;
              r2[10] = r1;
              throw r0;
            case 112:
              handler = -1;
              r0 = void 0;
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

  // F4137 · reactConsoleErrorHandler
  function make4137(env) {
    return H.capture(function reactConsoleErrorHandler() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = H.scope(null);
            r0 = 0;
            r14 = 0;
            r10 = H.rest(arguments, r14);
            r3 = void 0;
            r7[0] = r3;
            r5 = globalThis;
            r5 = H.globalValue("console");
            r5 = r5.reportErrorsAsExceptions;
            r2 = false;
            if (r5 === r2) { block = 261; continue; }
            r5 = env;
            r1 = r5[10];
            if (r1) { block = 259; continue; }
            r8 = r5[0];
            r9 = r8.RN$inExceptionHandler;
            r1 = null;
            r4 = r9 == r1;
            r6 = void 0;
            if (r4) { block = 81; continue; }
            r6 = Reflect.apply(r9, r8, []);
          case 81:
            if (r6) { block = 259; continue; }
            r6 = r10[0];
            r1 = r6 == r1;
            r9 = void 0;
            if (r1) { block = 106; continue; }
            r9 = r6.stack;
          case 106:
            if (r9) { block = 193; continue; }
            r11 = r5[1];
            r9 = r5[2];
            r9 = r9[2];
            r9 = Reflect.apply(r11, r3, [r9]);
            r9 = r9.default;
            r7[0] = r9;
            r9 = r10.map;
            r7 = make19410(r7);
            r10 = Reflect.apply(r9, r10, [r7]);
            r9 = r10.join;
            r7 = " ";
            r14 = Reflect.apply(r9, r10, [r7]);
            r7 = r5[3];
            r10 = void 0;
            r15 = void 0;
            r7 = Reflect.construct(r7, [r14]);
            r9 = "console.error";
            r7.name = r9;
            r6 = r7;
          case 193:
            r7 = r8.RN$handleException;
            if (!r7) { block = 218; continue; }
            r7 = r8.RN$handleException;
            r7 = Reflect.apply(r7, r8, [r6, r2, r2]);
            if (r7) { block = 257; continue; }
          case 218:
            r9 = r6.message;
            r8 = r9.startsWith;
            r7 = "Warning: ";
            r7 = Reflect.apply(r8, r9, [r7]);
            if (r7) { block = 255; continue; }
            r5 = r5[9];
            r2 = Reflect.apply(r5, r0, [r6, r2, r0]);
            block = 257; continue;
          case 255:
            return r3;
          case 257:
            return r3;
          case 259:
            return r3;
          case 261:
            return r3;
        }
      }
    }, env);
  }

  // F4138 · installConsoleErrorReporter
  function make4138(env) {
    return H.capture(function installConsoleErrorReporter() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = globalThis;
      r1 = H.globalValue("console");
      r1 = r1._errorOriginal;
      if (!(r1)) {
        r1 = env;
        r4 = H.globalValue("console");
        r3 = H.globalValue("console");
        r6 = r3.error;
        r5 = r6.bind;
        r3 = H.globalValue("console");
        r3 = Reflect.apply(r5, r6, [r3]);
        r4._errorOriginal = r3;
        r2 = H.globalValue("console");
        r1 = r1[11];
        r2.error = r1;
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4139 · SyntheticError
  function make4139(env) {
    return H.capture(function SyntheticError() {
      "use strict";
      const value = env[12];
      const value2 = H.proto(value);
      const get_target = new.target;
      const value3 = Reflect.construct(value2, arguments, get_target);
      H.own(value3, "name", "");
      return value3;
    }, env);
  }

  // F19410
  function make19410(env) {
    return H.capture(function fn19410(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3;
      if (!(typeof r1 === "string")) {
        r2 = env;
        r2 = r2[0];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  return make135(void 0);
};
