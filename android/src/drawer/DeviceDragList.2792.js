// Metro 2792 · DeviceDragList
module.exports = function(H) {
  // F2793
  function make2793(env) {
    return H.capture(function module2792(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.DeviceDragList = make18327(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      scope[3] = make18328(void 0);
      return void 0;
    }, env);
  }

  // F18327 · DeviceDragList
  function make18327(env) {
    return H.capture(function DeviceDragList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r2 = H.scope(null);
            r5 = arg1;
            r9 = r11[0];
            r3 = r11[1];
            r4 = r3[3];
            r1 = void 0;
            r4 = Reflect.apply(r9, r1, [r4]);
            r4 = r4.c;
            r0 = 7;
            r4 = Reflect.apply(r4, r1, [r0]);
            r8 = r5.devices;
            r6 = r5.renderDevice;
            r10 = r5.onReorder;
            r2[0] = r10;
            r7 = r5.onDragActiveChange;
            r5 = r4[0];
            if (!(r5 === r10)) { block = 86; continue; }
            r5 = r4[1];
            block = 107; continue;
          case 86:
            r2 = make29044(r2);
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r2;
            r5 = r2;
          case 107:
            r2 = r4[2];
            if (!(r2 === r8)) { block = 145; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 145; continue; }
            r2 = r4[4];
            if (!(r2 === r6)) { block = 145; continue; }
            r2 = r4[5];
            if (!(r2 === r5)) { block = 145; continue; }
            r2 = r4[6];
            block = 247; continue;
          case 145:
            r10 = r11[2];
            r10 = r10.jsx;
            r3 = r3[4];
            r3 = Reflect.apply(r9, r1, [r3]);
            r9 = r3.MeasuredDragList;
            r3 = {items: null, keyOf: null, renderRow: null, onDragActiveChange: null, onCommitOrder: null};
            r3.items = r8;
            r11 = r11[3];
            r3.keyOf = r11;
            r3.renderRow = r6;
            r3.onDragActiveChange = r7;
            r3.onCommitOrder = r5;
            r3 = Reflect.apply(r10, r1, [r9, r3]);
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r6;
            r0 = 5;
            r4[r0] = r5;
            r0 = 6;
            r4[r0] = r3;
            r2 = r3;
          case 247:
            return r2;
        }
      }
    }, env);
  }

  // F18328 · deviceKey
  function make18328(env) {
    return H.capture(function deviceKey(arg1) {
      return arg1.deviceId;
    }, env);
  }

  // F29044 · t1
  function make29044(env) {
    return H.capture(function t1(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg2;
      r5 = r2.ordered;
      r2 = r2.anchorIndex;
      r3 = env;
      r4 = r3[0];
      r3 = arg1;
      r3 = r3.deviceId;
      r5 = r5[r2];
      r0 = null;
      r1 = r5 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r5.deviceId;
      }
      r2 = Reflect.apply(r4, r0, [r3, r2]);
      return r2;
    }, env);
  }

  return make2793(void 0);
};
