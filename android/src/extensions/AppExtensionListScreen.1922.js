// Metro 1922 · AppExtensionListScreen
module.exports = function(H) {
  // F1923
  function make1923(env) {
    return H.capture(function module1922(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = make13578(scope);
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
      const value9 = dependencies[0];
      const imported6 = metroRequire(value9);
      const get_default3 = imported6.default;
      const value10 = dependencies[5];
      const imported7 = metroRequire(value10);
      const value11 = Reflect.apply(get_default3, imported6, [imported7]);
      scope[5] = value11;
      const value12 = dependencies[0];
      const imported8 = metroRequire(value12);
      const get_default4 = imported8.default;
      const value13 = dependencies[6];
      const imported9 = metroRequire(value13);
      const value14 = Reflect.apply(get_default4, imported8, [imported9]);
      scope[6] = value14;
      const value15 = dependencies[0];
      const imported10 = metroRequire(value15);
      const get_default5 = imported10.default;
      const value16 = dependencies[7];
      const imported11 = metroRequire(value16);
      const value17 = Reflect.apply(get_default5, imported10, [imported11]);
      scope[7] = value17;
      const value18 = dependencies[0];
      const imported12 = metroRequire(value18);
      const get_default6 = imported12.default;
      const value19 = dependencies[8];
      const imported13 = metroRequire(value19);
      const value20 = Reflect.apply(get_default6, imported12, [imported13]);
      scope[8] = value20;
      const value21 = dependencies[9];
      const imported14 = metroRequire(value21);
      scope[9] = imported14;
      scope[10] = 180;
      const get_StyleSheet = imported5.StyleSheet;
      const get_create = get_StyleSheet.create;
      const value22 = {flex: null, header: null, intro: null, search: null, sort: null, content: null, listLoading: null, hint: null, retry: null, actionText: null};
      const value23 = {flex: 1};
      value22.flex = value23;
      const value24 = {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 4, gap: 8};
      value22.header = value24;
      const value25 = {fontSize: 12.5, lineHeight: 18};
      value22.intro = value25;
      const value26 = {height: 36, borderRadius: 10, borderWidth: null, paddingHorizontal: 12, fontSize: 14};
      const get_StyleSheet2 = imported5.StyleSheet;
      const get_hairlineWidth = get_StyleSheet2.hairlineWidth;
      value26.borderWidth = get_hairlineWidth;
      value22.search = value26;
      const value27 = {fontSize: 13, fontWeight: "500"};
      value22.sort = value27;
      const value28 = {paddingHorizontal: 16, paddingTop: 8, paddingBottom: 32, gap: 12};
      value22.content = value28;
      const value29 = {alignItems: "center", gap: 8, paddingVertical: 40};
      value22.listLoading = value29;
      const value30 = {fontSize: 13, textAlign: "center"};
      value22.hint = value30;
      const value31 = {flexDirection: "row", alignItems: "center", justifyContent: "center", paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999, borderWidth: 1, marginTop: 4};
      value22.retry = value31;
      const value32 = {fontSize: 13, fontWeight: "500"};
      value22.actionText = value32;
      const value33 = Reflect.apply(get_create, get_StyleSheet, [value22]);
      scope[11] = value33;
      return void 0;
    }, env);
  }

  // F13578 · AppExtensionListScreen
  function make13578(env) {
    return H.capture(function AppExtensionListScreen() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40, r41;
      var r42, r43, r44, r45;
      r0 = null;
      return r0;
    }, env);
  }

  // F24441
  function make24441(env) {
    return H.capture(function fn24441() {
      return make32734(env);
    }, env);
  }

  // F24442
  function make24442(env) {
    return H.capture(function fn24442() {
      const scope = H.scope(env);
      scope[6] = 0;
      scope[7] = 0;
      scope[5] = 0;
      return H.generator(make32735(scope));
    }, env);
  }

  // F24443
  function make24443(env) {
    return H.capture(function fn24443() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F24444
  function make24444(env) {
    return H.capture(function fn24444() {
      const scope = H.scope(env);
      const value = env[8];
      const get_trim = value.trim;
      const value2 = Reflect.apply(get_trim, value, []);
      const get_toLocaleLowerCase = value2.toLocaleLowerCase;
      const value3 = Reflect.apply(get_toLocaleLowerCase, value2, []);
      scope[0] = value3;
      const value4 = env[2];
      const get_filter = value4.filter;
      const value5 = make32736(scope);
      const value6 = Reflect.apply(get_filter, value4, [value5]);
      const get_sort = value6.sort;
      const value7 = make32737(env);
      return Reflect.apply(get_sort, value6, [value7]);
    }, env);
  }

  // F24445 · cardData
  function make24445(env) {
    return H.capture(function cardData(arg1) {
    }, env);
  }

  // F24446 · onPress
  function make24446(env) {
    return H.capture(function onPress() {
      const value = env[10];
      const value2 = make32742(void 0);
      return value(value2);
    }, env);
  }

  // F24447 · onPress
  function make24447(env) {
    return H.capture(function onPress() {
      const value = env[14];
      value();
      return void 0;
    }, env);
  }

  // F24448
  function make24448(env) {
    return H.capture(function fn24448(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r11 = env;
      r8 = H.scope(env);
      r3 = arg1;
      r8[0] = r3;
      r5 = r11[11];
      r4 = r3.slug;
      r7 = r5[r4];
      r5 = r11[4];
      r4 = r3.slug;
      r9 = r5[r4];
      r8[1] = r9;
      r10 = false;
      if (r9) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[17];
        r0 = void 0;
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = r4.isNewer;
        r5 = r3.versionName;
        r4 = r9.versionName;
        r10 = Reflect.apply(r6, r0, [r5, r4]);
      }
      r8[2] = r10;
      r4 = env.p;
      r5 = r4[9];
      r6 = r5.jsx;
      r4 = r4[5];
      r5 = r4.default;
      r4 = r11[17];
      if (!(typeof r4 === "function")) {
        r16 = "Trying to call a non-function";
        r4 = H.invalid(r16);
      }
      r12 = {id: null, name: null, author: null, version: null, downloads: "", description: null, icon: null, screenshots: null, publicUrl: null};
      r4 = r3.slug;
      r12.id = r4;
      r4 = r3.name;
      r12.name = r4;
      r4 = r3.author;
      r1 = null;
      if (!(!(r4 == r1))) {
        r4 = null;
      }
      r12.author = r4;
      r4 = r3.versionName;
      r12.version = r4;
      r13 = r3.description;
      if (!(!(r13 == r1))) {
        r13 = r3.purpose;
      }
      if (!(!(r13 == r1))) {
        r13 = null;
      }
      r4 = {item: null, actionLabel: null, canInstall: null, onInstall: null, progress: null};
      r12.description = r13;
      r13 = r3.iconUrl;
      r12.icon = r13;
      r13 = [];
      r12.screenshots = r13;
      r13 = r3.publicUrl;
      r12.publicUrl = r13;
      r4.item = r12;
      r11 = r11[0];
      r0 = void 0;
      if (!(r10)) {
        if (!(r9)) {
          r9 = "devices.market.installAction";
          r9 = Reflect.apply(r11, r0, [r9]);
        } else {
          r10 = "extensions.market.uninstall";
          r9 = Reflect.apply(r11, r0, [r10]);
        }
      } else {
        r10 = "extensions.market.update";
        r9 = Reflect.apply(r11, r0, [r10]);
      }
      r4.actionLabel = r9;
      r2 = !r7;
      r4.canInstall = r2;
      r8 = make32743(r8);
      r4.onInstall = r8;
      if (!(!(r7 == r1))) {
        r7 = null;
      }
      r4.progress = r7;
      r3 = r3.slug;
      r3 = Reflect.apply(r6, r0, [r5, r4, r3]);
      return r3;
    }, env);
  }

  // F32734
  function make32734(env) {
    return H.capture(function fn32734() {
      const value = env[13];
      value.current = false;
      return void 0;
    }, env);
  }

  // F32735 · ?anon_0_
  function make32735(env) {
    return H.capture(function fn32735() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[7];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 862; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r17 = r2;
              r7 = 3;
              r5 = 1;
              r16 = 0;
              r15 = env.p;
              r14 = void 0;
              r13 = true;
              r12 = "";
              r11 = globalThis;
              r10 = r15.p;
              r9 = false;
              r8 = "extensionMarket.loadFailed";
              if (r17 === r7) { block = 828; continue; }
            case 67:
              handler = 780;
              r2 = r4;
              r1[7] = r4;
              r17 = r1[6];
              if (r16 === r17) { block = 577; continue; }
              if (r5 === r17) { block = 535; continue; }
              if (r4 === r17) { block = 398; continue; }
              if (r3 === r5) { block = 389; continue; }
              if (r3 === r4) { block = 337; continue; }
              r1[0] = r0;
              r17 = r0;
              r19 = H.begin(r17);
              r1[0] = r17;
              r1[1] = r14;
              r18 = r19;
              step = H.next(r18); if (step) { r17 = step.value; } else { r18 = r17 = void 0; };
              r21 = r18;
              r18 = r21 === r14;
              if (r18) { block = 152; continue; }
              r1[1] = r17;
            case 152:
              handler = 780;
              r19 = r1[2];
              r17 = r1[1];
              r19[0] = r17;
              r1[1] = r14;
              r17 = r21;
              if (r18) { block = 208; continue; }
              r20 = r1[0];
              r19 = r21;
              step = H.next(r19); if (step) { r21 = step.value; } else { r19 = r21 = void 0; };
              r20 = r19 === r14;
              r18 = r20;
              r17 = r19;
              if (r20) { block = 208; continue; }
              r1[1] = r21;
              r18 = r20;
              r17 = r19;
            case 208:
              handler = 780;
              r20 = r1[2];
              r19 = r1[1];
              r20[1] = r19;
              if (r18) { block = 226; continue; }
              H.close(r17, false);
            case 226:
              handler = 780;
              r17 = r1[3];
              r17 = r17[13];
              r17 = r17.current;
              if (r17) { block = 294; continue; }
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[13];
              r17 = r17.current;
              if (!r17) { block = 275; continue; }
              r17 = r1[3];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r9]);
            case 275:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 294:
              handler = 780;
              r17 = r1[2];
              r18 = r1[3];
              r20 = r18[3];
              r19 = r17[0];
              r19 = Reflect.apply(r20, r14, [r19]);
              r18 = r18[5];
              r17 = r17[1];
              r17 = Reflect.apply(r18, r14, [r17]);
              r1[5] = r5;
              block = 483; continue;
            case 337:
              handler = 780;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[13];
              r17 = r17.current;
              if (!r17) { block = 370; continue; }
              r17 = r1[3];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r9]);
            case 370:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 389:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 398:
              handler = 780;
              r17 = r1[3];
              r1[5] = r5;
              r17 = r17[13];
              r17 = r17.current;
              if (r17) { block = 470; continue; }
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[13];
              r17 = r17.current;
              if (!r17) { block = 451; continue; }
              r17 = r1[3];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r9]);
            case 451:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 470:
              handler = 780;
              r17 = r1[3];
              r17 = r17[7];
              r17 = Reflect.apply(r17, r14, [r8]);
            case 483:
              handler = 780;
              r1[5] = r16;
              r17 = r1[3];
              r17 = r17[13];
              r17 = r17.current;
              if (!r17) { block = 516; continue; }
              r17 = r1[3];
              r17 = r17[6];
              r17 = Reflect.apply(r17, r14, [r9]);
            case 516:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: void 0, done: true};
              return r17;
            case 535:
              handler = 780;
              r18 = r1[3];
              r17 = r1[4];
              r6 = r17;
              r1[5] = r16;
              r18 = r18[13];
              r18 = r18.current;
              if (!r18) { block = 575; continue; }
              r18 = r1[3];
              r18 = r18[6];
              r18 = Reflect.apply(r18, r14, [r9]);
            case 575:
              handler = 780;
              throw r17;
            case 577:
              handler = 780;
              if (r3 === r5) { block = 771; continue; }
              if (r3 === r4) { block = 752; continue; }
              r1[3] = r15;
              r17 = H.scope(null);
              r1[2] = r17;
              r17[0] = r14;
              r17[1] = r14;
              r17 = r15[6];
              r17 = Reflect.apply(r17, r14, [r13]);
              r17 = r15[7];
              r17 = Reflect.apply(r17, r14, [r12]);
              r1[5] = r4;
              r19 = H.globalValue("Promise");
              r18 = r19.all;
              r21 = r10[0];
              r20 = r10[1];
              r17 = r20[13];
              r17 = Reflect.apply(r21, r14, [r17]);
              r17 = r17.requestAppCatalog;
              r22 = Reflect.apply(r17, r14, []);
              r17 = [];
              r17[0] = r22;
              r20 = r20[14];
              r20 = Reflect.apply(r21, r14, [r20]);
              r20 = r20.readInstalled;
              r22 = Reflect.apply(r20, r14, []);
              r21 = r22.catch;
              r20 = make37011(r14);
              r20 = Reflect.apply(r21, r22, [r20]);
              r17[1] = r20;
              r18 = Reflect.apply(r18, r19, [r17]);
              r1[6] = r7;
              r2 = r5;
              r1[7] = r5;
              handler = -1;
              r17 = {value: null, done: false};
              r17.value = r18;
              return r17;
            case 752:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              handler = -1;
              r17 = {value: null, done: true};
              r17.value = r0;
              return r17;
            case 771:
              handler = 780;
              r2 = r7;
              r1[7] = r7;
              throw r0;
            case 780:
              handler = -1;
              r17 = caught;
              r6 = r17;
              r1[4] = r17;
              r17 = r1[5];
              if (r16 === r17) { block = 819; continue; }
              if (r5 === r17) { block = 810; continue; }
              r1[6] = r4;
              block = 67; continue;
            case 810:
              handler = -1;
              r1[6] = r5;
              block = 67; continue;
            case 819:
              handler = -1;
              r2 = r7;
              r1[7] = r7;
              throw r6;
            case 828:
              handler = -1;
              if (r3 === r5) { block = 860; continue; }
              if (r3 === r4) { block = 848; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 848:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 860:
              handler = -1;
              throw r0;
            case 862:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[7] = r0;
              r23 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r23);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32736
  function make32736(env) {
    return H.capture(function fn32736(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r0 = !r2;
      if (r2) {
        r2 = arg1;
        r4 = r2.name;
        r3 = [];
        r3[0] = r4;
        r2 = r2.description;
        r3[1] = r2;
        r2 = r3.some;
        r1 = make37012(r1);
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F32737
  function make32737(env) {
    return H.capture(function fn32737(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg1;
      r2 = arg2;
      r0 = env;
      r1 = r0[9];
      r0 = "recent";
      if (!(r1 === r0)) {
        r4 = r3.name;
        r1 = r4.localeCompare;
        r0 = r2.name;
        r0 = Reflect.apply(r1, r4, [r0]);
      } else {
        r4 = r2.buildNumber;
        r1 = r3.buildNumber;
        r1 = r4 - r1;
        if (!(r1)) {
          r4 = r3.name;
          r3 = r4.localeCompare;
          r2 = r2.name;
          r1 = Reflect.apply(r3, r4, [r2]);
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F32738 · attempt
  function make32738(env) {
    return H.capture(function attempt(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F32739
  function make32739(env) {
    return H.capture(function fn32739(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[8] = 0;
      scope[9] = 0;
      scope[7] = 0;
      return H.generator(make37013(scope));
    }, env);
  }

  // F32740 · remove
  function make32740(env) {
    return H.capture(function remove(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[0];
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r6 = r2;
        r5 = r3;
        r1 = Reflect.apply(r6, r5, arguments);
      }
      return r1;
    }, env);
  }

  // F32741
  function make32741(env) {
    return H.capture(function fn32741(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[3] = 0;
      scope[4] = 0;
      return H.generator(make37014(scope));
    }, env);
  }

  // F32742
  function make32742(env) {
    return H.capture(function fn32742(arg1) {
      var r0, r1;
      r0 = "name";
      r1 = arg1;
      if (!(!(r1 === r0))) {
        r0 = "recent";
      }
      return r0;
    }, env);
  }

  // F32743 · onInstall
  function make32743(env) {
    return H.capture(function onInstall() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r1 = env;
            r2 = r1[1];
            if (!r2) { block = 42; continue; }
            r2 = r1[2];
            if (r2) { block = 42; continue; }
            r2 = env.p;
            r3 = r2[16];
            r2 = r1[0];
            r2 = r2.slug;
            r0 = void 0;
            r2 = Reflect.apply(r3, r0, [r2]);
            block = 60; continue;
          case 42:
            r2 = env.p;
            r2 = r2[15];
            r1 = r1[0];
            r0 = void 0;
            r1 = Reflect.apply(r2, r0, [r1]);
          case 60:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F37011
  function make37011(env) {
    return H.capture(function fn37011() {
      return {};
    }, env);
  }

  // F37012
  function make37012(env) {
    return H.capture(function fn37012(arg1) {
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
        r2 = r2[0];
        r1 = Reflect.apply(r3, r4, [r2]);
      }
      return r1;
    }, env);
  }

  // F37013 · ?anon_0_
  function make37013(env) {
    return H.capture(function fn37013(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, r39, r40;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[9];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1051; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r21 = r2;
              r7 = 3;
              r5 = 1;
              r20 = 0;
              r19 = "extensionConsent.installBody";
              r18 = void 0;
              r17 = "extensions.market.install";
              r16 = "extensionConsent.notProvided";
              r15 = null;
              r14 = env.p;
              r13 = r14.p;
              r12 = "extensionConsent.installTitle";
              r11 = "extensions.market.installFailed";
              r10 = "extensions.market.retry";
              r9 = 4;
              r8 = 5;
              if (r21 === r7) { block = 1017; continue; }
            case 85:
              handler = 982;
              r2 = r4;
              r1[9] = r4;
              r21 = r1[8];
              if (r20 === r21) { block = 686; continue; }
              if (r5 === r21) { block = 513; continue; }
              if (r4 === r21) { block = 458; continue; }
              if (r7 === r21) { block = 278; continue; }
              if (r9 === r21) { block = 177; continue; }
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 145; continue; }
              r1[7] = r20;
              block = 466; continue;
            case 145:
              handler = 982;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 168:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 177:
              handler = 982;
              if (r3 === r5) { block = 269; continue; }
              if (r3 === r4) { block = 246; continue; }
              r22 = r1[4];
              r21 = r1[5];
              r21 = r21.p;
              r23 = r21[12];
              r22 = make38446(r22);
              r22 = Reflect.apply(r23, r18, [r22]);
              r21 = r21[14];
              r22 = Reflect.apply(r21, r18, []);
              r1[8] = r8;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 246:
              handler = 982;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 269:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 278:
              handler = 982;
              if (r3 === r5) { block = 449; continue; }
              if (r3 === r4) { block = 426; continue; }
              r21 = r1[4];
              r21[1] = r0;
              r22 = r21[1];
              if (r22) { block = 330; continue; }
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r22 = {value: void 0, done: true};
              return r22;
            case 330:
              handler = 982;
              r22 = r1[5];
              r23 = make38444(r21);
              r21[2] = r23;
              r23 = make38445(r21);
              r21[3] = r23;
              r22 = r22.p.p;
              r23 = r22[0];
              r22 = r22[1];
              r22 = r22[15];
              r22 = Reflect.apply(r23, r18, [r22]);
              r25 = r22.installAppExtension;
              r32 = r21[0];
              r30 = r21[2];
              r29 = r21[3];
              r31 = {};
              r33 = void 0;
              r22 = Reflect.apply(r25, r33, [r32, r31, r30, r29]);
              r1[8] = r9;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 426:
              handler = 982;
              r1[7] = r20;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 449:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 458:
              handler = 982;
              if (r3 === r5) { block = 504; continue; }
              if (r3 === r4) { block = 485; continue; }
            case 466:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: void 0, done: true};
              return r21;
            case 485:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 504:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 513:
              handler = 982;
              r24 = r1[4];
              r26 = r1[5];
              r21 = r1[6];
              r6 = r21;
              r1[7] = r20;
              r24[4] = r21;
              r25 = r26.p;
              r22 = r25[12];
              r21 = make38447(r24);
              r21 = Reflect.apply(r22, r18, [r21]);
              r23 = r25[1];
              r22 = r23.notice;
              r21 = {title: null, message: null, actionText: null, onAction: null};
              r27 = r25[0];
              r27 = Reflect.apply(r27, r18, [r11]);
              r21.title = r27;
              r26 = r26.p.p;
              r27 = r26[0];
              r26 = r26[1];
              r26 = r26[16];
              r26 = Reflect.apply(r27, r18, [r26]);
              r28 = r26.errMsg;
              r27 = r24[4];
              r26 = r25[0];
              r26 = Reflect.apply(r28, r18, [r27, r26]);
              r21.message = r26;
              r25 = r25[0];
              r25 = Reflect.apply(r25, r18, [r10]);
              r21.actionText = r25;
              r24 = make38448(r24);
              r21.onAction = r24;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r4;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 686:
              handler = 982;
              if (r3 === r5) { block = 973; continue; }
              if (r3 === r4) { block = 954; continue; }
              r1[5] = r14;
              r21 = H.scope(r14);
              r1[4] = r21;
              r26 = r1[0];
              r21[0] = r26;
              r21[1] = r18;
              r21[2] = r18;
              r21[3] = r18;
              r22 = r13[12];
              r21 = make38443(r21);
              r21 = Reflect.apply(r22, r18, [r21]);
              r1[7] = r5;
              r23 = r13[1];
              r22 = r23.confirm;
              r21 = {title: null, message: null, confirmText: null};
              r25 = r13[0];
              r24 = {name: null};
              r27 = r26.name;
              r24.name = r27;
              r24 = Reflect.apply(r25, r18, [r12, r24]);
              r21.title = r24;
              r25 = r13[0];
              r24 = r26.sourceUrl;
              r1[1] = r24;
              if (!(r24 == r15)) { block = 829; continue; }
              r24 = r26.slug;
              r1[1] = r24;
            case 829:
              handler = 982;
              r24 = {source: null, purpose: null};
              r27 = r1[1];
              r24.source = r27;
              r27 = r26.purpose;
              r1[3] = r27;
              if (!(r27 == r15)) { block = 866; continue; }
              r26 = r26.description;
              r1[3] = r26;
            case 866:
              handler = 982;
              r26 = r1[3];
              r1[2] = r26;
              if (!(r26 == r15)) { block = 891; continue; }
              r26 = r13[0];
              r26 = Reflect.apply(r26, r18, [r16]);
              r1[2] = r26;
            case 891:
              handler = 982;
              r26 = r1[2];
              r24.purpose = r26;
              r24 = Reflect.apply(r25, r18, [r19, r24]);
              r21.message = r24;
              r24 = r13[0];
              r24 = Reflect.apply(r24, r18, [r17]);
              r21.confirmText = r24;
              r22 = Reflect.apply(r22, r23, [r21]);
              r1[8] = r7;
              r2 = r5;
              r1[9] = r5;
              handler = -1;
              r21 = {value: null, done: false};
              r21.value = r22;
              return r21;
            case 954:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              handler = -1;
              r21 = {value: null, done: true};
              r21.value = r0;
              return r21;
            case 973:
              handler = 982;
              r2 = r7;
              r1[9] = r7;
              throw r0;
            case 982:
              handler = -1;
              r21 = caught;
              r6 = r21;
              r1[6] = r21;
              r21 = r1[7];
              if (r20 === r21) { block = 1008; continue; }
              r1[8] = r5;
              block = 85; continue;
            case 1008:
              handler = -1;
              r2 = r7;
              r1[9] = r7;
              throw r6;
            case 1017:
              handler = -1;
              if (r3 === r5) { block = 1049; continue; }
              if (r3 === r4) { block = 1037; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1037:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1049:
              handler = -1;
              throw r0;
            case 1051:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[9] = r0;
              r32 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r32);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37014 · ?anon_0_
  function make37014(env) {
    return H.capture(function fn37014(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[4];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 620; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 583; continue; }
              handler = 572;
              r2 = r4;
              r1[4] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 351; continue; }
              r5 = 1;
              if (r5 === r7) { block = 209; continue; }
              if (r4 === r7) { block = 128; continue; }
              if (r3 === r5) { block = 119; continue; }
              if (r3 === r4) { block = 100; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 100:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 119:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 128:
              handler = 572;
              if (r3 === r5) { block = 200; continue; }
              if (r3 === r4) { block = 181; continue; }
              r7 = r1[2];
              r7 = r7.p;
              r8 = r7[14];
              r7 = void 0;
              r8 = Reflect.apply(r8, r7, []);
              r1[3] = r6;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r7 = {value: null, done: false};
              r7.value = r8;
              return r7;
            case 181:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 200:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 209:
              handler = 572;
              if (r3 === r5) { block = 342; continue; }
              if (r3 === r4) { block = 323; continue; }
              r7 = r1[1];
              r7[1] = r0;
              r8 = r7[1];
              if (r8) { block = 254; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r8 = {value: void 0, done: true};
              return r8;
            case 254:
              handler = 572;
              r8 = r1[2];
              r8 = r8.p.p;
              r10 = r8[0];
              r8 = r8[1];
              r8 = r8[14];
              r9 = void 0;
              r8 = Reflect.apply(r10, r9, [r8]);
              r8 = r8.uninstallExtension;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r4;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 323:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 342:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 351:
              handler = 572;
              r5 = 1;
              if (r3 === r5) { block = 563; continue; }
              if (r3 === r4) { block = 544; continue; }
              r7 = env.p;
              r1[2] = r7;
              r9 = H.scope(null);
              r1[1] = r9;
              r8 = r1[0];
              r9[0] = r8;
              r12 = void 0;
              r9[1] = r12;
              r11 = r7.p;
              r7 = r11[4];
              r10 = r7[r8];
              if (r10) { block = 433; continue; }
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 433:
              handler = 572;
              r9 = r11[1];
              r8 = r9.confirm;
              r7 = {title: null, message: null, confirmText: null};
              r11 = r11[0];
              r13 = {name: null};
              r10 = r10.name;
              r13.name = r10;
              r10 = "extensions.market.uninstallTitle";
              r10 = Reflect.apply(r11, r12, [r10, r13]);
              r7.title = r10;
              r10 = "extensions.market.uninstallMessage";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.message = r10;
              r10 = "extensions.market.uninstallConfirm";
              r10 = Reflect.apply(r11, r12, [r10]);
              r7.confirmText = r10;
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[3] = r5;
              r2 = r5;
              r1[4] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 544:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 563:
              handler = 572;
              r2 = r6;
              r1[4] = r6;
              throw r0;
            case 572:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[4] = r6;
              throw r5;
            case 583:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 618; continue; }
              if (r3 === r4) { block = 606; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 606:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 618:
              handler = -1;
              throw r0;
            case 620:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[4] = r0;
              r15 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r15);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38443
  function make38443(env) {
    return H.capture(function fn38443(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_slug = value2.slug;
      const value3 = env.p.p;
      const value4 = value3[0];
      const value5 = value4("extensions.market.downloading");
      H.own(value, get_slug, value5, true);
      return value;
    }, env);
  }

  // F38444 · onProgress
  function make38444(env) {
    return H.capture(function onProgress(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env.p.p;
      const value2 = value[12];
      const value3 = make38975(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F38445 · onPhase
  function make38445(env) {
    return H.capture(function onPhase(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = env.p.p;
      const value2 = value[12];
      const value3 = make38976(scope);
      value2(value3);
      return void 0;
    }, env);
  }

  // F38446
  function make38446(env) {
    return H.capture(function fn38446(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_slug = value2.slug;
      delete value[get_slug];
      return value;
    }, env);
  }

  // F38447
  function make38447(env) {
    return H.capture(function fn38447(arg1) {
      const value = {};
      H.spread(value, arg1);
      const value2 = env[0];
      const get_slug = value2.slug;
      delete value[get_slug];
      return value;
    }, env);
  }

  // F38448 · onAction
  function make38448(env) {
    return H.capture(function onAction() {
      const get_p = env.p;
      const value = get_p[1];
      const value2 = env[0];
      value(value2);
      return void 0;
    }, env);
  }

  // F38975
  function make38975(env) {
    return H.capture(function fn38975(arg1) {
      const value = {};
      H.spread(value, arg1);
      const get_p = env.p;
      const value2 = get_p[0];
      const get_slug = value2.slug;
      const value3 = env.p.p.p;
      const value4 = value3[0];
      const value5 = {done: null, total: null};
      const value6 = env[0];
      value5.done = value6;
      const value7 = env[1];
      value5.total = value7;
      const value8 = value4("extensions.market.progress", value5);
      H.own(value, get_slug, value8, true);
      return value;
    }, env);
  }

  // F38976
  function make38976(env) {
    return H.capture(function fn38976(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = {};
      r7 = arg1;
      r8 = r1;
      r2 = H.spread(r8, r7);
      r2 = env.p;
      r2 = r2[0];
      r3 = r2.slug;
      r2 = env.p.p.p;
      r4 = r2[0];
      r2 = env;
      r6 = r2[0];
      r2 = "extensions.market.verifying";
      r5 = "downloading";
      if (!(!(r6 === r5))) {
        r2 = "extensions.market.downloading";
      }
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      H.own(r1, r3, r2, true);
      return r1;
    }, env);
  }

  return make1923(void 0);
};
