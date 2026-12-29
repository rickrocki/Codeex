// Metro 3003 · bookmarkAssetPathFor
module.exports = function(H) {
  // F3004
  function make3004(env) {
    return H.capture(function module3003(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.bookmarkAssetPathFor = make19157(scope);
      exports.bookmarkAssetUriFor = make19156(scope);
      exports.bookmarkTextForDisplay = make19158(scope);
      exports.bookmarkTextForSharing = make19159(void 0);
      exports.openBookmarkText = make19160(scope);
      return void 0;
    }, env);
  }

  // F19156 · bookmarkAssetUriFor
  function make19156(env) {
    return H.capture(function bookmarkAssetUriFor(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_bookmarkAssetUri = value4.bookmarkAssetUri;
      return get_bookmarkAssetUri(arg1);
    }, env);
  }

  // F19157 · bookmarkAssetPathFor
  function make19157(env) {
    return H.capture(function bookmarkAssetPathFor(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_bookmarkAssetPath = value4.bookmarkAssetPath;
      return get_bookmarkAssetPath(arg1);
    }, env);
  }

  // F19158 · bookmarkTextForDisplay
  function make19158(env) {
    return H.capture(function bookmarkTextForDisplay(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_text = arg1.text;
      const get_replace = get_text.replace;
      const value = make30262(scope);
      const value2 = new RegExp("bookmark-asset:([^\\s)\\]}>\"']+)", "g");
      return Reflect.apply(get_replace, get_text, [value2, value]);
    }, env);
  }

  // F19159 · bookmarkTextForSharing
  function make19159(env) {
    return H.capture(function bookmarkTextForSharing(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const get_text = arg1.text;
      const get_replace = get_text.replace;
      const value = make30263(scope);
      const value2 = new RegExp("bookmark-asset:([^\\s)\\]}>\"']+)", "g");
      return Reflect.apply(get_replace, get_text, [value2, value]);
    }, env);
  }

  // F19160 · openBookmarkText
  function make19160(env) {
    return H.capture(function openBookmarkText(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r2 = env;
      r4 = arg1;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.openFileViewer;
      r5 = r4.title;
      if (!(r5)) {
        r5 = r4.sessionTitle;
      }
      if (!(r5)) {
        r5 = arg2;
      }
      r2 = {type: "text", title: null, text: null, markdown: null, truncated: false};
      r2.title = r5;
      r5 = H.scope(env);
      r5[0] = r4;
      r8 = r4.text;
      r7 = r8.replace;
      r6 = make30262(r5);
      r5 = new RegExp("bookmark-asset:([^\\s)\\]}>\"']+)", "g");
      r5 = Reflect.apply(r7, r8, [r5, r6]);
      r2.text = r5;
      r5 = r4.format;
      r4 = "markdown";
      r1 = r5 === r4;
      r2.markdown = r1;
      r2 = Reflect.apply(r3, r0, [r2]);
      return r0;
    }, env);
  }

  // F30262
  function make30262(env) {
    return H.capture(function fn30262(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r1 = arg2;
      r2[0] = r1;
      r1 = env;
      r1 = r1[0];
      r4 = r1.assets;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r1 = arg1;
      r3 = r4.find;
      r2 = make35783(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      if (r3) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[0];
        r0 = void 0;
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.bookmarkAssetUri;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F30263
  function make30263(env) {
    return H.capture(function fn30263(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r2 = H.scope(null);
      r3 = arg2;
      r2[0] = r3;
      r3 = env;
      r3 = r3[0];
      r4 = r3.assets;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = [];
      }
      r3 = r4.find;
      r2 = make35784(r2);
      r3 = Reflect.apply(r3, r4, [r2]);
      r1 = r3 == r0;
      r2 = void 0;
      if (!(r1)) {
        r2 = r3.name;
      }
      if (!(!(r2 == r0))) {
        r2 = arg1;
      }
      return r2;
    }, env);
  }

  // F35783
  function make35783(env) {
    return H.capture(function fn35783(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  // F35784
  function make35784(env) {
    return H.capture(function fn35784(arg1) {
      const get_id = arg1.id;
      const value = env[0];
      return get_id === value;
    }, env);
  }

  return make3004(void 0);
};
