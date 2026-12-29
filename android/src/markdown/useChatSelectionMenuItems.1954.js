// Metro 1954 · useChatSelectionMenuItems
module.exports = function(H) {
  // F1955
  function make1955(env) {
    return H.capture(function module1954(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatSelectionActionsProvider = make13720(scope);
      exports.ChatSelectionScope = make13721(scope);
      exports.useChatSelectionMenuItems = make13723(scope);
      exports.useChatSelectionSource = make13722(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const get_createContext = value4.createContext;
      const value6 = get_createContext(null);
      scope[4] = value6;
      const get_createContext2 = value4.createContext;
      const value7 = get_createContext2(null);
      scope[5] = value7;
      return void 0;
    }, env);
  }

  // F13720 · ChatSelectionActionsProvider
  function make13720(env) {
    return H.capture(function ChatSelectionActionsProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 8;
            r4 = Reflect.apply(r2, r1, [r0]);
            r9 = r5.onAskSelection;
            r7 = r5.onRewriteSelection;
            r8 = r5.onPinSelection;
            r2 = r5.enabled;
            r6 = r5.children;
            r10 = true;
            if (r2 === r1) { block = 75; continue; }
            r10 = r2;
          case 75:
            r2 = r4[0];
            if (!(r2 === r10)) { block = 113; continue; }
            r2 = r4[1];
            if (!(r2 === r9)) { block = 113; continue; }
            r2 = r4[2];
            if (!(r2 === r8)) { block = 113; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 113; continue; }
            r5 = r4[4];
            block = 180; continue;
          case 113:
            r2 = null;
            if (!r10) { block = 143; continue; }
            r11 = {onAskSelection: null, onRewriteSelection: null, onPinSelection: null};
            r11.onAskSelection = r9;
            r11.onRewriteSelection = r7;
            r11.onPinSelection = r8;
            r2 = r11;
          case 143:
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 180:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 202; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 202; continue; }
            r2 = r4[7];
            block = 265; continue;
          case 202:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[4];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 265:
            return r2;
        }
      }
    }, env);
  }

  // F13721 · ChatSelectionScope
  function make13721(env) {
    return H.capture(function ChatSelectionScope(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r5 = arg1;
            r4 = r3[0];
            r2 = r3[1];
            r2 = r2[3];
            r1 = void 0;
            r2 = Reflect.apply(r4, r1, [r2]);
            r2 = r2.c;
            r0 = 8;
            r4 = Reflect.apply(r2, r1, [r0]);
            r2 = r5.enabled;
            r7 = r5.source;
            r10 = r5.api;
            r8 = r5.onAction;
            r6 = r5.children;
            r9 = true;
            if (r2 === r1) { block = 73; continue; }
            r9 = r2;
          case 73:
            r2 = r4[0];
            if (!(r2 === r10)) { block = 111; continue; }
            r2 = r4[1];
            if (!(r2 === r9)) { block = 111; continue; }
            r2 = r4[2];
            if (!(r2 === r8)) { block = 111; continue; }
            r2 = r4[3];
            if (!(r2 === r7)) { block = 111; continue; }
            r5 = r4[4];
            block = 174; continue;
          case 111:
            r2 = {enabled: null, source: null, api: null, onAction: null};
            r2.enabled = r9;
            r2.source = r7;
            r2.api = r10;
            r2.onAction = r8;
            r0 = 0;
            r4[r0] = r10;
            r0 = 1;
            r4[r0] = r9;
            r0 = 2;
            r4[r0] = r8;
            r0 = 3;
            r4[r0] = r7;
            r0 = 4;
            r4[r0] = r2;
            r5 = r2;
          case 174:
            r2 = r4[5];
            if (!(r2 === r6)) { block = 196; continue; }
            r2 = r4[6];
            if (!(r2 === r5)) { block = 196; continue; }
            r2 = r4[7];
            block = 259; continue;
          case 196:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[5];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r5;
            r3.children = r6;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 5;
            r4[r0] = r6;
            r0 = 6;
            r4[r0] = r5;
            r0 = 7;
            r4[r0] = r3;
            r2 = r3;
          case 259:
            return r2;
        }
      }
    }, env);
  }

  // F13722 · useChatSelectionSource
  function make13722(env) {
    return H.capture(function useChatSelectionSource() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r2 = env;
      r3 = r2[2];
      r3 = r3.useContext;
      r2 = r2[5];
      r0 = void 0;
      r3 = Reflect.apply(r3, r0, [r2]);
      r1 = null;
      r1 = r3 == r1;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.source;
      }
      return r2;
    }, env);
  }

  // F13723 · useChatSelectionMenuItems
  function make13723(env) {
    return H.capture(function useChatSelectionMenuItems(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r8 = env;
            r7 = arg1;
            r5 = r8[0];
            r3 = r8[1];
            r4 = r3[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 10;
            r6 = Reflect.apply(r4, r1, [r0]);
            r4 = true;
            if (r7 === r1) { block = 47; continue; }
            r4 = r7;
          case 47:
            r10 = H.scope(env);
            r9 = r8[2];
            r11 = r9.useContext;
            r7 = r8[4];
            r7 = Reflect.apply(r11, r1, [r7]);
            r10[0] = r7;
            r9 = r9.useContext;
            r8 = r8[5];
            r9 = Reflect.apply(r9, r1, [r8]);
            r10[1] = r9;
            r3 = r3[7];
            r3 = Reflect.apply(r5, r1, [r3]);
            r3 = r3.useT;
            r5 = Reflect.apply(r3, r1, []);
            r10[2] = r5;
            r3 = void 0;
            if (!r4) { block = 444; continue; }
            r2 = null;
            r2 = r9 == r2;
            r4 = void 0;
            if (r2) { block = 138; continue; }
            r4 = r9.enabled;
          case 138:
            r3 = void 0;
            if (!r4) { block = 444; continue; }
            if (r7) { block = 162; continue; }
            r4 = r9.source;
            r3 = void 0;
            if (!r4) { block = 444; continue; }
          case 162:
            r4 = r6[0];
            if (!(r4 === r7)) { block = 192; continue; }
            r4 = r6[1];
            if (!(r4 === r9)) { block = 192; continue; }
            r4 = r6[2];
            if (!(r4 === r5)) { block = 192; continue; }
            r8 = r6[3];
            block = 270; continue;
          case 192:
            if (r7) { block = 201; continue; }
            r4 = [];
            block = 240; continue;
          case 201:
            r12 = {text: null, onPress: null};
            r11 = "chat.selection.ask";
            r11 = Reflect.apply(r5, r1, [r11]);
            r12.text = r11;
            r11 = make24581(r10);
            r12.onPress = r11;
            r11 = [];
            r11[0] = r12;
            r4 = r11;
          case 240:
            r0 = 0;
            r6[r0] = r7;
            r0 = 1;
            r6[r0] = r9;
            r0 = 2;
            r6[r0] = r5;
            r0 = 3;
            r6[r0] = r4;
            r8 = r4;
          case 270:
            r4 = r6[4];
            if (!(r4 === r9)) { block = 292; continue; }
            r4 = r6[5];
            if (!(r4 === r5)) { block = 292; continue; }
            r7 = r6[6];
            block = 369; continue;
          case 292:
            r4 = r9.source;
            if (r4) { block = 306; continue; }
            r4 = [];
            block = 345; continue;
          case 306:
            r11 = {text: null, onPress: null};
            r12 = "bookmarks.action.save";
            r12 = Reflect.apply(r5, r1, [r12]);
            r11.text = r12;
            r10 = make24582(r10);
            r11.onPress = r10;
            r10 = [];
            r10[0] = r11;
            r4 = r10;
          case 345:
            r0 = 4;
            r6[r0] = r9;
            r0 = 5;
            r6[r0] = r5;
            r0 = 6;
            r6[r0] = r4;
            r7 = r4;
          case 369:
            r4 = r6[7];
            if (!(r4 === r8)) { block = 391; continue; }
            r4 = r6[8];
            if (!(r4 === r7)) { block = 391; continue; }
            r4 = r6[9];
            block = 441; continue;
          case 391:
            r5 = [];
            r13 = 0;
            r15 = r5;
            r14 = r8;
            r13 = H.append(r15, r14, r13);
            r15 = r5;
            r14 = r7;
            r0 = H.append(r15, r14, r13);
            r0 = 7;
            r6[r0] = r8;
            r0 = 8;
            r6[r0] = r7;
            r0 = 9;
            r6[r0] = r5;
            r4 = r5;
          case 441:
            r3 = r4;
          case 444:
            return r3;
        }
      }
    }, env);
  }

  // F24580 · retry
  function make24580(env) {
    return H.capture(function retry() {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_addBookmark = value4.addBookmark;
      const value5 = env[1];
      const value6 = get_addBookmark(value5);
      const get_then = value6.then;
      const value7 = make32821(env);
      const value8 = Reflect.apply(get_then, value6, [value7]);
      const get_catch = value8.catch;
      const value9 = make32822(env);
      Reflect.apply(get_catch, value8, [value9]);
      return void 0;
    }, env);
  }

  // F24581 · onPress
  function make24581(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r4 = r1[0];
      r3 = r4.onAskSelection;
      r2 = arg1;
      r2 = Reflect.apply(r3, r4, [r2]);
      r2 = r1[1];
      r1 = r2.onAction;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F24582 · onPress
  function make24582(env) {
    return H.capture(function onPress(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r3 = env.p;
      r2 = r1[1];
      r4 = r1[2];
      r1 = H.scope(r3);
      r1[0] = r4;
      r4 = r2.source;
      if (r4) {
        r5 = arg1;
        r4 = r5.text;
        if (r4) {
          r4 = r5.selection;
          r6 = r4.end;
          r4 = r5.selection;
          r4 = r4.start;
          if (!(r6 <= r4)) {
            r4 = {};
            r7 = r2.source;
            r8 = r4;
            r6 = H.spread(r8, r7);
            r6 = "text";
            H.own(r4, "kind", r6);
            r5 = r5.text;
            H.own(r4, "text", r5);
            r5 = "plain";
            H.own(r4, "format", r5);
            r1[1] = r4;
            r5 = make24580(r1);
            r1[2] = r5;
            r5 = r3[0];
            r3 = r3[1];
            r3 = r3[4];
            r0 = void 0;
            r3 = Reflect.apply(r5, r0, [r3]);
            r3 = r3.addBookmark;
            r5 = Reflect.apply(r3, r0, [r4]);
            r4 = r5.then;
            r3 = make32821(r1);
            r4 = Reflect.apply(r4, r5, [r3]);
            r3 = r4.catch;
            r1 = make32822(r1);
            r1 = Reflect.apply(r3, r4, [r1]);
          }
        }
      }
      r1 = r2.onAction;
      r0 = null;
      if (!(r1 == r0)) {
        r1 = Reflect.apply(r1, r2, []);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32821
  function make32821(env) {
    return H.capture(function fn32821(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.status;
      r1 = "empty";
      if (!(r2 === r1)) {
        r3 = env;
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[5];
        r0 = void 0;
        r1 = Reflect.apply(r2, r0, [r1]);
        r2 = r1.showToast;
        r1 = {text: null};
        r4 = r3[0];
        r3 = "bookmarks.action.saved";
        r3 = Reflect.apply(r4, r0, [r3]);
        r1.text = r3;
        r1 = Reflect.apply(r2, r0, [r1]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F32822
  function make32822(env) {
    return H.capture(function fn32822(arg1) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[5];
      const value4 = value(value3);
      const get_showToast = value4.showToast;
      const value5 = {text: null, tone: "warn", actions: null};
      const value6 = env[0];
      const value7 = value6("bookmarks.error.save");
      const value8 = value2[6];
      const value9 = value(value8);
      const get_errMsg = value9.errMsg;
      const value10 = get_errMsg(arg1, value6);
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value11 = Reflect.apply(get_concat, "", [value7, " · ", value10]);
      value5.text = value11;
      const value12 = {label: null, onPress: null};
      const value13 = value6("bookmarks.action.retry");
      value12.label = value13;
      const value14 = env[2];
      value12.onPress = value14;
      const value15 = [];
      value15[0] = value12;
      value5.actions = value15;
      get_showToast(value5);
      return void 0;
    }, env);
  }

  return make1955(void 0);
};
