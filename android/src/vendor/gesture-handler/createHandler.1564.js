// Metro 1564 · createHandler
module.exports = function(H) {
  // F1565
  function make1565(env) {
    return H.capture(function module1564(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make11384(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      const get_default2 = imported3.default;
      const value7 = dependencies[4];
      const imported4 = metroRequire(value7);
      const value8 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value8;
      const value9 = dependencies[3];
      const imported5 = metroRequire(value9);
      const get_default3 = imported5.default;
      const value10 = dependencies[5];
      const imported6 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[4] = value11;
      const value12 = dependencies[3];
      const imported7 = metroRequire(value12);
      const get_default4 = imported7.default;
      const value13 = dependencies[6];
      const imported8 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported7, [imported8]);
      scope[5] = value14;
      const value15 = dependencies[7];
      metroRequire(value15);
      const value16 = dependencies[8];
      const imported9 = metroRequire(value16);
      const get_customDirectEventTypes = imported9.customDirectEventTypes;
      const value17 = {registrationName: "onGestureHandlerEvent"};
      get_customDirectEventTypes.topGestureHandlerEvent = value17;
      scope[6] = true;
      const value18 = {};
      const value19 = dependencies[9];
      const imported10 = metroRequire(value19);
      const get_State = imported10.State;
      const get_UNDETERMINED = get_State.UNDETERMINED;
      H.own(value18, get_UNDETERMINED, void 0, true);
      const value20 = dependencies[9];
      const imported11 = metroRequire(value20);
      const get_State2 = imported11.State;
      const get_BEGAN = get_State2.BEGAN;
      H.own(value18, get_BEGAN, "onBegan", true);
      const value21 = dependencies[9];
      const imported12 = metroRequire(value21);
      const get_State3 = imported12.State;
      const get_FAILED = get_State3.FAILED;
      H.own(value18, get_FAILED, "onFailed", true);
      const value22 = dependencies[9];
      const imported13 = metroRequire(value22);
      const get_State4 = imported13.State;
      const get_CANCELLED = get_State4.CANCELLED;
      H.own(value18, get_CANCELLED, "onCancelled", true);
      const value23 = dependencies[9];
      const imported14 = metroRequire(value23);
      const get_State5 = imported14.State;
      const get_ACTIVE = get_State5.ACTIVE;
      H.own(value18, get_ACTIVE, "onActivated", true);
      const value24 = dependencies[9];
      const imported15 = metroRequire(value24);
      const get_State6 = imported15.State;
      const get_END = get_State6.END;
      H.own(value18, get_END, "onEnded", true);
      scope[7] = value18;
      scope[8] = 1;
      return void 0;
    }, env);
  }

  // F11384 · createHandler
  function make11384(env) {
    return H.capture(function createHandler(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r4 = H.scope(env);
      r1 = arg1;
      r3 = r1.name;
      r4[0] = r3;
      r2 = r1.allowedProps;
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r2 = [];
      }
      r4[1] = r2;
      r2 = r1.config;
      if (!(!(r2 === r0))) {
        r2 = {};
      }
      r4[2] = r2;
      r2 = r1.transformProps;
      r4[3] = r2;
      r1 = r1.customNativeProps;
      if (!(!(r1 === r0))) {
        r1 = [];
      }
      r2 = env;
      r4[4] = r1;
      r4[5] = r0;
      r1 = r2[2];
      r1 = r1.Component;
      r1 = H.derived(make23116(r4), r1); r5 = r1.prototype;
      r7 = r5;
      r6 = "componentDidMount";
      r5 = make23117(r4);
      H.own(r7, r6, r5, false);
      r6 = "componentDidUpdate";
      r5 = make23118(r2);
      H.own(r7, r6, r5, false);
      r6 = "componentWillUnmount";
      r5 = make23119(r2);
      H.own(r7, r6, r5, false);
      r6 = "update";
      r5 = make23120(r4);
      H.own(r7, r6, r5, false);
      r6 = "setNativeProps";
      r5 = make23121(r4);
      H.own(r7, r6, r5, false);
      r6 = "render";
      r5 = make23122(r4);
      H.own(r7, r6, r5, false);
      r4[5] = r1;
      r4[6] = r1;
      H.own(r1, "displayName", r3);
      r2 = r2[4];
      r2 = r2.default;
      H.own(r1, "contextType", r2);
      return r1;
    }, env);
  }

  // F23116 · Handler
  function make23116(env) {
    return H.capture(function Handler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r5 = new.target;
            r2 = env;
            r2 = r2[6];
            r2 = H.proto(r2);
            r4 = void 0;
            r10 = r4;
            r9 = r3;
            r2 = Reflect.construct(r2, [r9], r5);
            r2 = H.isObject(r2) ? r2 : r4;
            r4 = H.EMPTY;
            if (r4 !== H.EMPTY) H.invalid('Repeated super call');
            r4 = H.scope(env);
            r4[0] = r2;
            r0 = -1;
            H.own(r2, "handlerTag", r0);
            r5 = make32006(r4);
            H.own(r2, "onGestureHandlerEvent", r5);
            r5 = make32007(r4);
            H.own(r2, "onGestureHandlerStateChange", r5);
            r5 = make32008(r4);
            H.own(r2, "refHandler", r5);
            r5 = make32009(r4);
            H.own(r2, "createGestureHandler", r5);
            r5 = make32010(r4);
            H.own(r2, "attachGestureHandler", r5);
            r4 = make32011(r4);
            H.own(r2, "setGestureHandlerConfig", r4);
            r4 = {};
            r2.config = r4;
            r4 = env.p;
            r6 = r4[2];
            r5 = r6.createRef;
            r5 = Reflect.apply(r5, r6, []);
            r2.propsRef = r5;
            r5 = r6.createRef;
            r5 = Reflect.apply(r5, r6, []);
            r2.isMountedRef = r5;
            r5 = {allowTouches: null};
            r1 = r4[6];
            r5.allowTouches = r1;
            r2.state = r5;
            r5 = r3.id;
            if (!r5) { block = 267; continue; }
            r5 = r4[0];
            r4 = r4[1];
            r6 = r4[10];
            r1 = void 0;
            r6 = Reflect.apply(r5, r1, [r6]);
            r7 = r6.handlerIDToTag;
            r6 = r3.id;
            r6 = r7[r6];
            if (!(r6 === r1)) { block = 269; continue; }
            r4 = r4[10];
            r4 = Reflect.apply(r5, r1, [r4]);
            r6 = r4.handlerIDToTag;
            r5 = r3.id;
            r4 = r2.handlerTag;
            r6[r5] = r4;
          case 267:
            return r2;
          case 269:
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r6 = r3.id;
            r2 = H.globalValue("HermesInternal");
            r5 = r2.concat;
            r3 = "\" already registered";
            r2 = "Handler with ID \"";
            r9 = Reflect.apply(r5, r2, [r6, r3]);
            r3 = void 0;
            r10 = r3;
            r2 = Reflect.construct(r4, [r9]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F23117 · componentDidMount
  function make23117(env) {
    return H.capture(function componentDidMount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      r4 = this;
      r2 = env.p;
      r5 = H.scope(r2);
      r5[0] = r4;
      r7 = r4.props;
      r3 = r4.isMountedRef;
      r1 = true;
      r3.current = r1;
      r10 = r7.simultaneousHandlers;
      r3 = globalThis;
      r8 = H.globalValue("Array");
      r6 = r8.isArray;
      r6 = Reflect.apply(r6, r8, [r10]);
      if (!(r6)) {
        r6 = r10;
        if (r6) {
          r8 = r10.current;
          r1 = null;
          r6 = r8 === r1;
        }
      } else {
        r9 = r10.some;
        r1 = void 0;
        r8 = make32005(r1);
        r6 = Reflect.apply(r9, r10, [r8]);
      }
      if (!(r6)) {
        r10 = r7.waitFor;
        r8 = H.globalValue("Array");
        r7 = r8.isArray;
        r7 = Reflect.apply(r7, r8, [r10]);
        if (!(r7)) {
          r7 = r10;
          if (r7) {
            r8 = r10.current;
            r1 = null;
            r7 = r8 === r1;
          }
        } else {
          r9 = r10.some;
          r1 = void 0;
          r8 = make32005(r1);
          r7 = Reflect.apply(r9, r10, [r8]);
        }
        r6 = r7;
      }
      if (r6) {
        r7 = r2[0];
        r6 = r2[1];
        r6 = r6[11];
        r1 = void 0;
        r6 = Reflect.apply(r7, r1, [r6]);
        r6 = r6.ghQueueMicrotask;
        r5 = make32012(r5);
        r5 = Reflect.apply(r6, r1, [r5]);
      }
      r5 = env;
      r7 = r4.createGestureHandler;
      r8 = r2[0];
      r6 = r2[1];
      r6 = r6[12];
      r1 = void 0;
      r6 = Reflect.apply(r8, r1, [r6]);
      r10 = r6.filterConfig;
      r8 = r5[3];
      r6 = r4.props;
      if (!(r8)) {
        r9 = r6;
      } else {
        r9 = Reflect.apply(r8, r1, [r6]);
      }
      r12 = r5[1];
      r8 = [];
      r11 = 0;
      r13 = r8;
      r11 = H.append(r13, r12, r11);
      r12 = r5[4];
      r13 = r8;
      r0 = H.append(r13, r12, r11);
      r6 = r5[2];
      r6 = Reflect.apply(r10, r1, [r9, r8, r6]);
      r6 = Reflect.apply(r7, r4, [r6]);
      r6 = r4.viewNode;
      if (!(r6)) {
        r6 = H.globalValue("Error");
        r5 = r5[5];
        r8 = r5.displayName;
        r3 = H.globalValue("HermesInternal");
        r7 = r3.concat;
        r5 = ". Note that old API doesn't support functional components.";
        r3 = "[Gesture Handler] Failed to obtain view for ";
        r13 = Reflect.apply(r7, r3, [r8, r5]);
        r5 = void 0;
        r14 = r5;
        r3 = Reflect.construct(r6, [r13]);
        r3 = H.isObject(r3) ? r3 : r5;
        throw r3;
      }
      r3 = r4.attachGestureHandler;
      r2 = r2[3];
      r5 = r2.default;
      r2 = r4.viewNode;
      r2 = Reflect.apply(r5, r1, [r2]);
      r2 = Reflect.apply(r3, r4, [r2]);
      return r1;
    }, env);
  }

  // F23118 · componentDidUpdate
  function make23118(env) {
    return H.capture(function componentDidUpdate() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = this;
      r4 = env;
      r2 = r4[3];
      r5 = r2.default;
      r2 = r3.viewNode;
      r1 = void 0;
      r5 = Reflect.apply(r5, r1, [r2]);
      r2 = r3.viewTag;
      if (!(r2 === r5)) {
        r2 = r3.attachGestureHandler;
        r2 = Reflect.apply(r2, r3, [r5]);
      }
      r2 = r3.update;
      r0 = r4[8];
      r2 = Reflect.apply(r2, r3, [r0]);
      return r1;
    }, env);
  }

  // F23119 · componentWillUnmount
  function make23119(env) {
    return H.capture(function componentWillUnmount() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = this;
      r3 = r4.inspectorToggleListener;
      r0 = null;
      if (!(r3 == r0)) {
        r2 = r3.remove;
        r2 = Reflect.apply(r2, r3, []);
      }
      r5 = env;
      r2 = r4.isMountedRef;
      r0 = false;
      r2.current = r0;
      r3 = r5[0];
      r2 = r5[1];
      r6 = r2[10];
      r0 = void 0;
      r6 = Reflect.apply(r3, r0, [r6]);
      r7 = r6.unregisterOldGestureHandler;
      r6 = r4.handlerTag;
      r6 = Reflect.apply(r7, r0, [r6]);
      r5 = r5[5];
      r7 = r5.default;
      r6 = r7.dropGestureHandler;
      r5 = r4.handlerTag;
      r5 = Reflect.apply(r6, r7, [r5]);
      r5 = r2[12];
      r5 = Reflect.apply(r3, r0, [r5]);
      r5 = r5.scheduleFlushOperations;
      r5 = Reflect.apply(r5, r0, []);
      r5 = r4.props;
      r6 = r5.id;
      if (r6) {
        r5 = r2[10];
        r5 = Reflect.apply(r3, r0, [r5]);
        r5 = r5.handlerIDToTag;
        r1 = delete r5[r6];
      }
      r2 = r2[13];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.MountRegistry;
      r2 = r3.gestureHandlerWillUnmount;
      r2 = Reflect.apply(r2, r3, [r4]);
      return r0;
    }, env);
  }

  // F23120 · update
  function make23120(env) {
    return H.capture(function update(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = this;
            r2 = H.scope(null);
            r2[1] = r6;
            r4 = arg1;
            r2[0] = r4;
            r3 = r6.isMountedRef;
            r3 = r3.current;
            if (r3) { block = 38; continue; }
            r1 = void 0;
            return r1;
          case 38:
            r7 = r6.props;
            r10 = r7.simultaneousHandlers;
            r3 = globalThis;
            r8 = H.globalValue("Array");
            r5 = r8.isArray;
            r5 = Reflect.apply(r5, r8, [r10]);
            if (r5) { block = 89; continue; }
            r5 = r10;
            if (!r5) { block = 87; continue; }
            r8 = r10.current;
            r1 = null;
            r5 = r8 === r1;
          case 87:
            block = 106; continue;
          case 89:
            r9 = r10.some;
            r1 = void 0;
            r8 = make32005(r1);
            r5 = Reflect.apply(r9, r10, [r8]);
          case 106:
            if (r5) { block = 173; continue; }
            r9 = r7.waitFor;
            r7 = H.globalValue("Array");
            r3 = r7.isArray;
            r3 = Reflect.apply(r3, r7, [r9]);
            if (r3) { block = 153; continue; }
            r3 = r9;
            if (!r3) { block = 151; continue; }
            r7 = r9.current;
            r1 = null;
            r3 = r7 === r1;
          case 151:
            block = 170; continue;
          case 153:
            r8 = r9.some;
            r1 = void 0;
            r7 = make32005(r1);
            r3 = Reflect.apply(r8, r9, [r7]);
          case 170:
            r5 = r3;
          case 173:
            r3 = env.p;
            if (!r5) { block = 188; continue; }
            r0 = 0;
            if (r4 > r0) { block = 320; continue; }
          case 188:
            r5 = env;
            r7 = r3[0];
            r4 = r3[1];
            r8 = r4[12];
            r1 = void 0;
            r8 = Reflect.apply(r7, r1, [r8]);
            r10 = r8.filterConfig;
            r11 = r5[3];
            r8 = r6.props;
            if (r11) { block = 233; continue; }
            r9 = r8;
            block = 238; continue;
          case 233:
            r9 = Reflect.apply(r11, r1, [r8]);
          case 238:
            r13 = r5[1];
            r8 = [];
            r12 = 0;
            r14 = r8;
            r12 = H.append(r14, r13, r12);
            r13 = r5[4];
            r14 = r8;
            r0 = H.append(r14, r13, r12);
            r5 = r5[2];
            r5 = Reflect.apply(r10, r1, [r9, r8, r5]);
            r4 = r4[16];
            r4 = Reflect.apply(r7, r1, [r4]);
            r7 = r4.deepEqual;
            r4 = r6.config;
            r4 = Reflect.apply(r7, r1, [r4, r5]);
            if (r4) { block = 355; continue; }
            r4 = r6.setGestureHandlerConfig;
            r4 = Reflect.apply(r4, r6, [r5]);
            block = 355; continue;
          case 320:
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[11];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r3 = r3.ghQueueMicrotask;
            r2 = make32013(r2);
            r2 = Reflect.apply(r3, r1, [r2]);
          case 355:
            r1 = void 0;
            return r1;
        }
      }
    }, env);
  }

  // F23121 · setNativeProps
  function make23121(env) {
    return H.capture(function setNativeProps(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = this;
      r2 = env;
      r7 = {};
      r9 = r4.props;
      r10 = r7;
      r3 = H.spread(r10, r9);
      r9 = arg1;
      r10 = r7;
      r3 = H.spread(r10, r9);
      r3 = env.p;
      r5 = r3[0];
      r3 = r3[1];
      r3 = r3[12];
      r1 = void 0;
      r3 = Reflect.apply(r5, r1, [r3]);
      r6 = r3.filterConfig;
      r3 = r2[3];
      r5 = r7;
      if (r3) {
        r5 = Reflect.apply(r3, r1, [r7]);
      }
      r9 = r2[1];
      r3 = [];
      r8 = 0;
      r10 = r3;
      r8 = H.append(r10, r9, r8);
      r9 = r2[4];
      r10 = r3;
      r0 = H.append(r10, r9, r8);
      r2 = r2[2];
      r3 = Reflect.apply(r6, r1, [r5, r3, r2]);
      r2 = r4.setGestureHandlerConfig;
      r2 = Reflect.apply(r2, r4, [r3]);
      return r1;
    }, env);
  }

  // F23122 · render
  function make23122(env) {
    return H.capture(function render() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r8 = this;
              r3 = void 0;
              r9 = void 0;
              r4 = r8.onGestureHandlerEvent;
              r0 = r8.props;
              r1 = r0.onGestureEvent;
              r0 = r0.onGestureHandlerEvent;
              if (!r1) { block = 41; continue; }
              if (!(typeof r1 === "function")) { block = 89; continue; }
            case 41:
              handler = -1;
              r2 = r4;
              if (!r0) { block = 98; continue; }
              r2 = r4;
              if (typeof r0 === "function") { block = 98; continue; }
              r4 = globalThis;
              r6 = H.globalValue("Error");
              r5 = void 0;
              r16 = "Nesting touch handlers with native animated driver is not supported yet";
              r17 = r5;
              r4 = Reflect.construct(r6, [r16]);
              r4 = H.isObject(r4) ? r4 : r5;
              throw r4;
            case 89:
              handler = -1;
              r2 = r1;
              if (r0) { block = 593; continue; }
            case 98:
              handler = -1;
              r5 = r8.onGestureHandlerStateChange;
              r0 = r8.props;
              r4 = r0.onHandlerStateChange;
              r0 = r0.onGestureHandlerStateChange;
              if (!r4) { block = 132; continue; }
              if (!(typeof r4 === "function")) { block = 180; continue; }
            case 132:
              handler = -1;
              r1 = r5;
              if (!r0) { block = 189; continue; }
              r1 = r5;
              if (typeof r0 === "function") { block = 189; continue; }
              r5 = globalThis;
              r7 = H.globalValue("Error");
              r6 = void 0;
              r16 = "Nesting touch handlers with native animated driver is not supported yet";
              r17 = r6;
              r5 = Reflect.construct(r7, [r16]);
              r5 = H.isObject(r5) ? r5 : r6;
              throw r5;
            case 180:
              handler = -1;
              r1 = r4;
              if (r0) { block = 562; continue; }
            case 189:
              handler = -1;
              r0 = r8.state;
              r4 = r0.allowTouches;
              r0 = void 0;
              if (!r4) { block = 208; continue; }
              r0 = r2;
            case 208:
              handler = -1;
              r7 = {onGestureHandlerEvent: null, onGestureHandlerStateChange: null};
              r7.onGestureHandlerEvent = r0;
              r0 = r8.state;
              r2 = r0.allowTouches;
              r0 = void 0;
              if (!r2) { block = 237; continue; }
              r0 = r1;
            case 237:
              handler = -1;
              r4 = env;
              r7.onGestureHandlerStateChange = r0;
              r0 = r8.propsRef;
              r0.current = r7;
              r10 = null;
              r9 = null;
              handler = 473;
              r11 = env.p;
              r6 = r11[2];
              r2 = r6.Children;
              r1 = r2.only;
              r0 = r8.props;
              r0 = r0.children;
              r9 = Reflect.apply(r1, r2, [r0]);
              handler = -1;
              r5 = r9;
              r0 = r5.props;
              r2 = r0.children;
              r1 = r6.cloneElement;
              r0 = {ref: null, collapsable: false};
              r12 = r8.refHandler;
              r0.ref = r12;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[16];
              r11 = Reflect.apply(r12, r3, [r11]);
              r11 = r11.isTestEnv;
              r11 = Reflect.apply(r11, r3, []);
              if (r11) { block = 367; continue; }
              r11 = {};
              block = 412; continue;
            case 367:
              handler = -1;
              r12 = {handlerType: null, handlerTag: null, enabled: null};
              r13 = r4[0];
              r12.handlerType = r13;
              r13 = r8.handlerTag;
              r12.handlerTag = r13;
              r13 = r8.props;
              r13 = r13.enabled;
              r12.enabled = r13;
              r11 = r12;
            case 412:
              handler = -1;
              r16 = r0;
              r15 = r11;
              r11 = H.spread(r16, r15);
              r8 = r8.props;
              r8 = r8.testID;
              if (!(r8 == r10)) { block = 448; continue; }
              r9 = r9.props;
              r8 = r9.testID;
            case 448:
              handler = -1;
              H.own(r0, "testID", r8);
              r16 = r0;
              r15 = r7;
              r7 = H.spread(r16, r15);
              r0 = Reflect.apply(r1, r6, [r5, r0, r2]);
              return r0;
            case 473:
              handler = -1;
              r0 = caught;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = env.p;
              r5 = r1[0];
              r1 = r1[1];
              r1 = r1[16];
              r1 = Reflect.apply(r5, r3, [r1]);
              r1 = r1.tagMessage;
              r6 = r4[0];
              r0 = H.globalValue("HermesInternal");
              r5 = r0.concat;
              r4 = " got more than one view as a child. If you want the gesture to work on multiple views, wrap them with a common parent and attach the gesture to that view.";
              r0 = "";
              r0 = Reflect.apply(r5, r0, [r6, r4]);
              r16 = Reflect.apply(r1, r3, [r0]);
              r1 = void 0;
              r17 = r1;
              r0 = Reflect.construct(r2, [r16]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 562:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r16 = "Nesting touch handlers with native animated driver is not supported yet";
              r17 = r1;
              r0 = Reflect.construct(r2, [r16]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 593:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r16 = "Nesting touch handlers with native animated driver is not supported yet";
              r17 = r1;
              r0 = Reflect.construct(r2, [r16]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32005
  function make32005(env) {
    return H.capture(function fn32005(arg1) {
      var r0, r1, r2;
      r2 = arg1;
      r1 = r2;
      if (r1) {
        r2 = r2.current;
        r0 = null;
        r1 = r2 === r0;
      }
      return r1;
    }, env);
  }

  // F32006 · onGestureHandlerEvent
  function make32006(env) {
    return H.capture(function onGestureHandlerEvent(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = arg1;
            r1 = r3.nativeEvent;
            r4 = r1.handlerTag;
            r1 = env;
            r1 = r1[0];
            r2 = r1.handlerTag;
            if (r4 === r2) { block = 55; continue; }
            r4 = r1.props;
            r2 = r4.onGestureHandlerEvent;
            r0 = null;
            if (r2 == r0) { block = 96; continue; }
            r2 = Reflect.apply(r2, r4, [r3]);
            block = 96; continue;
          case 55:
            r2 = r1.props;
            r2 = r2.onGestureEvent;
            if (!(typeof r2 === "function")) { block = 96; continue; }
            r2 = r1.props;
            r1 = r2.onGestureEvent;
            r0 = null;
            if (r1 == r0) { block = 96; continue; }
            r1 = Reflect.apply(r1, r2, [r3]);
          case 96:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32007 · onGestureHandlerStateChange
  function make32007(env) {
    return H.capture(function onGestureHandlerStateChange(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = arg1;
            r1 = r2.nativeEvent;
            r4 = r1.handlerTag;
            r1 = env;
            r3 = r1[0];
            r1 = r3.handlerTag;
            if (r4 === r1) { block = 55; continue; }
            r4 = r3.props;
            r1 = r4.onGestureHandlerStateChange;
            r0 = null;
            if (r1 == r0) { block = 150; continue; }
            r1 = Reflect.apply(r1, r4, [r2]);
            block = 150; continue;
          case 55:
            r1 = r3.props;
            r1 = r1.onHandlerStateChange;
            if (!(typeof r1 === "function")) { block = 96; continue; }
            r4 = r3.props;
            r1 = r4.onHandlerStateChange;
            r0 = null;
            if (r1 == r0) { block = 96; continue; }
            r1 = Reflect.apply(r1, r4, [r2]);
          case 96:
            r1 = r2.nativeEvent;
            r4 = r1.state;
            r1 = env.p.p;
            r1 = r1[7];
            r4 = r1[r4];
            r1 = r4;
            if (!r1) { block = 132; continue; }
            r3 = r3.props;
            r1 = r3[r4];
          case 132:
            if (!r1) { block = 150; continue; }
            if (!(typeof r1 === "function")) { block = 150; continue; }
            r0 = void 0;
            r1 = Reflect.apply(r1, r0, [r2]);
          case 150:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F32008 · refHandler
  function make32008(env) {
    return H.capture(function refHandler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r3 = arg1;
      r2 = env;
      r2 = r2[0];
      r2.viewNode = r3;
      r4 = env.p.p;
      r4 = r4[2];
      r5 = r4.Children;
      r4 = r5.only;
      r2 = r2.props;
      r2 = r2.children;
      r2 = Reflect.apply(r4, r5, [r2]);
      r4 = r2.props;
      r0 = null;
      r1 = r4 == r0;
      r0 = void 0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r4.ref;
      }
      if (!(r2)) {
        return r0;
      }
      if (!(typeof r2 === "function")) {
        r2.current = r3;
      } else {
        r2 = Reflect.apply(r2, r0, [r3]);
      }
      return r0;
    }, env);
  }

  // F32009 · createGestureHandler
  function make32009(env) {
    return H.capture(function createGestureHandler(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env.p.p;
      const value3 = value2[0];
      const value4 = value2[1];
      const value5 = value4[14];
      const value6 = value3(value5);
      const get_getNextHandlerTag = value6.getNextHandlerTag;
      const value7 = get_getNextHandlerTag();
      value.handlerTag = value7;
      value.config = arg1;
      const value8 = value2[5];
      const get_default = value8.default;
      const get_createGestureHandler = get_default.createGestureHandler;
      const get_p = env.p;
      const value9 = get_p[0];
      const get_handlerTag = value.handlerTag;
      Reflect.apply(get_createGestureHandler, get_default, [value9, get_handlerTag, arg1]);
      const get_default2 = value8.default;
      const get_configureRelations = get_default2.configureRelations;
      const get_handlerTag2 = value.handlerTag;
      const value10 = value4[12];
      const value11 = value3(value10);
      const get_selectProperties = value11.selectProperties;
      const value12 = ["waitFor", "simultaneousHandlers", "blocksHandlers"];
      const value13 = get_selectProperties(arg1, value12);
      Reflect.apply(get_configureRelations, get_default2, [get_handlerTag2, value13]);
      return void 0;
    }, env);
  }

  // F32010 · attachGestureHandler
  function make32010(env) {
    return H.capture(function attachGestureHandler(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r11 = arg1;
            r7 = r4[0];
            r7.viewTag = r11;
            r8 = env.p.p;
            r6 = r8[0];
            r5 = r8[1];
            r9 = r5[10];
            r1 = void 0;
            r9 = Reflect.apply(r6, r1, [r9]);
            r12 = r9.registerOldGestureHandler;
            r10 = r7.handlerTag;
            r9 = {onGestureEvent: null, onGestureStateChange: null};
            r13 = r7.onGestureHandlerEvent;
            r9.onGestureEvent = r13;
            r13 = r7.onGestureHandlerStateChange;
            r9.onGestureStateChange = r13;
            r9 = Reflect.apply(r12, r1, [r10, r9]);
            r9 = r7.props;
            r0 = null;
            r2 = r9 == r0;
            r10 = void 0;
            if (r2) { block = 104; continue; }
            r10 = r9.onGestureEvent;
          case 104:
            r9 = r10;
            if (!r9) { block = 132; continue; }
            r12 = "current";
            r2 = r12 in r10;
            if (r2) { block = 129; continue; }
            r12 = "workletEventHandler";
            r2 = r12 in r10;
          case 129:
            r9 = r2;
          case 132:
            r12 = r7.props;
            r0 = r12 == r0;
            r14 = void 0;
            if (r0) { block = 152; continue; }
            r14 = r12.onHandlerStateChange;
          case 152:
            r12 = r14;
            if (!r12) { block = 180; continue; }
            r13 = "current";
            r0 = r13 in r14;
            if (r0) { block = 177; continue; }
            r13 = "workletEventHandler";
            r0 = r13 in r14;
          case 177:
            r12 = r0;
          case 180:
            if (r9) { block = 186; continue; }
            r9 = r12;
          case 186:
            if (r9) { block = 249; continue; }
            if (!r10) { block = 203; continue; }
            r9 = "__isNative";
            r0 = r9 in r10;
            if (r0) { block = 226; continue; }
          case 203:
            r9 = r5[15];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.ActionType;
            r10 = r9.JS_FUNCTION_OLD_API;
            block = 270; continue;
          case 226:
            r9 = r5[15];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.ActionType;
            r10 = r9.NATIVE_ANIMATED_EVENT;
            block = 270; continue;
          case 249:
            r9 = r5[15];
            r9 = Reflect.apply(r6, r1, [r9]);
            r9 = r9.ActionType;
            r10 = r9.REANIMATED_WORKLET;
          case 270:
            r8 = r8[5];
            r9 = r8.default;
            r8 = r9.attachGestureHandler;
            r7 = r7.handlerTag;
            r7 = Reflect.apply(r8, r9, [r7, r11, r10]);
            r7 = r5[12];
            r7 = Reflect.apply(r6, r1, [r7]);
            r7 = r7.scheduleFlushOperations;
            r7 = Reflect.apply(r7, r1, []);
            r5 = r5[11];
            r5 = Reflect.apply(r6, r1, [r5]);
            r5 = r5.ghQueueMicrotask;
            r4 = make36694(r4);
            r4 = Reflect.apply(r5, r1, [r4]);
            return r1;
        }
      }
    }, env);
  }

  // F32011 · setGestureHandlerConfig
  function make32011(env) {
    return H.capture(function setGestureHandlerConfig(arg1) {
      "use strict";
      const value = env[0];
      value.config = arg1;
      const value2 = env.p.p;
      const value3 = value2[5];
      const get_default = value3.default;
      const get_setGestureHandlerConfig = get_default.setGestureHandlerConfig;
      const get_handlerTag = value.handlerTag;
      Reflect.apply(get_setGestureHandlerConfig, get_default, [get_handlerTag, arg1]);
      const get_default2 = value3.default;
      const get_configureRelations = get_default2.configureRelations;
      const get_handlerTag2 = value.handlerTag;
      const value4 = value2[0];
      const value5 = value2[1];
      const value6 = value5[12];
      const value7 = value4(value6);
      const get_selectProperties = value7.selectProperties;
      const value8 = ["waitFor", "simultaneousHandlers", "blocksHandlers"];
      const value9 = get_selectProperties(arg1, value8);
      Reflect.apply(get_configureRelations, get_default2, [get_handlerTag2, value9]);
      const value10 = value5[12];
      const value11 = value4(value10);
      const get_scheduleFlushOperations = value11.scheduleFlushOperations;
      get_scheduleFlushOperations();
      return void 0;
    }, env);
  }

  // F32012
  function make32012(env) {
    return H.capture(function fn32012() {
      "use strict";
      const value = env[0];
      const get_update = value.update;
      const get_p = env.p;
      const value2 = get_p[8];
      Reflect.apply(get_update, value, [value2]);
      return void 0;
    }, env);
  }

  // F32013
  function make32013(env) {
    return H.capture(function fn32013() {
      "use strict";
      const value = env[1];
      const get_update = value.update;
      const value2 = env[0];
      const value3 = value2 - 1;
      Reflect.apply(get_update, value, [value3]);
      return void 0;
    }, env);
  }

  // F36694
  function make36694(env) {
    return H.capture(function fn36694() {
      "use strict";
      const value = env.p.p;
      const value2 = value[0];
      const value3 = value[1];
      const value4 = value3[13];
      const value5 = value2(value4);
      const get_MountRegistry = value5.MountRegistry;
      const get_gestureHandlerWillMount = get_MountRegistry.gestureHandlerWillMount;
      const value6 = env[0];
      Reflect.apply(get_gestureHandlerWillMount, get_MountRegistry, [value6]);
      return void 0;
    }, env);
  }

  return make1565(void 0);
};
