// Metro 727 · setupRequestAnimationFrame
module.exports = function(H) {
  // F728
  function make728(env) {
    return H.capture(function module727(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r4 = exports;
      r3 = globalThis;
      r7 = H.globalValue("Object");
      r6 = r7.defineProperty;
      r5 = "__esModule";
      r3 = {value: true};
      r3 = Reflect.apply(r6, r7, [r4, r5, r3]);
      r1 = void 0;
      r4.setupRequestAnimationFrame = r1;
      r6 = [];
      r3 = {code: "(function setupRequestAnimationFrame_Pnpm_requestAnimationFramePolyfillTs1(animationQueuePollingRate){const UNREPORTABLE_ERROR_MESSAGE='[Worklets] A requestAnimationFrame callback threw a value that cannot be reported.';const timeoutInterval=animationQueuePollingRate;let queuedCallbacks=[];let queuedCallbacksBegin=0;let queuedCallbacksEnd=0;let flushedCallbacks=queuedCallbacks;let flushedCallbacksBegin=0;let flushedCallbacksEnd=0;let flushRequested=false;function flushAnimationFrame(){flushRequested=false;const timestamp=performance.now();flushedCallbacks=queuedCallbacks;queuedCallbacks=[];flushedCallbacksBegin=queuedCallbacksBegin;flushedCallbacksEnd=queuedCallbacksEnd;queuedCallbacksBegin=queuedCallbacksEnd;const errors=[];for(const callback of flushedCallbacks){try{callback(timestamp);}catch(error){errors.push(error);}drainMicrotasks(errors);}flushedCallbacksBegin=flushedCallbacksEnd;flushedCallbacks=[];throwErrors(errors);}function drainMicrotasks(errors){for(;;){try{globalThis.__drainMicrotasks();return;}catch(error){errors.push(error);}}}function throwErrors(errors){if(errors.length===0){return;}for(let i=1;i<errors.length;i++){reportError(errors[i]);}throw errors[0];}function reportError(error){try{const{message:message,stack:stack,name:name}=describeError(error);globalThis.__workletsModuleProxy.reportFatalErrorOnJS(message,stack,name);}catch{globalThis.__workletsModuleProxy.reportFatalErrorOnJS(UNREPORTABLE_ERROR_MESSAGE,'','Error');}}function describeError(error){if(error instanceof Error){return{message:typeof error.message==='string'?error.message:'',stack:typeof error.stack==='string'?error.stack:'',name:typeof error.name==='string'?error.name:'Error'};}return{message:describeThrownValue(error),stack:'',name:'Error'};}function describeThrownValue(value){try{return String(value);}catch{return Object.prototype.toString.call(value);}}globalThis.requestAnimationFrame=function(callback){const handle=queuedCallbacksEnd++;queuedCallbacks.push(callback);if(!flushRequested){flushRequested=true;setTimeout(flushAnimationFrame,timeoutInterval);}return handle;};globalThis.cancelAnimationFrame=function(handle){if(handle<flushedCallbacksBegin||handle>=queuedCallbacksEnd){return;}if(handle<flushedCallbacksEnd){flushedCallbacks[handle-flushedCallbacksBegin]=function(){};}else{queuedCallbacks[handle-queuedCallbacksBegin]=function(){};}};})"};
      r6[0] = r3;
      r5 = r6;
      r3 = H.begin(r5);
      step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
      r5 = r3;
      r2 = r5 === r1;
      r5 = void 0;
      if (!(r2)) {
        r5 = r6;
      }
      if (!(r2)) {
        H.close(r3, false);
      }
      r3 = make20584(r1);
      r0 = 4133329889909.0;
      r3.__workletHash = r0;
      r3.__initData = r5;
      r4.setupRequestAnimationFrame = r3;
      return r1;
    }, env);
  }

  // F20584 · setupRequestAnimationFrame
  function make20584(env) {
    return H.capture(function setupRequestAnimationFrame(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[8] = make30922(scope);
      scope[9] = make30923(void 0);
      scope[10] = make30924(scope);
      scope[11] = make30925(scope);
      scope[12] = make30926(scope);
      scope[13] = make30927(void 0);
      scope[0] = arg1;
      const value = [];
      scope[1] = value;
      scope[2] = 0;
      scope[3] = 0;
      scope[4] = value;
      scope[5] = 0;
      scope[6] = 0;
      scope[7] = false;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.requestAnimationFrame = make30928(scope);
      const global_globalThis2 = H.globalValue("globalThis");
      global_globalThis2.cancelAnimationFrame = make30929(scope);
      return void 0;
    }, env);
  }

  // F30922 · flushAnimationFrame
  function make30922(env) {
    return H.capture(function flushAnimationFrame() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = void 0;
              r7 = void 0;
              r2 = false;
              r1[7] = r2;
              r2 = globalThis;
              r3 = H.globalValue("performance");
              r2 = r3.now;
              r6 = Reflect.apply(r2, r3, []);
              r2 = r1[1];
              r1[4] = r2;
              r3 = [];
              r1[1] = r3;
              r3 = r1[2];
              r1[5] = r3;
              r3 = r1[3];
              r1[6] = r3;
              r1[2] = r3;
              r3 = [];
              r4 = r2;
              r5 = H.begin(r4);
              r2 = 0;
            case 78:
              handler = -1;
              r8 = r4;
              step = H.next(r5); if (step) { r8 = step.value; } else { r5 = r8 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 135; continue; }
              handler = 128;
              r7 = r8;
              handler = 105;
              r8 = r7;
              r8 = Reflect.apply(r8, r0, [r6]);
              block = 117; continue;
            case 105:
              handler = 128;
              r9 = caught;
              r8 = r3.push;
              r8 = Reflect.apply(r8, r3, [r9]);
            case 117:
              handler = 128;
              r8 = r1[9];
              r8 = Reflect.apply(r8, r2, [r3]);
              block = 78; continue;
            case 128:
              handler = -1;
              r4 = caught;
              H.close(r5, true);
              throw r4;
            case 135:
              handler = -1;
              r4 = r1[6];
              r1[5] = r4;
              r4 = [];
              r1[4] = r4;
              r1 = r1[10];
              r1 = Reflect.apply(r1, r2, [r3]);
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

  // F30923 · drainMicrotasks
  function make30923(env) {
    return H.capture(function drainMicrotasks(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r0 = globalThis;
            case 5:
              handler = 25;
              r3 = H.globalValue("globalThis");
              r2 = r3.__drainMicrotasks;
              r2 = Reflect.apply(r2, r3, []);
              handler = -1;
              r2 = void 0;
              return r2;
            case 25:
              handler = -1;
              r3 = caught;
              r2 = r1.push;
              r2 = Reflect.apply(r2, r1, [r3]);
              block = 5; continue;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F30924 · throwErrors
  function make30924(env) {
    return H.capture(function throwErrors(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r7 = env;
            r5 = arg1;
            r6 = r5.length;
            r2 = 0;
            if (r6 === r2) { block = 67; continue; }
            r6 = r5.length;
            r1 = 1;
            r4 = r1 < r6;
            r0 = r1;
            if (!r4) { block = 61; continue; }
          case 35:
            r8 = r7[11];
            r6 = r5[r0];
            r4 = Reflect.apply(r8, r2, [r6]);
            r0 = r0 + r1;
            r6 = r5.length;
            if (r0 < r6) { block = 35; continue; }
          case 61:
            r5 = r5[0];
            throw r5;
          case 67:
            r4 = void 0;
            return r4;
        }
      }
    }, env);
  }

  // F30925 · reportError
  function make30925(env) {
    return H.capture(function reportError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 62;
              r0 = env;
              r2 = arg1;
              r1 = r0[12];
              r0 = 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              r4 = r0.message;
              r3 = r0.stack;
              r2 = r0.name;
              r0 = globalThis;
              r0 = H.globalValue("globalThis");
              r1 = r0.__workletsModuleProxy;
              r0 = r1.reportFatalErrorOnJS;
              r0 = Reflect.apply(r0, r1, [r4, r3, r2]);
              block = 105; continue;
            case 62:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r0 = H.globalValue("globalThis");
              r4 = r0.__workletsModuleProxy;
              r3 = r4.reportFatalErrorOnJS;
              r2 = "Error";
              r1 = "";
              r0 = "[Worklets] A requestAnimationFrame callback threw a value that cannot be reported.";
              r0 = Reflect.apply(r3, r4, [r0, r1, r2]);
            case 105:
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

  // F30926 · describeError
  function make30926(env) {
    return H.capture(function describeError(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg1;
      r2 = globalThis;
      r2 = H.globalValue("Error");
      r1 = r4 instanceof r2;
      if (!(r1)) {
        r3 = env;
        r2 = {message: null, stack: "", name: "Error"};
        r3 = r3[13];
        r0 = 0;
        r3 = Reflect.apply(r3, r0, [r4]);
        r2.message = r3;
        return r2;
      }
      r2 = r4.message;
      r3 = "";
      r5 = r3;
      if (!(!(typeof r2 === "string"))) {
        r5 = r4.message;
      }
      r2 = {message: null, stack: null, name: null};
      r2.message = r5;
      r5 = r4.stack;
      if (!(!(typeof r5 === "string"))) {
        r3 = r4.stack;
      }
      r2.stack = r3;
      r5 = r4.name;
      r3 = "Error";
      if (!(!(typeof r5 === "string"))) {
        r3 = r4.name;
      }
      r2.name = r3;
      return r2;
    }, env);
  }

  // F30927 · describeThrownValue
  function make30927(env) {
    return H.capture(function describeThrownValue(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arg1;
              handler = 20;
              r0 = globalThis;
              r1 = H.globalValue("String");
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              handler = -1;
              return r0;
            case 20:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r0 = H.globalValue("Object");
              r0 = r0.prototype;
              r1 = r0.toString;
              r0 = r1.call;
              if (r0 === Function.prototype.call) { block = 56; continue; }
              r0 = Reflect.apply(r0, r1, [r2]);
              block = 60; continue;
            case 56:
              handler = -1;
              r0 = Reflect.apply(r1, r2, []);
            case 60:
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

  // F30928
  function make30928(env) {
    return H.capture(function fn30928(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r3 = env;
      r1 = r3[3];
      r0 = 1;
      r0 = r1 + r0;
      r3[3] = r0;
      r6 = r3[1];
      r5 = r6.push;
      r4 = arg1;
      r4 = Reflect.apply(r5, r6, [r4]);
      r2 = r3[7];
      if (!(r2)) {
        r2 = true;
        r3[7] = r2;
        r4 = globalThis;
        r5 = H.globalValue("setTimeout");
        r4 = r3[8];
        r3 = r3[0];
        r2 = void 0;
        r3 = Reflect.apply(r5, r2, [r4, r3]);
      }
      return r1;
    }, env);
  }

  // F30929
  function make30929(env) {
    return H.capture(function fn30929(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5;
      r4 = env;
      r2 = arg1;
      r0 = r4[5];
      if (!(r2 < r0)) {
        r0 = r4[3];
        if (!(r2 >= r0)) {
          r0 = r4[6];
          if (!(r2 < r0)) {
            r5 = r4[1];
            r0 = r4[2];
            r0 = r2 - r0;
            r1 = void 0;
            r3 = make36071(r1);
            r5[r0] = r3;
          } else {
            r3 = r4[4];
            r0 = r4[5];
            r0 = r2 - r0;
            r1 = void 0;
            r2 = make36070(r1);
            r3[r0] = r2;
          }
          r1 = void 0;
          return r1;
        }
      }
      r1 = void 0;
      return r1;
    }, env);
  }

  // F36070
  function make36070(env) {
    return H.capture(function fn36070() {
      "use strict";
      return void 0;
    }, env);
  }

  // F36071
  function make36071(env) {
    return H.capture(function fn36071() {
      "use strict";
      return void 0;
    }, env);
  }

  return make728(void 0);
};
