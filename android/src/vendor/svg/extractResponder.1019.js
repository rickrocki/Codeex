// Metro 1019 · extractResponder
module.exports = function(H) {
  // F1020
  function make1020(env) {
    return H.capture(function module1019(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make7907(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const global_Object2 = H.globalValue("Object");
      const get_keys = global_Object2.keys;
      const get_PanResponder = imported.PanResponder;
      const get_create = get_PanResponder.create;
      const value3 = {};
      const value4 = Reflect.apply(get_create, get_PanResponder, [value3]);
      const get_panHandlers = value4.panHandlers;
      const value5 = Reflect.apply(get_keys, global_Object2, [get_panHandlers]);
      scope[0] = value5;
      const get_length = value5.length;
      scope[1] = get_length;
      return void 0;
    }, env);
  }

  // F7907 · extractResponder
  function make7907(env) {
    return H.capture(function extractResponder(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r19 = env;
            r7 = arg1;
            r18 = arg2;
            r15 = r18.onPress;
            r8 = r18.disabled;
            r14 = r18.onPressIn;
            r13 = r18.onPressOut;
            r12 = r18.onLongPress;
            r11 = r18.delayPressIn;
            r10 = r18.delayPressOut;
            r9 = r18.delayLongPress;
            r16 = r18.pointerEvents;
            r17 = r19[1];
            r0 = 0;
            r3 = r0 < r17;
            r4 = false;
            r2 = 1;
            r6 = true;
            r5 = false;
            if (!r3) { block = 127; continue; }
          case 82:
            r17 = r19[0];
            r20 = r17[r0];
            r17 = r18[r20];
            r1 = r0;
            r3 = r4;
            if (!r17) { block = 109; continue; }
            r7[r20] = r17;
            r3 = true;
          case 109:
            r0 = r1 + r2;
            r17 = r19[1];
            r4 = r3;
            r5 = r4;
            if (r0 < r17) { block = 82; continue; }
          case 127:
            if (!r16) { block = 136; continue; }
            r7.pointerEvents = r16;
          case 136:
            r4 = null;
            r8 = r8 != r4;
            if (r8) { block = 148; continue; }
            r8 = r15;
          case 148:
            if (r8) { block = 154; continue; }
            r8 = r14;
          case 154:
            if (r8) { block = 160; continue; }
            r8 = r13;
          case 160:
            if (r8) { block = 166; continue; }
            r8 = r12;
          case 166:
            if (r8) { block = 172; continue; }
            r8 = r11;
          case 172:
            if (r8) { block = 178; continue; }
            r8 = r10;
          case 178:
            if (r8) { block = 184; continue; }
            r8 = r9;
          case 184:
            if (!r8) { block = 264; continue; }
            r8 = arg3;
            r9 = r8.touchableHandleResponderMove;
            r7.onResponderMove = r9;
            r9 = r8.touchableHandleResponderGrant;
            r7.onResponderGrant = r9;
            r9 = r8.touchableHandleResponderRelease;
            r7.onResponderRelease = r9;
            r9 = r8.touchableHandleResponderTerminate;
            r7.onResponderTerminate = r9;
            r9 = r8.touchableHandleStartShouldSetResponder;
            r7.onStartShouldSetResponder = r9;
            r8 = r8.touchableHandleResponderTerminationRequest;
            r7.onResponderTerminationRequest = r8;
            r5 = true;
          case 264:
            if (!r5) { block = 273; continue; }
            r7.responsible = r6;
          case 273:
            r6 = void 0;
            return r6;
        }
      }
    }, env);
  }

  return make1020(void 0);
};
