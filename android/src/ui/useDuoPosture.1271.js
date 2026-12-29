// Metro 1271 · useDuoPosture
module.exports = function(H) {
  // F1272
  function make1272(env) {
    return H.capture(function module1271(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DuoPostureContext = void 0;
      exports.resolveDuoPosture = make9782(scope);
      exports.useDuoPosture = make9781(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[2] = imported;
      const get_createContext = imported.createContext;
      const value3 = {railEdge: null, topStatusBand: false, active: false};
      const value4 = get_createContext(value3);
      exports.DuoPostureContext = value4;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F9781 · useDuoPosture
  function make9781(env) {
    return H.capture(function useDuoPosture() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[3];
      return get_useContext(value2);
    }, env);
  }

  // F9782 · resolveDuoPosture
  function make9782(env) {
    return H.capture(function resolveDuoPosture(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = arguments[2];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r5 = false;
      }
      r3 = arg2;
      if (r5) {
        r4 = env;
        r6 = r3.top;
        r7 = r4[0];
        r4 = r4[1];
        r4 = r4[1];
        r4 = Reflect.apply(r7, r1, [r4]);
        r4 = r4.SIDE_SLOT_TOP_LIMIT;
        r5 = r6 > r4;
      }
      if (r5) {
        r4 = r3.left;
        r0 = 0;
        r5 = r4 === r0;
      }
      if (r5) {
        r3 = r3.right;
        r0 = 0;
        r5 = r3 === r0;
      }
      r4 = arg1;
      r3 = {railEdge: null, topStatusBand: null, active: null};
      r3.railEdge = r4;
      r3.topStatusBand = r5;
      r1 = null;
      r4 = r4 !== r1;
      if (!(r4)) {
        r4 = r5;
      }
      r3.active = r4;
      return r3;
    }, env);
  }

  return make1272(void 0);
};
