// Metro 634 · getLoggerConfig
module.exports = function(H) {
  // F635
  function make635(env) {
    return H.capture(function module634(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      r10 = H.scope(env);
      r4 = global;
      r10[0] = r4;
      r5 = exports;
      r4 = globalThis;
      r9 = H.globalValue("Object");
      r8 = r9.defineProperty;
      r7 = "__esModule";
      r6 = {value: true};
      r6 = Reflect.apply(r8, r9, [r5, r7, r6]);
      r2 = void 0;
      r5.ReanimatedLogLevel = r2;
      r5.getLoggerConfig = r2;
      r5.logger = r2;
      r5.updateLoggerConfig = r2;
      r6 = H.globalValue("HermesInternal");
      r9 = r6.concat;
      r8 = " for more details.";
      r7 = "https://docs.swmansion.com/react-native-reanimated/docs/debugging/logger-configuration";
      r6 = "If you don't want to see this message, you can disable the `strict` mode. Refer to:\n";
      r8 = Reflect.apply(r9, r6, [r7, r8]);
      r4 = H.globalValue("Set");
      r7 = void 0;
      r20 = r7;
      r4 = Reflect.construct(r4, []);
      r6 = {};
      r0 = 1;
      r6.warn = r0;
      r9 = "warn";
      r6[r0] = r9;
      r0 = 2;
      r6.error = r0;
      r9 = "error";
      r6[r0] = r9;
      r5.ReanimatedLogLevel = r6;
      r11 = [];
      r9 = {code: "(function logToConsole_Pnpm_loggerTs1(data){let[ReanimatedLogLevel]=this.__closure;switch(data.level){case ReanimatedLogLevel.warn:console.warn(data.message);break;case ReanimatedLogLevel.error:console.error(data.message);break;}})"};
      r11[0] = r9;
      r11[1] = r6;
      r9 = H.scope(env);
      r9[0] = r2;
      r14 = r11;
      r12 = H.begin(r14);
      r11 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r9[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r9 = make20302(r9);
      r12 = [];
      r12[0] = r13;
      r9.__closure = r12;
      r0 = 13335938024601.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r12 = {logFunction: null, level: null, strict: true};
      r12.logFunction = r9;
      r9 = r6.warn;
      r12.level = r9;
      r11 = [];
      r9 = {code: "(function getLoggerConfig_Pnpm_loggerTs2(){let[DEFAULT_LOGGER_CONFIG]=this.__closure;if(!global.__reanimatedLoggerConfig){global.__reanimatedLoggerConfig=DEFAULT_LOGGER_CONFIG;}return global.__reanimatedLoggerConfig;})"};
      r11[0] = r9;
      r11[1] = r12;
      r9 = H.scope(r10);
      r9[0] = r2;
      r15 = r11;
      r13 = H.begin(r15);
      r11 = r15;
      step = H.next(r13); if (step) { r14 = step.value; } else { r13 = r14 = void 0; };
      r11 = r13;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r14;
      }
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r13); if (step) { r15 = step.value; } else { r13 = r15 = void 0; };
        r16 = r13;
        r3 = r16 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r15;
          r1 = r3;
        }
      }
      r9[0] = r14;
      if (!(r1)) {
        H.close(r13, false);
      }
      r9 = make20303(r9);
      r13 = [];
      r13[0] = r14;
      r9.__closure = r13;
      r0 = 15696152097472.0;
      r9.__workletHash = r0;
      r9.__initData = r11;
      r5.getLoggerConfig = r9;
      r11 = [];
      r13 = {code: "(function updateLoggerConfig_Pnpm_loggerTs3(currentConfig,options,onLog){let[DEFAULT_LOGGER_CONFIG]=this.__closure;var _options$level,_options$strict;global.__reanimatedLoggerConfig={...currentConfig,level:(_options$level=options===null||options===void 0?void 0:options.level)!==null&&_options$level!==void 0?_options$level:DEFAULT_LOGGER_CONFIG.level,strict:(_options$strict=options===null||options===void 0?void 0:options.strict)!==null&&_options$strict!==void 0?_options$strict:DEFAULT_LOGGER_CONFIG.strict,onLog:onLog};})"};
      r11[0] = r13;
      r11[1] = r12;
      r10 = H.scope(r10);
      r10[0] = r2;
      r14 = r11;
      r12 = H.begin(r14);
      r11 = r14;
      step = H.next(r12); if (step) { r13 = step.value; } else { r12 = r13 = void 0; };
      r11 = r12;
      r1 = r11 === r2;
      r11 = void 0;
      if (!(r1)) {
        r11 = r13;
      }
      r13 = void 0;
      if (!(r1)) {
        step = H.next(r12); if (step) { r14 = step.value; } else { r12 = r14 = void 0; };
        r15 = r12;
        r3 = r15 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r14;
          r1 = r3;
        }
      }
      r10[0] = r13;
      if (!(r1)) {
        H.close(r12, false);
      }
      r10 = make20304(r10);
      r12 = [];
      r12[0] = r13;
      r10.__closure = r12;
      r0 = 4519816893551.0;
      r10.__workletHash = r0;
      r10.__initData = r11;
      r5.updateLoggerConfig = r10;
      r10 = [];
      r11 = {code: "(function handleLog_Pnpm_loggerTs4(level,message,options){let[getLoggerConfig,DOCS_REFERENCE,PREFIX]=this.__closure;var _config$onLog;const config=getLoggerConfig();if(options.strict&&!config.strict||level<config.level){return;}if(options.strict){message+=\"\\n\\n\"+DOCS_REFERENCE;}const data={level:level,message:PREFIX+\" \"+message};config.logFunction(data);(_config$onLog=config.onLog)===null||_config$onLog===void 0||_config$onLog.call(config,data);})"};
      r10[0] = r11;
      r10[1] = r9;
      r10[2] = r8;
      r8 = "[Reanimated]";
      r10[3] = r8;
      r8 = H.scope(env);
      r8[0] = r2;
      r8[1] = r2;
      r8[2] = r2;
      r15 = r10;
      r11 = H.begin(r15);
      r10 = r15;
      step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
      r10 = r11;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r14 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r13 = r11;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r8[0] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r15;
        step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r8[1] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r15 = step.value; } else { r11 = r15 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r15;
          r1 = r3;
        }
      }
      r8[2] = r12;
      if (!(r1)) {
        H.close(r11, false);
      }
      r8 = make20305(r8);
      r11 = [];
      r11[0] = r14;
      r11[1] = r13;
      r11[2] = r12;
      r8.__closure = r11;
      r0 = 4998284732367.0;
      r8.__workletHash = r0;
      r8.__initData = r10;
      r12 = [];
      r10 = {code: "(function warn_Pnpm_loggerTs5(message,options={}){let[handleLog,ReanimatedLogLevel]=this.__closure;handleLog(ReanimatedLogLevel.warn,message,options);})"};
      r12[0] = r10;
      r12[1] = r8;
      r12[2] = r6;
      r10 = H.scope(env);
      r10[0] = r2;
      r10[1] = r2;
      r13 = r12;
      r11 = H.begin(r13);
      r12 = r13;
      step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
      r12 = r11;
      r1 = r12 === r2;
      r12 = void 0;
      if (!(r1)) {
        r12 = r14;
      }
      r15 = void 0;
      if (!(r1)) {
        r14 = r13;
        step = H.next(r11); if (step) { r14 = step.value; } else { r11 = r14 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r14;
          r1 = r3;
        }
      }
      r10[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        step = H.next(r11); if (step) { r13 = step.value; } else { r11 = r13 = void 0; };
        r16 = r11;
        r3 = r16 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r13;
          r1 = r3;
        }
      }
      r10[1] = r14;
      if (!(r1)) {
        H.close(r11, false);
      }
      r7 = H.isObject(r4) ? r4 : r7;
      r11 = {code: "(function warnOnce_Pnpm_loggerTs6(message,level){let[getLoggerConfig,ReanimatedLogLevel,loggedMessages,handleLog]=this.__closure;var _Error$stack;if(getLoggerConfig().level>ReanimatedLogLevel.warn){return;}const frames=(_Error$stack=new Error().stack)===null||_Error$stack===void 0?void 0:_Error$stack.split('\\n').map(function(line){return line.trim();}).filter(function(line){return line.startsWith('at ')||line.includes('@');});const frame=Number.isInteger(level)&&level>=0?frames===null||frames===void 0?void 0:frames[level+1]:undefined;const key=JSON.stringify([message,frame!==null&&frame!==void 0?frame:null]);if(loggedMessages.has(key)){return;}loggedMessages.add(key);handleLog(ReanimatedLogLevel.warn,message,{});})"};
      r4 = {warn: null, warnOnce: null, error: null};
      r10 = make20306(r10);
      r13 = [];
      r13[0] = r15;
      r13[1] = r14;
      r10.__closure = r13;
      r0 = 1010345593005.0;
      r10.__workletHash = r0;
      r10.__initData = r12;
      r4.warn = r10;
      r10 = [];
      r10[0] = r11;
      r10[1] = r9;
      r10[2] = r6;
      r10[3] = r7;
      r10[4] = r8;
      r7 = H.scope(env);
      r7[0] = r2;
      r7[1] = r2;
      r7[2] = r2;
      r7[3] = r2;
      r11 = r10;
      r9 = H.begin(r11);
      r10 = r11;
      step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
      r10 = r9;
      r1 = r10 === r2;
      r10 = void 0;
      if (!(r1)) {
        r10 = r12;
      }
      r15 = void 0;
      if (!(r1)) {
        r12 = r11;
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r15 = void 0;
        r1 = r3;
        if (!(r3)) {
          r15 = r12;
          r1 = r3;
        }
      }
      r7[0] = r15;
      r14 = void 0;
      if (!(r1)) {
        r12 = r11;
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r13 = r9;
        r3 = r13 === r2;
        r14 = void 0;
        r1 = r3;
        if (!(r3)) {
          r14 = r12;
          r1 = r3;
        }
      }
      r7[1] = r14;
      r13 = void 0;
      if (!(r1)) {
        r12 = r11;
        step = H.next(r9); if (step) { r12 = step.value; } else { r9 = r12 = void 0; };
        r16 = r9;
        r3 = r16 === r2;
        r13 = void 0;
        r1 = r3;
        if (!(r3)) {
          r13 = r12;
          r1 = r3;
        }
      }
      r7[2] = r13;
      r12 = void 0;
      if (!(r1)) {
        step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
        r16 = r9;
        r3 = r16 === r2;
        r12 = void 0;
        r1 = r3;
        if (!(r3)) {
          r12 = r11;
          r1 = r3;
        }
      }
      r7[3] = r12;
      if (!(r1)) {
        H.close(r9, false);
      }
      r9 = {code: "(function error_Pnpm_loggerTs7(message,options={}){let[handleLog,ReanimatedLogLevel]=this.__closure;handleLog(ReanimatedLogLevel.error,message,options);})"};
      r7 = make20307(r7);
      r11 = [];
      r11[0] = r15;
      r11[1] = r14;
      r11[2] = r13;
      r11[3] = r12;
      r7.__closure = r11;
      r0 = 922237503307.0;
      r7.__workletHash = r0;
      r7.__initData = r10;
      r4.warnOnce = r7;
      r7 = [];
      r7[0] = r9;
      r7[1] = r8;
      r7[2] = r6;
      r6 = H.scope(env);
      r6[0] = r2;
      r6[1] = r2;
      r11 = r7;
      r8 = H.begin(r11);
      r7 = r11;
      step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
      r7 = r8;
      r1 = r7 === r2;
      r7 = void 0;
      if (!(r1)) {
        r7 = r9;
      }
      r10 = void 0;
      if (!(r1)) {
        r9 = r11;
        step = H.next(r8); if (step) { r9 = step.value; } else { r8 = r9 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r10 = void 0;
        r1 = r3;
        if (!(r3)) {
          r10 = r9;
          r1 = r3;
        }
      }
      r6[0] = r10;
      r9 = void 0;
      if (!(r1)) {
        step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
        r12 = r8;
        r3 = r12 === r2;
        r9 = void 0;
        r1 = r3;
        if (!(r3)) {
          r9 = r11;
          r1 = r3;
        }
      }
      r6[1] = r9;
      if (!(r1)) {
        H.close(r8, false);
      }
      r6 = make20308(r6);
      r8 = [];
      r8[0] = r10;
      r8[1] = r9;
      r6.__closure = r8;
      r0 = 3500369423631.0;
      r6.__workletHash = r0;
      r6.__initData = r7;
      r4.error = r6;
      r5.logger = r4;
      return r2;
    }, env);
  }

  // F20302 · logToConsole
  function make20302(env) {
    return H.capture(function logToConsole(arg1) {
      "use strict";
      var r0, r1, r2, r3;
      r1 = arg1;
      r3 = r1.level;
      r1 = env;
      r1 = r1[0];
      r2 = r1.warn;
      if (!(r2 === r3)) {
        r1 = r1.error;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F20303 · getLoggerConfig
  function make20303(env) {
    return H.capture(function getLoggerConfig() {
      "use strict";
      var r0, r1;
      r0 = env.p;
      r0 = r0[0];
      r1 = r0.__reanimatedLoggerConfig;
      if (!(r1)) {
        r1 = env;
        r1 = r1[0];
        r0.__reanimatedLoggerConfig = r1;
      }
      r0 = r0.__reanimatedLoggerConfig;
      return r0;
    }, env);
  }

  // F20304 · updateLoggerConfig
  function make20304(env) {
    return H.capture(function updateLoggerConfig(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r7 = arg2;
      r3 = env.p;
      r4 = r3[0];
      r3 = {};
      r9 = arg1;
      r10 = r3;
      r5 = H.spread(r10, r9);
      r0 = null;
      r2 = r7 == r0;
      r1 = void 0;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7.level;
      }
      r5 = env;
      if (!(!(r6 == r0))) {
        r8 = r5[0];
        r6 = r8.level;
      }
      H.own(r3, "level", r6);
      r2 = r7 == r0;
      r6 = void 0;
      if (!(r2)) {
        r6 = r7.strict;
      }
      if (!(!(r6 == r0))) {
        r5 = r5[0];
        r6 = r5.strict;
      }
      r5 = arg3;
      H.own(r3, "strict", r6);
      H.own(r3, "onLog", r5);
      r4.__reanimatedLoggerConfig = r3;
      return r1;
    }, env);
  }

  // F20305 · handleLog
  function make20305(env) {
    return H.capture(function handleLog(arg1, arg2, arg3) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r3 = arg3;
            r4 = r2[0];
            r0 = void 0;
            r4 = Reflect.apply(r4, r0, []);
            r5 = r3.strict;
            if (!r5) { block = 37; continue; }
            r5 = r4.strict;
            if (!r5) { block = 176; continue; }
          case 37:
            r5 = arg1;
            r6 = r4.level;
            if (r5 < r6) { block = 176; continue; }
            r6 = arg2;
            r3 = r3.strict;
            r8 = r6;
            if (!r3) { block = 100; continue; }
            r9 = r2[1];
            r3 = globalThis;
            r3 = H.globalValue("HermesInternal");
            r7 = r3.concat;
            r3 = "\n\n";
            r3 = Reflect.apply(r7, r3, [r9]);
            r8 = r6 + r3;
          case 100:
            r3 = {level: null, message: null};
            r3.level = r5;
            r7 = r2[2];
            r2 = globalThis;
            r2 = H.globalValue("HermesInternal");
            r6 = r2.concat;
            r5 = " ";
            r2 = "";
            r2 = Reflect.apply(r6, r2, [r7, r5, r8]);
            r3.message = r2;
            r2 = r4.logFunction;
            r2 = Reflect.apply(r2, r4, [r3]);
            r2 = r4.onLog;
            r1 = null;
            if (r2 == r1) { block = 174; continue; }
            r2 = Reflect.apply(r2, r4, [r3]);
          case 174:
            return r0;
          case 176:
            return r0;
        }
      }
    }, env);
  }

  // F20306 · warn
  function make20306(env) {
    return H.capture(function warn(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = {};
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1.warn;
      r1 = Reflect.apply(r2, r0, [r1, r3, r4]);
      return r0;
    }, env);
  }

  // F20307 · warnOnce
  function make20307(env) {
    return H.capture(function warnOnce(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r5 = env;
      r4 = r5[0];
      r1 = void 0;
      r4 = Reflect.apply(r4, r1, []);
      r7 = r4.level;
      r4 = r5[1];
      r6 = r4.warn;
      if (!(r7 > r6)) {
        r6 = globalThis;
        r7 = H.globalValue("Error");
        r8 = void 0;
        r14 = r8;
        r7 = Reflect.construct(r7, []);
        r7 = H.isObject(r7) ? r7 : r8;
        r10 = r7.stack;
        r2 = null;
        r3 = r10 == r2;
        r9 = void 0;
        if (!(r3)) {
          r8 = r10.split;
          r7 = "\n";
          r10 = Reflect.apply(r8, r10, [r7]);
          r8 = r10.map;
          r7 = make30846(r1);
          r10 = Reflect.apply(r8, r10, [r7]);
          r8 = r10.filter;
          r7 = make30847(r1);
          r9 = Reflect.apply(r8, r10, [r7]);
        }
        r8 = arg2;
        r10 = H.globalValue("Number");
        r7 = r10.isInteger;
        r7 = Reflect.apply(r7, r10, [r8]);
        r10 = void 0;
        if (r7) {
          r0 = 0;
          r3 = r8 >= r0;
          r10 = void 0;
          if (r3) {
            r3 = r9 == r2;
            r7 = void 0;
            if (!(r3)) {
              r0 = 1;
              r8 = r8 + r0;
              r7 = r9[r8];
            }
            r10 = r7;
          }
        }
        r7 = arg1;
        r9 = H.globalValue("JSON");
        r8 = r9.stringify;
        r6 = [];
        r6[0] = r7;
        if (!(!(r10 == r2))) {
          r10 = null;
        }
        r6[1] = r10;
        r9 = Reflect.apply(r8, r9, [r6]);
        r8 = r5[2];
        r6 = r8.has;
        r6 = Reflect.apply(r6, r8, [r9]);
        if (!(r6)) {
          r6 = r8.add;
          r6 = Reflect.apply(r6, r8, [r9]);
          r6 = r5[3];
          r5 = r4.warn;
          r4 = {};
          r4 = Reflect.apply(r6, r1, [r5, r7, r4]);
          return r1;
        }
        return r1;
      }
      return r1;
    }, env);
  }

  // F20308 · error
  function make20308(env) {
    return H.capture(function error(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arguments[1];
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r4 = {};
      }
      r1 = env;
      r3 = arg1;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1.error;
      r1 = Reflect.apply(r2, r0, [r1, r3, r4]);
      return r0;
    }, env);
  }

  // F30846
  function make30846(env) {
    return H.capture(function fn30846(arg1) {
      "use strict";
      const get_trim = arg1.trim;
      return Reflect.apply(get_trim, arg1, []);
    }, env);
  }

  // F30847
  function make30847(env) {
    return H.capture(function fn30847(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.startsWith;
      r0 = "at ";
      r0 = Reflect.apply(r1, r3, [r0]);
      if (!(r0)) {
        r2 = r3.includes;
        r1 = "@";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  return make635(void 0);
};
