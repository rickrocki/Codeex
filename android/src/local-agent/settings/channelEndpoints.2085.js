// Metro 2085 · channelEndpoints
module.exports = function(H) {
  // F2086
  function make2086(env) {
    return H.capture(function module2085(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.OPCODE_SESSION_HEADER = void 0;
      exports.channelEndpoints = make14654(scope);
      exports.chatCompletionUrl = make14655(scope);
      const value2 = new RegExp("\\/(?:v\\d+|v\\d+beta\\/[\\w-]+)$", "i");
      scope[0] = value2;
      exports.OPCODE_SESSION_HEADER = "x-opencode-session";
      return void 0;
    }, env);
  }

  // F14654 · channelEndpoints
  function make14654(env) {
    return H.capture(function channelEndpoints(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arg1;
      r0 = r1.trim;
      r2 = Reflect.apply(r0, r1, []);
      r1 = r2.replace;
      r4 = "";
      r0 = new RegExp("\\/+$", "");
      r3 = Reflect.apply(r1, r2, [r0, r4]);
      if (!(r3)) {
        r0 = {chat: "", models: null};
        r1 = [];
        r0.models = r1;
        return r0;
      }
      r0 = env;
      r1 = r0[0];
      r0 = r1.test;
      r2 = Reflect.apply(r0, r1, [r3]);
      r1 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r0 = {chat: null, models: null};
      r5 = r5.concat;
      if (!(r2)) {
        r2 = "/v1";
        r8 = Reflect.apply(r5, r4, [r3, r2]);
        r2 = H.globalValue("HermesInternal");
        r6 = r2.concat;
        r2 = "/chat/completions";
        r2 = Reflect.apply(r6, r4, [r8, r2]);
        r0.chat = r2;
        r2 = H.globalValue("HermesInternal");
        r2 = r2.concat;
        r7 = "/models";
        r6 = Reflect.apply(r2, r4, [r3, r7]);
        r2 = [];
        r2[0] = r6;
        r6 = H.globalValue("HermesInternal");
        r6 = r6.concat;
        r6 = Reflect.apply(r6, r4, [r8, r7]);
        r2[1] = r6;
        r0.models = r2;
        return r0;
      }
      r2 = "/chat/completions";
      r2 = Reflect.apply(r5, r4, [r3, r2]);
      r0.chat = r2;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      r1 = "/models";
      r2 = Reflect.apply(r2, r4, [r3, r1]);
      r1 = [];
      r1[0] = r2;
      r0.models = r1;
      return r0;
    }, env);
  }

  // F14655 · chatCompletionUrl
  function make14655(env) {
    return H.capture(function chatCompletionUrl(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r1 = arg1;
      r0 = r1.trim;
      r2 = Reflect.apply(r0, r1, []);
      r1 = r2.replace;
      r5 = "";
      r0 = new RegExp("\\/+$", "");
      r4 = Reflect.apply(r1, r2, [r0, r5]);
      if (!(r4)) {
        r0 = {chat: "", models: null};
        r1 = [];
        r0.models = r1;
      } else {
        r1 = env;
        r2 = r1[0];
        r1 = r2.test;
        r3 = Reflect.apply(r1, r2, [r4]);
        r2 = globalThis;
        r6 = H.globalValue("HermesInternal");
        r1 = {chat: null, models: null};
        r6 = r6.concat;
        if (!(r3)) {
          r3 = "/v1";
          r9 = Reflect.apply(r6, r5, [r4, r3]);
          r3 = H.globalValue("HermesInternal");
          r7 = r3.concat;
          r3 = "/chat/completions";
          r3 = Reflect.apply(r7, r5, [r9, r3]);
          r1.chat = r3;
          r3 = H.globalValue("HermesInternal");
          r3 = r3.concat;
          r8 = "/models";
          r7 = Reflect.apply(r3, r5, [r4, r8]);
          r3 = [];
          r3[0] = r7;
          r7 = H.globalValue("HermesInternal");
          r7 = r7.concat;
          r7 = Reflect.apply(r7, r5, [r9, r8]);
          r3[1] = r7;
          r1.models = r3;
          r0 = r1;
        } else {
          r3 = "/chat/completions";
          r3 = Reflect.apply(r6, r5, [r4, r3]);
          r1.chat = r3;
          r2 = H.globalValue("HermesInternal");
          r3 = r2.concat;
          r2 = "/models";
          r3 = Reflect.apply(r3, r5, [r4, r2]);
          r2 = [];
          r2[0] = r3;
          r1.models = r2;
          r0 = r1;
        }
      }
      r0 = r0.chat;
      return r0;
    }, env);
  }

  return make2086(void 0);
};
