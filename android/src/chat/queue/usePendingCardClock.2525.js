// Metro 2525 · usePendingCardClock
module.exports = function(H) {
  // F2526
  function make2526(env) {
    return H.capture(function module2525(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.applyPendingCardFrame = make17264(void 0);
      exports.usePendingCardClock = make17263(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      return void 0;
    }, env);
  }

  // F17263 · usePendingCardClock
  function make17263(env) {
    return H.capture(function usePendingCardClock() {
      const value = env[0];
      const get_useRef = value.useRef;
      return get_useRef(0);
    }, env);
  }

  // F17264 · applyPendingCardFrame
  function make17264(env) {
    return H.capture(function applyPendingCardFrame(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = H.scope(env);
      r1 = arg1;
      r2[0] = r1;
      r3 = arg2;
      r5 = r1.t;
      r4 = "clearPendingQuestion";
      if (!(r5 === r4)) {
        r5 = r3.cardAt;
        r6 = r1.value;
        r4 = 0;
        if (r6) {
          r6 = globalThis;
          r7 = H.globalValue("Date");
          r6 = r7.now;
          r4 = Reflect.apply(r6, r7, []);
        }
        r5.current = r4;
        r5 = r1.t;
        r4 = "setApproval";
        if (!(r5 === r4)) {
          r4 = r3.setPendingQuestion;
          r2 = make27725(r2);
          r2 = Reflect.apply(r4, r3, [r2]);
        } else {
          r4 = r3.setApproval;
          r2 = r1.value;
          r2 = Reflect.apply(r4, r3, [r2]);
        }
        r0 = void 0;
        return r0;
      }
      r2 = r3.dropQuestion;
      r1 = r1.rpcId;
      r1 = Reflect.apply(r2, r3, [r1]);
      r0 = void 0;
      return r0;
    }, env);
  }

  // F27725
  function make27725(env) {
    return H.capture(function fn27725() {
      const value = env[0];
      return value.value;
    }, env);
  }

  return make2526(void 0);
};
