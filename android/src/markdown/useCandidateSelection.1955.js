// Metro 1955 · useCandidateSelection
module.exports = function(H) {
  // F1956
  function make1956(env) {
    return H.capture(function module1955(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_viewerTargetFor = make13726(void 0);
      scope[6] = fn_viewerTargetFor;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatImageGroupProvider = make13724(scope);
      exports.useCandidateSelection = make13727(scope);
      exports.useChatImagePreview = make13725(scope);
      exports.viewerTargetFor = fn_viewerTargetFor;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[3];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      const value8 = dependencies[4];
      const imported5 = metroRequire(value8);
      scope[4] = imported5;
      const get_createContext = value4.createContext;
      const value9 = make13728(void 0);
      const value10 = get_createContext(value9);
      scope[5] = value10;
      const get_createContext2 = value4.createContext;
      const value11 = {selection: null, select: null};
      const value12 = dependencies[5];
      const imported6 = metroRequire(value12);
      const get_EMPTY_CANDIDATE_SELECTION = imported6.EMPTY_CANDIDATE_SELECTION;
      value11.selection = get_EMPTY_CANDIDATE_SELECTION;
      value11.select = make13729(void 0);
      const value13 = get_createContext2(value11);
      scope[7] = value13;
      return void 0;
    }, env);
  }

  // F13724 · ChatImageGroupProvider
  function make13724(env) {
    return H.capture(function ChatImageGroupProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, step;
      r9 = env;
      r14 = H.scope(env);
      r5 = arg1;
      r8 = r5.group;
      r13 = r5.api;
      r7 = r5.sourceForUri;
      r17 = r5.children;
      r1 = void 0;
      r14[0] = r1;
      r14[1] = r1;
      r14[2] = r1;
      r14[3] = r1;
      r14[4] = r1;
      r14[5] = r1;
      r14[6] = r1;
      r14[7] = r1;
      r5 = r9[2];
      r10 = r5.useState;
      r11 = r9[0];
      r6 = r9[1];
      r6 = r6[5];
      r6 = Reflect.apply(r11, r1, [r6]);
      r6 = r6.EMPTY_CANDIDATE_SELECTION;
      r10 = Reflect.apply(r10, r1, [r6]);
      r11 = r10;
      r6 = H.begin(r11);
      r10 = r11;
      step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
      r12 = r6;
      r2 = r12 === r1;
      r12 = void 0;
      if (!(r2)) {
        r12 = r10;
      }
      r14[0] = r12;
      r10 = void 0;
      if (!(r2)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r15 = r6;
        r3 = r15 === r1;
        r10 = void 0;
        r2 = r3;
        if (!(r3)) {
          r10 = r11;
          r2 = r3;
        }
      }
      r14[1] = r10;
      if (!(r2)) {
        H.close(r6, false);
      }
      r11 = r5.useCallback;
      r10 = [];
      r6 = make24583(r14);
      r6 = Reflect.apply(r11, r1, [r6, r10]);
      r14[2] = r6;
      r11 = r5.useMemo;
      r10 = [];
      r10[0] = r12;
      r10[1] = r6;
      r6 = make24584(r14);
      r18 = Reflect.apply(r11, r1, [r6, r10]);
      r6 = r5.useState;
      r2 = null;
      r10 = Reflect.apply(r6, r1, [r2]);
      r11 = r10;
      r6 = H.begin(r11);
      r10 = r11;
      step = H.next(r6); if (step) { r10 = step.value; } else { r6 = r10 = void 0; };
      r12 = r6;
      r3 = r12 === r1;
      r16 = void 0;
      if (!(r3)) {
        r16 = r10;
      }
      r14[3] = r16;
      r10 = void 0;
      if (!(r3)) {
        step = H.next(r6); if (step) { r11 = step.value; } else { r6 = r11 = void 0; };
        r12 = r6;
        r4 = r12 === r1;
        r10 = void 0;
        r3 = r4;
        if (!(r4)) {
          r10 = r11;
          r3 = r4;
        }
      }
      r14[4] = r10;
      if (!(r3)) {
        H.close(r6, false);
      }
      r6 = r5.useRef;
      r0 = 0;
      r6 = Reflect.apply(r6, r1, [r0]);
      r14[5] = r6;
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r1, [r8]);
      r14[6] = r6;
      r6.current = r8;
      r6 = r5.useRef;
      r6 = Reflect.apply(r6, r1, [r7]);
      r14[7] = r6;
      r6.current = r7;
      r8 = r5.useCallback;
      r7 = [];
      r6 = make24585(r14);
      r8 = Reflect.apply(r8, r1, [r6, r7]);
      r7 = r5.useCallback;
      r6 = [];
      r5 = make24586(r14);
      r12 = Reflect.apply(r7, r1, [r5, r6]);
      r10 = r9[4];
      r7 = r10.jsxs;
      r5 = r9[5];
      r6 = r5.Provider;
      r5 = {value: null, children: null};
      r5.value = r8;
      r15 = r10.jsx;
      r8 = r9[7];
      r11 = r8.Provider;
      r8 = {value: null, children: null};
      r8.value = r18;
      r8.children = r17;
      r11 = Reflect.apply(r15, r1, [r11, r8]);
      r8 = [];
      r8[0] = r11;
      r11 = r10.jsx;
      r9 = r9[3];
      r10 = r9.default;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.uri;
      }
      if (!(!(r15 == r2))) {
        r15 = "";
      }
      r9 = {uri: null, uris: null, index: null, origin: null, requestId: null, visible: null, accessibilityLabel: null, bookmarkSource: null, bookmarkSourceForUri: null, bookmarkApi: null, onClose: null};
      r9.uri = r15;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.uris;
      }
      r9.uris = r15;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.index;
      }
      if (!(!(r15 == r2))) {
        r15 = 0;
      }
      r9.index = r15;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.origin;
      }
      r9.origin = r15;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.requestId;
      }
      if (!(!(r15 == r2))) {
        r15 = 0;
      }
      r9.requestId = r15;
      r3 = r16 !== r2;
      r9.visible = r3;
      r3 = r16 == r2;
      r15 = void 0;
      if (!(r3)) {
        r15 = r16.accessibilityLabel;
      }
      r9.accessibilityLabel = r15;
      r2 = r16 == r2;
      r15 = void 0;
      if (!(r2)) {
        r15 = r16.source;
      }
      r9.bookmarkSource = r15;
      r14 = make24587(r14);
      r9.bookmarkSourceForUri = r14;
      r9.bookmarkApi = r13;
      r9.onClose = r12;
      r9 = Reflect.apply(r11, r1, [r10, r9]);
      r8[1] = r9;
      r5.children = r8;
      r5 = Reflect.apply(r7, r1, [r6, r5]);
      return r5;
    }, env);
  }

  // F13725 · useChatImagePreview
  function make13725(env) {
    return H.capture(function useChatImagePreview() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[5];
      return get_useContext(value2);
    }, env);
  }

  // F13726 · viewerTargetFor
  function make13726(env) {
    return H.capture(function viewerTargetFor(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r3 = arg1;
      r1 = r3.length;
      r0 = 2;
      if (!(r1 < r0)) {
        r2 = arg2;
        r1 = r3.indexOf;
        r2 = Reflect.apply(r1, r3, [r2]);
        r0 = 0;
        if (!(r2 < r0)) {
          r1 = {uris: null, index: null};
          r1.uris = r3;
          r1.index = r2;
          return r1;
        }
        r1 = {index: 0};
        return r1;
      }
      r1 = {index: 0};
      return r1;
    }, env);
  }

  // F13727 · useCandidateSelection
  function make13727(env) {
    return H.capture(function useCandidateSelection() {
      const value = env[2];
      const get_useContext = value.useContext;
      const value2 = env[7];
      return get_useContext(value2);
    }, env);
  }

  // F13728
  function make13728(env) {
    return H.capture(function fn13728() {
      return void 0;
    }, env);
  }

  // F13729 · select
  function make13729(env) {
    return H.capture(function select() {
      return void 0;
    }, env);
  }

  // F24583
  function make24583(env) {
    return H.capture(function fn24583(arg1, arg2) {
      const get_p = env.p;
      const scope = H.scope(get_p);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[1];
      const value2 = make32823(scope);
      value(value2);
      return void 0;
    }, env);
  }

  // F24584
  function make24584(env) {
    return H.capture(function fn24584() {
      const value = {selection: null, select: null};
      const value2 = env[0];
      value.selection = value2;
      const value3 = env[2];
      value.select = value3;
      return value;
    }, env);
  }

  // F24585
  function make24585(env) {
    return H.capture(function fn24585(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r2 = arg4;
              r7 = arg5;
              r0 = void 0;
              r10 = void 0;
              r8 = void 0;
              r4 = r3[5];
              r5 = r4.current;
              r1 = 1;
              r1 = r5 + r1;
              r4.current = r1;
              r4 = r3[6];
              r1 = r4.current;
              r4 = Reflect.apply(r1, r4, []);
              r1 = env.p;
              r1 = r1[6];
              r5 = null;
              if (!(r2 == r5)) { block = 66; continue; }
              r2 = r4;
            case 66:
              handler = -1;
              r9 = arg1;
              r4 = Reflect.apply(r1, r0, [r2, r9]);
              r6 = {};
              r11 = r4.uris;
              if (!(r11 == r5)) { block = 98; continue; }
              r1 = [];
              r1[0] = r9;
              r11 = r1;
            case 98:
              handler = -1;
              r1 = r11;
              r2 = H.begin(r1);
            case 104:
              handler = -1;
              r11 = r1;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r12 = r2;
              if (r12 === r0) { block = 185; continue; }
              handler = 178;
              r10 = r11;
              if (!(r11 === r9)) { block = 131; continue; }
              r11 = r7;
              if (r11) { block = 160; continue; }
            case 131:
              handler = 178;
              r15 = r3[7];
              r14 = r15.current;
              r13 = r14 == r5;
              r12 = void 0;
              if (r13) { block = 157; continue; }
              r13 = r10;
              r12 = Reflect.apply(r14, r15, [r13]);
            case 157:
              handler = 178;
              r11 = r12;
            case 160:
              handler = 178;
              r8 = r11;
              if (!r11) { block = 176; continue; }
              r12 = r10;
              r11 = r8;
              r6[r12] = r11;
            case 176:
              handler = 178;
              block = 104; continue;
            case 178:
              handler = -1;
              r1 = caught;
              H.close(r2, true);
              throw r1;
            case 185:
              handler = -1;
              r8 = arg2;
              r5 = arg3;
              r2 = r3[4];
              r1 = {uri: null, accessibilityLabel: null, source: null, sources: null, origin: null};
              r1.uri = r9;
              r1.accessibilityLabel = r8;
              r1.source = r7;
              r1.sources = r6;
              r1.origin = r5;
              r17 = r1;
              r16 = r4;
              r4 = H.spread(r17, r16);
              r3 = r3[5];
              r3 = r3.current;
              H.own(r1, "requestId", r3);
              r1 = Reflect.apply(r2, r0, [r1]);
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

  // F24586
  function make24586(env) {
    return H.capture(function fn24586() {
      const value = env[4];
      return value(null);
    }, env);
  }

  // F24587 · bookmarkSourceForUri
  function make24587(env) {
    return H.capture(function bookmarkSourceForUri(arg1) {
      var r0, r1, r2, r3;
      r1 = env;
      r2 = r1[3];
      r0 = null;
      r0 = r2 == r0;
      r1 = void 0;
      if (!(r0)) {
        r3 = arg1;
        r2 = r2.sources;
        r1 = r2[r3];
      }
      return r1;
    }, env);
  }

  // F32823
  function make32823(env) {
    return H.capture(function fn32823(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_selectCandidate = value4.selectCandidate;
      const value5 = env[0];
      const value6 = env[1];
      return get_selectCandidate(arg1, value5, value6);
    }, env);
  }

  return make1956(void 0);
};
