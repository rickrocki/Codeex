// Metro 2776 · WorkspaceDragList
module.exports = function(H) {
  // F2777
  function make2777(env) {
    return H.capture(function module2776(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.WorkspaceDragList = make18277(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      Reflect.apply(get_default, imported, [imported2]);
      const value4 = dependencies[2];
      const imported3 = metroRequire(value4);
      scope[2] = imported3;
      const value5 = dependencies[3];
      const imported4 = metroRequire(value5);
      scope[3] = imported4;
      scope[4] = make18278(void 0);
      scope[5] = make18279(void 0);
      const get_StyleSheet = imported3.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value6 = {row: null};
      const value7 = {width: "100%"};
      value6.row = value7;
      const value8 = Reflect.apply(get_create, get_StyleSheet, [value6]);
      scope[6] = value8;
      return void 0;
    }, env);
  }

  // F18277 · WorkspaceDragList
  function make18277(env) {
    return H.capture(function WorkspaceDragList(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = H.scope(env);
              r5 = arg1;
              r7 = void 0;
              r17 = void 0;
              r3 = r1[0];
              r2 = r1[1];
              r2 = r2[4];
              r2 = Reflect.apply(r3, r7, [r2]);
              r3 = r2.c;
              r2 = 19;
              r3 = Reflect.apply(r3, r7, [r2]);
              r15 = r5.groups;
              r11 = r5.renderGroup;
              r0[0] = r11;
              r4 = r5.onReorder;
              r0[1] = r4;
              r2 = r5.enabled;
              r13 = r5.onDragActiveChange;
              r0[2] = r13;
              r14 = true;
              r12 = true;
              if (r2 === r7) { block = 95; continue; }
              r12 = r2;
            case 95:
              handler = -1;
              r2 = r3[0];
              if (!(r2 === r15)) { block = 128; continue; }
              r2 = r3[1];
              if (!(r2 === r11)) { block = 128; continue; }
              r6 = r3[2];
              r10 = r3[3];
              r5 = r3[4];
              block = 273; continue;
            case 128:
              handler = -1;
              r16 = [];
              r8 = [];
              r2 = r15;
              r9 = H.begin(r2);
            case 142:
              handler = -1;
              r18 = r2;
              step = H.next(r9); if (step) { r18 = step.value; } else { r9 = r18 = void 0; };
              r19 = r9;
              if (r19 === r7) { block = 206; continue; }
              handler = 199;
              r17 = r18;
              r18 = r18.pinned;
              if (r18 === r14) { block = 184; continue; }
              r19 = r8.push;
              r18 = r17;
              r18 = Reflect.apply(r19, r8, [r18]);
              block = 197; continue;
            case 184:
              handler = 199;
              r19 = r16.push;
              r18 = r17;
              r18 = Reflect.apply(r19, r16, [r18]);
            case 197:
              handler = 199;
              block = 142; continue;
            case 199:
              handler = -1;
              r2 = caught;
              H.close(r9, true);
              throw r2;
            case 206:
              handler = -1;
              r2 = r1[2];
              r2 = r2.View;
              r14 = r16.map;
              r9 = make28945(r0);
              r9 = Reflect.apply(r14, r16, [r9]);
              r14 = 0;
              r3[r14] = r15;
              r14 = 1;
              r3[r14] = r11;
              r14 = 2;
              r3[r14] = r2;
              r14 = 3;
              r3[r14] = r8;
              r14 = 4;
              r3[r14] = r9;
              r5 = r9;
              r10 = r8;
              r6 = r2;
            case 273:
              handler = -1;
              r2 = r3[5];
              if (!(r2 === r13)) { block = 287; continue; }
              r9 = r3[6];
              block = 309; continue;
            case 287:
              handler = -1;
              r2 = make28946(r0);
              r8 = 5;
              r3[r8] = r13;
              r8 = 6;
              r3[r8] = r2;
              r9 = r2;
            case 309:
              handler = -1;
              r2 = r3[7];
              if (!(r2 === r4)) { block = 323; continue; }
              r8 = r3[8];
              block = 345; continue;
            case 323:
              handler = -1;
              r0 = make28947(r0);
              r2 = 7;
              r3[r2] = r4;
              r2 = 8;
              r3[r2] = r0;
              r8 = r0;
            case 345:
              handler = -1;
              r0 = r3[9];
              if (!(r0 === r12)) { block = 391; continue; }
              r0 = r3[10];
              if (!(r0 === r11)) { block = 391; continue; }
              r0 = r3[11];
              if (!(r0 === r10)) { block = 391; continue; }
              r0 = r3[12];
              if (!(r0 === r9)) { block = 391; continue; }
              r0 = r3[13];
              if (!(r0 === r8)) { block = 391; continue; }
              r4 = r3[14];
              block = 512; continue;
            case 391:
              handler = -1;
              r0 = r1[3];
              r13 = r0.jsx;
              r2 = r1[0];
              r0 = r1[1];
              r0 = r0[5];
              r0 = Reflect.apply(r2, r7, [r0]);
              r2 = r0.MeasuredDragList;
              r0 = {items: null, keyOf: null, renderRow: null, enabled: null, onDragActiveChange: null, onCommitOrder: null};
              r0.items = r10;
              r14 = r1[4];
              r0.keyOf = r14;
              r0.renderRow = r11;
              r0.enabled = r12;
              r0.onDragActiveChange = r9;
              r0.onCommitOrder = r8;
              r0 = Reflect.apply(r13, r7, [r2, r0]);
              r2 = 9;
              r3[r2] = r12;
              r2 = 10;
              r3[r2] = r11;
              r2 = 11;
              r3[r2] = r10;
              r2 = 12;
              r3[r2] = r9;
              r2 = 13;
              r3[r2] = r8;
              r2 = 14;
              r3[r2] = r0;
              r4 = r0;
            case 512:
              handler = -1;
              r0 = r3[15];
              if (!(r0 === r6)) { block = 542; continue; }
              r0 = r3[16];
              if (!(r0 === r5)) { block = 542; continue; }
              r0 = r3[17];
              if (!(r0 === r4)) { block = 542; continue; }
              r0 = r3[18];
              block = 610; continue;
            case 542:
              handler = -1;
              r1 = r1[3];
              r2 = r1.jsxs;
              r1 = {children: null};
              r8 = [];
              r8[0] = r5;
              r8[1] = r4;
              r1.children = r8;
              r1 = Reflect.apply(r2, r7, [r6, r1]);
              r2 = 15;
              r3[r2] = r6;
              r2 = 16;
              r3[r2] = r5;
              r2 = 17;
              r3[r2] = r4;
              r2 = 18;
              r3[r2] = r1;
              r0 = r1;
            case 610:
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

  // F18278 · groupKey
  function make18278(env) {
    return H.capture(function groupKey(arg1) {
      return arg1.key;
    }, env);
  }

  // F18279 · NO_LAYOUT
  function make18279(env) {
    return H.capture(function NO_LAYOUT() {
      return void 0;
    }, env);
  }

  // F28945
  function make28945(env) {
    return H.capture(function fn28945(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r2 = arg1;
      r6 = env.p;
      r3 = r6[3];
      r5 = r3.jsx;
      r3 = r6[2];
      r4 = r3.View;
      r3 = {style: null, children: null};
      r7 = r6[6];
      r7 = r7.row;
      r3.style = r7;
      r7 = env;
      r8 = r7[0];
      r10 = r6[5];
      r9 = false;
      r0 = void 0;
      r13 = void 0;
      r12 = r2;
      r11 = void 0;
      r7 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
      r3.children = r7;
      r6 = r6[4];
      if (!(typeof r6 === "function")) {
        r12 = "Trying to call a non-function";
        r6 = H.invalid(r12);
      }
      r2 = r2.key;
      r2 = Reflect.apply(r5, r0, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F28946 · t3
  function make28946(env) {
    return H.capture(function t3(arg1) {
      const value = env[2];
      return value(arg1);
    }, env);
  }

  // F28947 · t4
  function make28947(env) {
    return H.capture(function t4(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(null);
      r2 = arg1;
      r3[0] = r2;
      r4 = arg2;
      r6 = r4.ordered;
      r5 = r4.anchorIndex;
      r4 = r6.slice;
      r5 = Reflect.apply(r4, r6, [r5]);
      r4 = r5.find;
      r3 = make35079(r3);
      r6 = Reflect.apply(r4, r5, [r3]);
      r3 = r2.workspaceId;
      r1 = void 0;
      if (!(r3)) {
        return r1;
      }
      r3 = env;
      r5 = r3[1];
      r4 = r2.workspaceId;
      r0 = null;
      r0 = r6 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r6.workspaceId;
      }
      r2 = r2.deviceId;
      r2 = Reflect.apply(r5, r1, [r4, r3, r2]);
      return r2;
    }, env);
  }

  // F35079
  function make35079(env) {
    return H.capture(function fn35079(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r1 = r3.workspaceId;
      if (r1) {
        r2 = env;
        r3 = r3.deviceId;
        r2 = r2[0];
        r2 = r2.deviceId;
        r1 = r3 === r2;
      }
      return r1;
    }, env);
  }

  return make2777(void 0);
};
