// Metro 1919 · markInstalled
module.exports = function(H) {
  // F1920
  function make1920(env) {
    return H.capture(function module1919(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.markInstalled = make13571(void 0);
      exports.marketCategories = make13572(scope);
      exports.marketItemsFromPage = make13570(scope);
      exports.selectAppExtensionMarket = make13573(void 0);
      return void 0;
    }, env);
  }

  // F13570 · marketItemsFromPage
  function make13570(env) {
    return H.capture(function marketItemsFromPage(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_items = arg1.items;
      const get_map = get_items.map;
      const value = make24425(scope);
      return Reflect.apply(get_map, get_items, [value]);
    }, env);
  }

  // F13571 · markInstalled
  function make13571(env) {
    return H.capture(function markInstalled(arg1, arg2, arg3) {
      const scope = H.scope(env);
      const global_Set = H.globalValue("Set");
      const get_map = arg2.map;
      const value = make24426(void 0);
      const value2 = Reflect.apply(get_map, arg2, [value]);
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[0] = value4;
      const get_map2 = arg3.map;
      const value5 = make24427(void 0);
      const value6 = Reflect.apply(get_map2, arg3, [value5]);
      scope[1] = value6;
      const get_map3 = arg1.map;
      const value7 = make24428(scope);
      return Reflect.apply(get_map3, arg1, [value7]);
    }, env);
  }

  // F13572 · marketCategories
  function make13572(env) {
    return H.capture(function marketCategories(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg2;
      const get_categories = arg1.categories;
      const get_map = get_categories.map;
      const value = make24429(scope);
      return Reflect.apply(get_map, get_categories, [value]);
    }, env);
  }

  // F13573 · selectAppExtensionMarket
  function make13573(env) {
    return H.capture(function selectAppExtensionMarket(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg3;
      scope[1] = arg4;
      const get_trim = arg2.trim;
      const value = Reflect.apply(get_trim, arg2, []);
      const get_toLocaleLowerCase = value.toLocaleLowerCase;
      const value2 = Reflect.apply(get_toLocaleLowerCase, value, []);
      scope[2] = value2;
      const get_filter = arg1.filter;
      const value3 = make24430(scope);
      const value4 = Reflect.apply(get_filter, arg1, [value3]);
      const get_sort = value4.sort;
      const value5 = make24431(scope);
      return Reflect.apply(get_sort, value4, [value5]);
    }, env);
  }

  // F24425
  function make24425(env) {
    return H.capture(function fn24425(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r3 = arg1;
      r2 = env.p;
      r6 = r2[0];
      r4 = r2[1];
      r2 = r4[0];
      r0 = void 0;
      r2 = Reflect.apply(r6, r0, [r2]);
      r7 = r2.parseExtensionMetadata;
      r5 = {};
      r14 = r5;
      r13 = r3;
      r2 = H.spread(r14, r13);
      r2 = r4[1];
      r2 = Reflect.apply(r6, r0, [r2]);
      r8 = r2.catalogText;
      r2 = r3.description;
      r9 = env;
      r9 = r9[0];
      r2 = Reflect.apply(r8, r0, [r2, r9]);
      H.own(r5, "description", r2);
      r2 = r3.repo;
      H.own(r5, "sourceUrl", r2);
      r8 = r3.npm;
      r1 = null;
      if (!(!(r8 == r1))) {
        r8 = r3.name;
      }
      r2 = {};
      H.own(r5, "sourcePackage", r8);
      r13 = Reflect.apply(r7, r0, [r5]);
      r14 = r2;
      r5 = H.spread(r14, r13);
      r11 = r3.owner;
      r10 = r3.name;
      r5 = globalThis;
      r5 = H.globalValue("HermesInternal");
      r8 = r5.concat;
      r7 = "/";
      r5 = "";
      r7 = Reflect.apply(r8, r5, [r11, r7, r10]);
      H.own(r2, "id", r7);
      r7 = r4[1];
      r7 = Reflect.apply(r6, r0, [r7]);
      r8 = r7.catalogText;
      r7 = r3.title;
      r7 = Reflect.apply(r8, r0, [r7, r9]);
      if (!(r7)) {
        r7 = r3.name;
      }
      H.own(r2, "name", r7);
      r7 = r3.name;
      H.own(r2, "packageName", r7);
      r7 = r4[1];
      r7 = Reflect.apply(r6, r0, [r7]);
      r8 = r7.catalogText;
      r7 = r3.description;
      r7 = Reflect.apply(r8, r0, [r7, r9]);
      H.own(r2, "description", r7);
      r7 = r3.owner;
      H.own(r2, "author", r7);
      r7 = r3.version;
      if (!(r7)) {
        r7 = r5;
      }
      H.own(r2, "version", r7);
      r7 = r3.icon;
      H.own(r2, "icon", r7);
      r7 = r3.category;
      H.own(r2, "category", r7);
      r4 = r4[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      r6 = r4.formatCount;
      r4 = r3.downloads;
      r4 = Reflect.apply(r6, r0, [r4]);
      H.own(r2, "downloads", r4);
      r4 = r3.downloads;
      H.own(r2, "downloadsValue", r4);
      r4 = r3.added;
      if (!(r4)) {
        r4 = r5;
      }
      H.own(r2, "added", r4);
      r4 = r3.screenshots;
      H.own(r2, "screenshots", r4);
      r4 = r3.capabilities;
      H.own(r2, "capabilities", r4);
      r3 = r3.installSpec;
      if (!(r3)) {
        r3 = null;
      }
      H.own(r2, "installSpec", r3);
      r1 = false;
      H.own(r2, "installed", r1);
      return r2;
    }, env);
  }

  // F24426
  function make24426(env) {
    return H.capture(function fn24426(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      return Reflect.apply(get_toLowerCase, arg1, []);
    }, env);
  }

  // F24427
  function make24427(env) {
    return H.capture(function fn24427(arg1) {
      const get_toLowerCase = arg1.toLowerCase;
      return Reflect.apply(get_toLowerCase, arg1, []);
    }, env);
  }

  // F24428
  function make24428(env) {
    return H.capture(function fn24428(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = env;
            r2 = H.scope(null);
            r3 = arg1;
            r5 = r3.packageName;
            r1 = r5.toLowerCase;
            r6 = Reflect.apply(r1, r5, []);
            r2[0] = r6;
            r5 = r4[0];
            r1 = r5.has;
            r1 = Reflect.apply(r1, r5, [r6]);
            r5 = r4[1];
            r4 = r5.some;
            r2 = make32729(r2);
            r2 = Reflect.apply(r4, r5, [r2]);
            if (r1) { block = 73; continue; }
            r1 = r3;
            if (!r2) { block = 96; continue; }
          case 73:
            r2 = {};
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r0 = true;
            H.own(r2, "installed", r0);
            r1 = r2;
          case 96:
            return r1;
        }
      }
    }, env);
  }

  // F24429
  function make24429(env) {
    return H.capture(function fn24429(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = arg1;
      r1 = {id: null, title: null, count: null};
      r3 = r2.id;
      r1.id = r3;
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r0 = void 0;
      r3 = Reflect.apply(r4, r0, [r3]);
      r5 = r3.catalogText;
      r4 = r2.title;
      r3 = env;
      r3 = r3[0];
      r3 = Reflect.apply(r5, r0, [r4, r3]);
      if (!(r3)) {
        r3 = r2.id;
      }
      r1.title = r3;
      r2 = r2.count;
      r1.count = r2;
      return r1;
    }, env);
  }

  // F24430
  function make24430(env) {
    return H.capture(function fn24430(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = env;
      r4 = arg1;
      r5 = r3[0];
      r1 = "all";
      r1 = r5 === r1;
      if (!(r1)) {
        r2 = r4.category;
        r1 = r2 === r5;
      }
      if (r1) {
        r5 = r3[2];
        r2 = !r5;
        if (r5) {
          r6 = r4.name;
          r5 = [];
          r5[0] = r6;
          r6 = r4.description;
          r5[1] = r6;
          r4 = r4.author;
          r5[2] = r4;
          r4 = r5.some;
          r3 = make32730(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F24431
  function make24431(env) {
    return H.capture(function fn24431(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = arg1;
            r3 = arg2;
            r5 = env;
            r6 = r5[1];
            r5 = "downloads";
            if (r6 === r5) { block = 101; continue; }
            r5 = "recent";
            if (r6 === r5) { block = 52; continue; }
            r7 = r4.name;
            r6 = r7.localeCompare;
            r5 = r3.name;
            r5 = Reflect.apply(r6, r7, [r5]);
            return r5;
          case 52:
            r7 = r3.added;
            r6 = r7.localeCompare;
            r5 = r4.added;
            r5 = Reflect.apply(r6, r7, [r5]);
            if (r5) { block = 99; continue; }
            r8 = r4.name;
            r7 = r8.localeCompare;
            r6 = r3.name;
            r5 = Reflect.apply(r7, r8, [r6]);
          case 99:
            return r5;
          case 101:
            r6 = r4.downloadsValue;
            r5 = r3.downloadsValue;
            r1 = null;
            r2 = r6 === r1;
            if (!r2) { block = 126; continue; }
            if (r5 === r1) { block = 176; continue; }
          case 126:
            if (r2) { block = 171; continue; }
            if (r5 === r1) { block = 163; continue; }
            r5 = r5 - r6;
            if (r5) { block = 161; continue; }
            r8 = r4.name;
            r7 = r8.localeCompare;
            r6 = r3.name;
            r5 = Reflect.apply(r7, r8, [r6]);
          case 161:
            return r5;
          case 163:
            r0 = -1;
            return r0;
          case 171:
            r0 = 1;
            return r0;
          case 176:
            r5 = r4.name;
            r4 = r5.localeCompare;
            r3 = r3.name;
            r3 = Reflect.apply(r4, r5, [r3]);
            return r3;
        }
      }
    }, env);
  }

  // F32729
  function make32729(env) {
    return H.capture(function fn32729(arg1) {
      const get_startsWith = arg1.startsWith;
      const value = env[0];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value2 = Reflect.apply(get_concat, "", [value, "."]);
      return Reflect.apply(get_startsWith, arg1, [value2]);
    }, env);
  }

  // F32730
  function make32730(env) {
    return H.capture(function fn32730(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r4 = arg1;
      r0 = null;
      r0 = r4 == r0;
      r1 = void 0;
      if (!(r0)) {
        r2 = env;
        r3 = r4.toLocaleLowerCase;
        r4 = Reflect.apply(r3, r4, []);
        r3 = r4.includes;
        r2 = r2[2];
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  return make1920(void 0);
};
