// Metro 1114 · actionViewIntent
module.exports = function(H) {
  // F1115
  function make1115(env) {
    return H.capture(function module1114(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.default = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      const value8 = dependencies[0];
      const imported5 = metroRequire(value8);
      const get_default3 = imported5.default;
      const value9 = dependencies[3];
      const imported6 = metroRequire(value9);
      const value10 = Reflect.apply(get_default3, imported5, [imported6]);
      scope[0] = value10;
      const value11 = {actionViewIntent: null, getContentIntent: null, addCompleteDownload: null, getSDCardDir: null, getSDCardApplicationDir: null, scanFile: null};
      const value12 = dependencies[4];
      const imported7 = metroRequire(value12);
      const get_platformOnly = imported7.platformOnly;
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      const value13 = Reflect.apply(get_concat, "ReactNativeBlobUtil.android.", ["actionViewIntent"]);
      const value14 = dependencies[5];
      const imported8 = metroRequire(value14);
      const get_deprecatedAlias = imported8.deprecatedAlias;
      const global_HermesInternal2 = H.globalValue("HermesInternal");
      const get_concat2 = global_HermesInternal2.concat;
      const value15 = Reflect.apply(get_concat2, "android.", ["actionViewIntent"]);
      const value16 = make8263(scope);
      const value17 = get_deprecatedAlias(value15, "open.file / open.chooser", value16);
      const value18 = get_platformOnly("android", value13, value17);
      value11.actionViewIntent = value18;
      const get_default4 = value10.default;
      const get_pick = get_default4.pick;
      const value19 = dependencies[4];
      const imported9 = metroRequire(value19);
      const get_platformOnly2 = imported9.platformOnly;
      const global_HermesInternal3 = H.globalValue("HermesInternal");
      const get_concat3 = global_HermesInternal3.concat;
      const value20 = Reflect.apply(get_concat3, "ReactNativeBlobUtil.android.", ["getContentIntent"]);
      const value21 = dependencies[5];
      const imported10 = metroRequire(value21);
      const get_deprecatedAlias2 = imported10.deprecatedAlias;
      const global_HermesInternal4 = H.globalValue("HermesInternal");
      const get_concat4 = global_HermesInternal4.concat;
      const value22 = Reflect.apply(get_concat4, "android.", ["getContentIntent"]);
      const value23 = get_deprecatedAlias2(value22, "open.pick", get_pick);
      const value24 = get_platformOnly2("android", value20, value23);
      value11.getContentIntent = value24;
      const get_default5 = value7.default;
      const get_addDownload = get_default5.addDownload;
      const value25 = dependencies[4];
      const imported11 = metroRequire(value25);
      const get_platformOnly3 = imported11.platformOnly;
      const global_HermesInternal5 = H.globalValue("HermesInternal");
      const get_concat5 = global_HermesInternal5.concat;
      const value26 = Reflect.apply(get_concat5, "ReactNativeBlobUtil.android.", ["addCompleteDownload"]);
      const value27 = dependencies[5];
      const imported12 = metroRequire(value27);
      const get_deprecatedAlias3 = imported12.deprecatedAlias;
      const global_HermesInternal6 = H.globalValue("HermesInternal");
      const get_concat6 = global_HermesInternal6.concat;
      const value28 = Reflect.apply(get_concat6, "android.", ["addCompleteDownload"]);
      const value29 = get_deprecatedAlias3(value28, "media.addDownload", get_addDownload);
      const value30 = get_platformOnly3("android", value26, value29);
      value11.addCompleteDownload = value30;
      const get_default6 = value4.default;
      const get_sdCardDir = get_default6.sdCardDir;
      const value31 = dependencies[4];
      const imported13 = metroRequire(value31);
      const get_platformOnly4 = imported13.platformOnly;
      const global_HermesInternal7 = H.globalValue("HermesInternal");
      const get_concat7 = global_HermesInternal7.concat;
      const value32 = Reflect.apply(get_concat7, "ReactNativeBlobUtil.android.", ["getSDCardDir"]);
      const value33 = dependencies[5];
      const imported14 = metroRequire(value33);
      const get_deprecatedAlias4 = imported14.deprecatedAlias;
      const global_HermesInternal8 = H.globalValue("HermesInternal");
      const get_concat8 = global_HermesInternal8.concat;
      const value34 = Reflect.apply(get_concat8, "android.", ["getSDCardDir"]);
      const value35 = get_deprecatedAlias4(value34, "fs.sdCardDir", get_sdCardDir);
      const value36 = get_platformOnly4("android", value32, value35);
      value11.getSDCardDir = value36;
      const get_default7 = value4.default;
      const get_sdCardApplicationDir = get_default7.sdCardApplicationDir;
      const value37 = dependencies[4];
      const imported15 = metroRequire(value37);
      const get_platformOnly5 = imported15.platformOnly;
      const global_HermesInternal9 = H.globalValue("HermesInternal");
      const get_concat9 = global_HermesInternal9.concat;
      const value38 = Reflect.apply(get_concat9, "ReactNativeBlobUtil.android.", ["getSDCardApplicationDir"]);
      const value39 = dependencies[5];
      const imported16 = metroRequire(value39);
      const get_deprecatedAlias5 = imported16.deprecatedAlias;
      const global_HermesInternal10 = H.globalValue("HermesInternal");
      const get_concat10 = global_HermesInternal10.concat;
      const value40 = Reflect.apply(get_concat10, "android.", ["getSDCardApplicationDir"]);
      const value41 = get_deprecatedAlias5(value40, "fs.sdCardApplicationDir", get_sdCardApplicationDir);
      const value42 = get_platformOnly5("android", value38, value41);
      value11.getSDCardApplicationDir = value42;
      const get_default8 = value7.default;
      const get_scan = get_default8.scan;
      const value43 = dependencies[4];
      const imported17 = metroRequire(value43);
      const get_platformOnly6 = imported17.platformOnly;
      const global_HermesInternal11 = H.globalValue("HermesInternal");
      const get_concat11 = global_HermesInternal11.concat;
      const value44 = Reflect.apply(get_concat11, "ReactNativeBlobUtil.android.", ["scanFile"]);
      const value45 = dependencies[5];
      const imported18 = metroRequire(value45);
      const get_deprecatedAlias6 = imported18.deprecatedAlias;
      const global_HermesInternal12 = H.globalValue("HermesInternal");
      const get_concat12 = global_HermesInternal12.concat;
      const value46 = Reflect.apply(get_concat12, "android.", ["scanFile"]);
      const value47 = get_deprecatedAlias6(value46, "media.scan", get_scan);
      const value48 = get_platformOnly6("android", value44, value47);
      value11.scanFile = value48;
      exports.default = value11;
      return void 0;
    }, env);
  }

  // F8263
  function make8263(env) {
    return H.capture(function fn8263(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r5 = arg1;
            r6 = arg2;
            r7 = arg3;
            r0 = void 0;
            if (r7 === r0) { block = 61; continue; }
            r0 = null;
            if (r7 === r0) { block = 61; continue; }
            r1 = r2[0];
            r4 = r1.default;
            r3 = r4.chooser;
            r1 = {mime: null, title: null};
            r1.mime = r6;
            r1.title = r7;
            r1 = Reflect.apply(r3, r4, [r5, r1]);
            block = 92; continue;
          case 61:
            r2 = r2[0];
            r4 = r2.default;
            r3 = r4.file;
            r2 = {mime: null};
            r2.mime = r6;
            r1 = Reflect.apply(r3, r4, [r5, r2]);
          case 92:
            return r1;
        }
      }
    }, env);
  }

  return make1115(void 0);
};
