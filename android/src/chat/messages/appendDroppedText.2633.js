// Metro 2633 · appendDroppedText
module.exports = function(H) {
  // F2634
  function make2634(env) {
    return H.capture(function module2633(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[4] = make17728(scope);
      scope[5] = make17734(void 0);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.appendDroppedText = make17737(void 0);
      exports.attachDragSource = make17731(scope);
      exports.attachDropZone = make17730(scope);
      exports.droppedFilesOf = make17736(void 0);
      exports.isDragDropSupported = make17729(scope);
      exports.registerDragPayload = make17735(scope);
      exports.subscribeDragDrop = make17733(scope);
      exports.subscribeDragOver = make17732(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      scope[0] = imported;
      scope[1] = "dsh.dragdrop.payloadRequest";
      scope[2] = "dsh.dragdrop.drop";
      scope[3] = "dsh.dragdrop.over";
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[6] = value4;
      scope[7] = null;
      const global_Set = H.globalValue("Set");
      const value5 = Reflect.construct(global_Set, []);
      const value6 = H.isObject(value5) ? value5 : void 0;
      scope[8] = value6;
      scope[9] = 64;
      return void 0;
    }, env);
  }

  // F17728 · dragNative
  function make17728(env) {
    return H.capture(function dragNative() {
      const value = env[0];
      const get_NativeModules = value.NativeModules;
      return get_NativeModules.DSHDragDrop;
    }, env);
  }

  // F17729 · isDragDropSupported
  function make17729(env) {
    return H.capture(function isDragDropSupported() {
      return false;
    }, env);
  }

  // F17730 · attachDropZone
  function make17730(env) {
    return H.capture(function attachDropZone(arg1) {
      return make28179(void 0);
    }, env);
  }

  // F17731 · attachDragSource
  function make17731(env) {
    return H.capture(function attachDragSource(arg1, arg2) {
      return make28180(void 0);
    }, env);
  }

  // F17732 · subscribeDragOver
  function make17732(env) {
    return H.capture(function subscribeDragOver(arg1) {
      const scope = H.scope(null);
      scope[0] = arg1;
      return make28181(void 0);
    }, env);
  }

  // F17733 · subscribeDragDrop
  function make17733(env) {
    return H.capture(function subscribeDragDrop(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      return make28182(void 0);
    }, env);
  }

  // F17734 · toDragDropItems
  function make17734(env) {
    return H.capture(function toDragDropItems(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = arg1;
              r6 = void 0;
              r8 = void 0;
              r7 = void 0;
              r0 = globalThis;
              r2 = H.globalValue("Array");
              r0 = r2.isArray;
              r2 = Reflect.apply(r0, r2, [r1]);
              r0 = [];
              if (r2) { block = 36; continue; }
              return r0;
            case 36:
              handler = -1;
              r5 = r1;
              r2 = H.begin(r5);
              r4 = "";
              r3 = "text";
              r1 = "file";
            case 54:
              handler = -1;
              r9 = r5;
              step = H.next(r2); if (step) { r9 = step.value; } else { r2 = r9 = void 0; };
              r10 = r2;
              if (r10 === r6) { block = 289; continue; }
              handler = 282;
              r8 = r9;
              if (!r9) { block = 277; continue; }
              r9 = r8;
              if (!(typeof r9 === "object")) { block = 277; continue; }
              r9 = r8;
              r7 = r9;
              r9 = r9.kind;
              if (!(r9 === r1)) { block = 133; continue; }
              r9 = r7;
              r9 = r9.uri;
              if (!(typeof r9 === "string")) { block = 133; continue; }
              r9 = r7;
              r9 = r9.uri;
              if (r9) { block = 209; continue; }
            case 133:
              handler = 282;
              r9 = r7;
              r9 = r9.kind;
              if (!(r9 === r3)) { block = 272; continue; }
              r9 = r7;
              r9 = r9.text;
              if (!(typeof r9 === "string")) { block = 272; continue; }
              r9 = r7;
              r9 = r9.text;
              if (!r9) { block = 272; continue; }
              r10 = r0.push;
              r9 = {kind: "text", text: null};
              r11 = r7;
              r11 = r11.text;
              r9.text = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
              block = 272; continue;
            case 209:
              handler = 282;
              r10 = r0.push;
              r9 = r7;
              r9 = r9.name;
              r11 = r4;
              if (!(typeof r9 === "string")) { block = 241; continue; }
              r9 = r7;
              r11 = r9.name;
            case 241:
              handler = 282;
              r9 = {kind: "file", name: null, uri: null};
              r9.name = r11;
              r11 = r7;
              r11 = r11.uri;
              r9.uri = r11;
              r9 = Reflect.apply(r10, r0, [r9]);
            case 272:
              handler = 282;
              block = 54; continue;
            case 277:
              handler = 282;
              block = 54; continue;
            case 282:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 289:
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

  // F17735 · registerDragPayload
  function make17735(env) {
    return H.capture(function registerDragPayload(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      return make28183(void 0);
    }, env);
  }

  // F17736 · droppedFilesOf
  function make17736(env) {
    return H.capture(function droppedFilesOf(arg1) {
      const get_flatMap = arg1.flatMap;
      const value = make28184(void 0);
      return Reflect.apply(get_flatMap, arg1, [value]);
    }, env);
  }

  // F17737 · appendDroppedText
  function make17737(env) {
    return H.capture(function appendDroppedText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r3 = arg1;
      r4 = arg2;
      r2 = r4.flatMap;
      r0 = void 0;
      r1 = make28185(r0);
      r2 = Reflect.apply(r2, r4, [r1]);
      r1 = r2.join;
      r6 = "\n";
      r2 = Reflect.apply(r1, r2, [r6]);
      r1 = r2.trim;
      r5 = Reflect.apply(r1, r2, []);
      if (!(r5)) {
        return r3;
      }
      r2 = r3.replace;
      r4 = "";
      r1 = new RegExp("\\s+$", "");
      r3 = Reflect.apply(r2, r3, [r1, r4]);
      r1 = globalThis;
      r1 = H.globalValue("HermesInternal");
      r2 = r1.concat;
      if (!(r3)) {
        r1 = Reflect.apply(r2, r4, [r5, r6]);
      } else {
        r11 = r4;
        r10 = r3;
        r9 = r6;
        r8 = r5;
        r7 = r6;
        r1 = Reflect.apply(r2, r11, [r10, r9, r8, r7]);
      }
      return r1;
    }, env);
  }

  // F28179
  function make28179(env) {
    return H.capture(function fn28179() {
      return void 0;
    }, env);
  }

  // F28180
  function make28180(env) {
    return H.capture(function fn28180() {
      return void 0;
    }, env);
  }

  // F28181
  function make28181(env) {
    return H.capture(function fn28181() {
      return void 0;
    }, env);
  }

  // F28182
  function make28182(env) {
    return H.capture(function fn28182() {
      return void 0;
    }, env);
  }

  // F28183
  function make28183(env) {
    return H.capture(function fn28183() {
      return void 0;
    }, env);
  }

  // F28184
  function make28184(env) {
    return H.capture(function fn28184(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.kind;
      r0 = "file";
      if (!(r2 === r0)) {
        r0 = [];
      } else {
        r2 = {name: null, uri: null};
        r3 = r1.name;
        r2.name = r3;
        r1 = r1.uri;
        r2.uri = r1;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F28185
  function make28185(env) {
    return H.capture(function fn28185(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r2 = r1.kind;
      r0 = "text";
      if (!(r2 === r0)) {
        r0 = [];
      } else {
        r2 = r1.text;
        r1 = [];
        r1[0] = r2;
        r0 = r1;
      }
      return r0;
    }, env);
  }

  return make2634(void 0);
};
