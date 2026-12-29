// Metro 151 · getEventHandlerAttribute
module.exports = function(H) {
  // F152
  function make152(env) {
    return H.capture(function module151(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[1] = make4255(scope);
      scope[2] = make4256(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.getEventHandlerAttribute = make4257(scope);
      exports.setEventHandlerAttribute = make4258(scope);
      const global_Symbol = H.globalValue("Symbol");
      const value2 = global_Symbol("eventHandlerAttributeMap");
      scope[0] = value2;
      return void 0;
    }, env);
  }

  // F4255 · getEventHandlerAttributeMap
  function make4255(env) {
    return H.capture(function getEventHandlerAttributeMap(arg1) {
      const value = env[0];
      return arg1[value];
    }, env);
  }

  // F4256 · setEventHandlerAttributeMap
  function make4256(env) {
    return H.capture(function setEventHandlerAttributeMap(arg1, arg2) {
      const value = env[0];
      arg1[value] = arg2;
      return void 0;
    }, env);
  }

  // F4257 · getEventHandlerAttribute
  function make4257(env) {
    return H.capture(function getEventHandlerAttribute(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[0];
      r1 = arg1;
      r5 = r1[r2];
      r1 = null;
      r0 = r5 == r1;
      r2 = void 0;
      if (!(r0)) {
        r4 = arg2;
        r3 = r5.get;
        r2 = Reflect.apply(r3, r5, [r4]);
      }
      r0 = r2 != r1;
      r1 = null;
      if (r0) {
        r1 = r2.handleEvent;
      }
      return r1;
    }, env);
  }

  // F4258 · setEventHandlerAttribute
  function make4258(env) {
    return H.capture(function setEventHandlerAttribute(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r3 = arg1;
              r8 = arg2;
              r0 = void 0;
              r4 = void 0;
              r2 = r1[1];
              r5 = Reflect.apply(r2, r0, [r3]);
              r4 = r5;
              r2 = null;
              if (r5 == r2) { block = 72; continue; }
              r6 = r4;
              r5 = r6.get;
              r6 = Reflect.apply(r5, r6, [r8]);
              if (!r6) { block = 72; continue; }
              r5 = r3.removeEventListener;
              r5 = Reflect.apply(r5, r3, [r8, r6]);
              r6 = r4;
              r5 = r6.delete;
              r5 = Reflect.apply(r5, r6, [r8]);
            case 72:
              handler = -1;
              r5 = arg3;
              if (r5 == r2) { block = 178; continue; }
              if (typeof r5 === "function") { block = 95; continue; }
              if (!(typeof r5 === "object")) { block = 178; continue; }
            case 95:
              handler = -1;
              r7 = {handleEvent: null};
              r7.handleEvent = r5;
              handler = 176;
              r5 = r3.addEventListener;
              r5 = Reflect.apply(r5, r3, [r8, r7]);
              r5 = r4;
              if (!(r5 == r2)) { block = 160; continue; }
              r5 = globalThis;
              r5 = H.globalValue("Map");
              r6 = void 0;
              r11 = r6;
              r5 = Reflect.construct(r5, []);
              r6 = H.isObject(r5) ? r5 : r6;
              r4 = r6;
              r5 = r1[2];
              r5 = Reflect.apply(r5, r0, [r3, r6]);
            case 160:
              handler = 176;
              r6 = r4;
              r5 = r6.set;
              r5 = Reflect.apply(r5, r6, [r8, r7]);
              block = 178; continue;
            case 176:
              handler = -1;
              r5 = caught;
            case 178:
              handler = -1;
              r5 = r4;
              if (r5 == r2) { block = 206; continue; }
              r5 = r4.size;
              r4 = 0;
              if (!(r5 === r4)) { block = 206; continue; }
              r1 = r1[2];
              r1 = Reflect.apply(r1, r0, [r3, r2]);
            case 206:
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

  return make152(void 0);
};
