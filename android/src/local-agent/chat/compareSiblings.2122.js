// Metro 2122 · compareSiblings
module.exports = function(H) {
  // F2123
  function make2123(env) {
    return H.capture(function module2122(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_compareSiblings = make14952(void 0);
      scope[3] = fn_compareSiblings;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.compareSiblings = fn_compareSiblings;
      exports.descendantLeaf = make14955(scope);
      exports.localChatRuntimes = void 0;
      exports.localMessageTree = make14954(scope);
      exports.localMessageViews = make14953(scope);
      const value2 = [];
      scope[2] = value2;
      const global_Map = H.globalValue("Map");
      const value3 = Reflect.construct(global_Map, []);
      const value4 = H.isObject(value3) ? value3 : void 0;
      exports.localChatRuntimes = value4;
      return void 0;
    }, env);
  }

  // F14952 · compareSiblings
  function make14952(env) {
    return H.capture(function compareSiblings(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = arg1;
      r1 = arg2;
      r3 = r2.sort;
      r0 = r1.sort;
      r0 = r3 - r0;
      if (!(r0)) {
        r4 = r2.at;
        r3 = r1.at;
        r0 = r4 - r3;
      }
      if (!(r0)) {
        r3 = r2.id;
        r2 = r3.localeCompare;
        r1 = r1.id;
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F14953 · localMessageViews
  function make14953(env) {
    return H.capture(function localMessageViews(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_siblingIndexById = value4.siblingIndexById;
      const get_messages = arg1.messages;
      const value5 = get_siblingIndexById(get_messages);
      scope[1] = value5;
      const value6 = value2[0];
      const value7 = value(value6);
      const get_traceActivePath = value7.traceActivePath;
      const get_messages2 = arg1.messages;
      const get_activeLeafId = arg1.activeLeafId;
      const value8 = get_traceActivePath(get_messages2, get_activeLeafId);
      const get_map = value8.map;
      const value9 = make25596(scope);
      return Reflect.apply(get_map, value8, [value9]);
    }, env);
  }

  // F14954 · localMessageTree
  function make14954(env) {
    return H.capture(function localMessageTree(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r1 = H.scope(null);
              r0 = arg1;
              r4 = void 0;
              r10 = void 0;
              r3 = make25597(r1);
              r1[3] = r3;
              r6 = globalThis;
              r2 = H.globalValue("Map");
              r7 = void 0;
              r16 = r7;
              r2 = Reflect.construct(r2, []);
              r8 = H.isObject(r2) ? r2 : r7;
              r1[0] = r8;
              r2 = r0.messages;
              r7 = r2;
              r9 = H.begin(r7);
              r2 = null;
            case 65:
              handler = -1;
              r11 = r7;
              step = H.next(r9); if (step) { r11 = step.value; } else { r9 = r11 = void 0; };
              r12 = r9;
              if (r12 === r4) { block = 145; continue; }
              handler = 138;
              r10 = r11;
              r12 = r8.get;
              r11 = r11.parentId;
              r13 = Reflect.apply(r12, r8, [r11]);
              if (!(r13 == r2)) { block = 106; continue; }
              r13 = [];
            case 106:
              handler = 138;
              r12 = r13.push;
              r11 = r10;
              r12 = Reflect.apply(r12, r13, [r11]);
              r12 = r8.set;
              r11 = r11.parentId;
              r11 = Reflect.apply(r12, r8, [r11, r13]);
              block = 65; continue;
            case 138:
              handler = -1;
              r7 = caught;
              H.close(r9, true);
              throw r7;
            case 145:
              handler = -1;
              r7 = r8.values;
              r9 = Reflect.apply(r7, r8, []);
              r7 = r9;
              r8 = H.begin(r7);
            case 160:
              handler = -1;
              r9 = r7;
              step = H.next(r8); if (step) { r11 = step.value; } else { r8 = r11 = void 0; };
              r9 = r8;
              if (r9 === r4) { block = 197; continue; }
              handler = 190;
              r10 = r11.sort;
              r9 = r5[3];
              r9 = Reflect.apply(r10, r11, [r9]);
              block = 160; continue;
            case 190:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 197:
              handler = -1;
              r6 = H.globalValue("Set");
              r7 = r5[0];
              r5 = r5[1];
              r5 = r5[0];
              r5 = Reflect.apply(r7, r4, [r5]);
              r7 = r5.traceActivePath;
              r5 = r0.messages;
              r0 = r0.activeLeafId;
              r7 = Reflect.apply(r7, r4, [r5, r0]);
              r5 = r7.map;
              r0 = make25598(r4);
              r15 = Reflect.apply(r5, r7, [r0]);
              r5 = void 0;
              r16 = r5;
              r0 = Reflect.construct(r6, [r15]);
              r0 = H.isObject(r0) ? r0 : r5;
              r1[1] = r0;
              r0 = [];
              r1[2] = r0;
              r1 = 0;
              r1 = Reflect.apply(r3, r4, [r2, r1]);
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

  // F14955 · descendantLeaf
  function make14955(env) {
    return H.capture(function descendantLeaf(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = H.scope(null);
            r6 = arg1;
            r4 = arg2;
            r7[0] = r4;
            r9 = r6.messages;
            r5 = r9.find;
            r4 = make25599(r7);
            r4 = Reflect.apply(r5, r9, [r4]);
            r7[1] = r4;
            r1 = 1;
            r2 = 0;
            r5 = r4;
            if (r5) { block = 58; continue; }
            r3 = null;
            return r3;
          case 58:
            r10 = r6.messages;
            r9 = r10.filter;
            r4 = make25600(r7);
            r10 = Reflect.apply(r9, r10, [r4]);
            r9 = r10.sort;
            r4 = r8[3];
            r9 = Reflect.apply(r9, r10, [r4]);
            r10 = r9.length;
            r4 = r5;
            if (r10 === r2) { block = 126; continue; }
            r10 = r9.length;
            r0 = r10 - r1;
            r9 = r9[r0];
            r7[1] = r9;
            r5 = r9;
            block = 58; continue;
          case 126:
            r4 = r4.id;
            return r4;
        }
      }
    }, env);
  }

  // F25596
  function make25596(env) {
    return H.capture(function fn25596(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r5 = arg1;
            r3 = {id: null, role: null, text: null, thinking: null, status: null, errorCode: null, stopped: null, attachments: null, at: null};
            r6 = r5.id;
            r3.id = r6;
            r6 = r5.role;
            r3.role = r6;
            r6 = r5.text;
            r3.text = r6;
            r6 = r5.thinking;
            r3.thinking = r6;
            r6 = r5.status;
            r3.status = r6;
            r6 = r5.errorCode;
            r3.errorCode = r6;
            r6 = r5.stopped;
            r1 = true;
            r1 = r6 === r1;
            r3.stopped = r1;
            r6 = r4[0];
            r8 = r6.attachments;
            r7 = r8.get;
            r6 = r5.id;
            r6 = Reflect.apply(r7, r8, [r6]);
            r1 = null;
            if (!(r6 == r1)) { block = 126; continue; }
            r7 = env.p;
            r6 = r7[2];
          case 126:
            r3.attachments = r6;
            r6 = r5.at;
            r3.at = r6;
            r6 = r5.steps;
            if (!r6) { block = 162; continue; }
            r6 = r5.steps;
            r6 = r6.length;
            if (r6) { block = 166; continue; }
          case 162:
            r6 = {};
            block = 185; continue;
          case 166:
            r7 = {steps: null};
            r8 = r5.steps;
            r7.steps = r8;
            r6 = r7;
          case 185:
            r10 = r3;
            r9 = r6;
            r6 = H.spread(r10, r9);
            r6 = r5.usage;
            if (r6) { block = 208; continue; }
            r6 = {};
            block = 227; continue;
          case 208:
            r7 = {usage: null};
            r8 = r5.usage;
            r7.usage = r8;
            r6 = r7;
          case 227:
            r10 = r3;
            r9 = r6;
            r6 = H.spread(r10, r9);
            r6 = r5.timing;
            if (r6) { block = 250; continue; }
            r6 = {};
            block = 269; continue;
          case 250:
            r7 = {timing: null};
            r8 = r5.timing;
            r7.timing = r8;
            r6 = r7;
          case 269:
            r10 = r3;
            r9 = r6;
            r6 = H.spread(r10, r9);
            r7 = r4[1];
            r6 = r7.get;
            r4 = r5.id;
            r8 = Reflect.apply(r6, r7, [r4]);
            r2 = r8 == r1;
            r6 = void 0;
            if (r2) { block = 312; continue; }
            r6 = r8.count;
          case 312:
            if (!(r6 == r1)) { block = 319; continue; }
            r6 = 1;
          case 319:
            H.own(r3, "siblingCount", r6);
            r6 = r7.get;
            r5 = r5.id;
            r5 = Reflect.apply(r6, r7, [r5]);
            r2 = r5 == r1;
            r4 = void 0;
            if (r2) { block = 354; continue; }
            r4 = r5.index;
          case 354:
            if (!(r4 == r1)) { block = 361; continue; }
            r4 = 1;
          case 361:
            H.own(r3, "siblingIndex", r4);
            return r3;
        }
      }
    }, env);
  }

  // F25597 · walk
  function make25597(env) {
    return H.capture(function walk(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r14 = env;
              r11 = arg1;
              r10 = arg2;
              r0 = void 0;
              r13 = void 0;
              r12 = void 0;
              r2 = r14[0];
              r1 = r2.get;
              r1 = Reflect.apply(r1, r2, [r11]);
              r2 = null;
              if (!(r1 == r2)) { block = 39; continue; }
              r1 = [];
            case 39:
              handler = -1;
              r9 = r1;
              r2 = H.begin(r9);
              r8 = 1;
              r7 = 42;
              r6 = 0;
              r5 = globalThis;
              r4 = "…";
              r3 = "";
              r1 = " ";
            case 69:
              handler = -1;
              r15 = r9;
              step = H.next(r2); if (step) { r19 = step.value; } else { r2 = r19 = void 0; };
              r15 = r2;
              if (r15 === r0) { block = 287; continue; }
              handler = 280;
              r13 = r19;
              r17 = r19.text;
              r16 = r17.replace;
              r15 = new RegExp("\\s+", "g");
              r16 = Reflect.apply(r16, r17, [r15, r1]);
              r15 = r16.trim;
              r15 = Reflect.apply(r15, r16, []);
              r12 = r15;
              r18 = r14[2];
              r17 = r18.push;
              r16 = {id: null, parentId: null, role: null, textSnippet: null, depth: null, onActivePath: null};
              r20 = r19.id;
              r16.id = r20;
              r16.parentId = r11;
              r19 = r19.role;
              r16.role = r19;
              r15 = r15.length;
              if (r15 > r7) { block = 186; continue; }
              r15 = r12;
              block = 217; continue;
            case 186:
              handler = 280;
              r20 = r12;
              r19 = r20.slice;
              r20 = Reflect.apply(r19, r20, [r6, r7]);
              r19 = H.globalValue("HermesInternal");
              r19 = r19.concat;
              r15 = Reflect.apply(r19, r3, [r20, r4]);
            case 217:
              handler = 280;
              r16.textSnippet = r15;
              r16.depth = r10;
              r21 = r14[1];
              r20 = r21.has;
              r15 = r13;
              r19 = r15.id;
              r19 = Reflect.apply(r20, r21, [r19]);
              r16.onActivePath = r19;
              r16 = Reflect.apply(r17, r18, [r16]);
              r17 = r14[3];
              r16 = r15.id;
              r15 = r10 + r8;
              r15 = Reflect.apply(r17, r0, [r16, r15]);
              block = 69; continue;
            case 280:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 287:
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

  // F25598
  function make25598(env) {
    return H.capture(function fn25598(arg1) {
      return arg1.id;
    }, env);
  }

  // F25599
  function make25599(env) {
    return H.capture(function fn25599(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F25600
  function make25600(env) {
    return H.capture(function fn25600(arg1) {
      var r0, r1, r2, r3;
      r1 = arg1;
      r2 = r1.parentId;
      r1 = env;
      r3 = r1[1];
      r0 = null;
      r0 = r3 == r0;
      r1 = void 0;
      if (!(r0)) {
        r1 = r3.id;
      }
      r0 = r2 === r1;
      return r0;
    }, env);
  }

  return make2123(void 0);
};
