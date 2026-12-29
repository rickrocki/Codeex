// Metro 1886 · hasEdgeRailEntry
module.exports = function(H) {
  // F1887
  function make1887(env) {
    return H.capture(function module1886(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.hasEdgeRailEntry = make13276(scope);
      exports.registerEdgeRailEntry = make13274(scope);
      exports.toggleEdgeRailEntry = make13275(scope);
      const global_Map = H.globalValue("Map");
      const value2 = Reflect.construct(global_Map, []);
      const value3 = H.isObject(value2) ? value2 : void 0;
      scope[2] = value3;
      return void 0;
    }, env);
  }

  // F13274 · registerEdgeRailEntry
  function make13274(env) {
    return H.capture(function registerEdgeRailEntry(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = env[2];
      const get_set = value.set;
      Reflect.apply(get_set, value, [arg1, arg2]);
      return make24318(scope);
    }, env);
  }

  // F13275 · toggleEdgeRailEntry
  function make13275(env) {
    return H.capture(function toggleEdgeRailEntry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r2 = env;
            r4 = arg1;
            r5 = r2[2];
            r3 = r5.get;
            r3 = Reflect.apply(r3, r5, [r4]);
            if (r3) { block = 27; continue; }
            r0 = false;
            return r0;
          case 27:
            r5 = r3.run;
            if (r5) { block = 270; continue; }
            r7 = r3.restore;
            r6 = r3.minimize;
            if (!r7) { block = 57; continue; }
            if (r6) { block = 61; continue; }
          case 57:
            r0 = false;
            return r0;
          case 61:
            r5 = r2[0];
            r2 = r2[1];
            r8 = r2[0];
            r0 = void 0;
            r8 = Reflect.apply(r5, r0, [r8]);
            r8 = r8.isStackActive;
            r8 = Reflect.apply(r8, r0, [r4]);
            if (r8) { block = 242; continue; }
            r7 = Reflect.apply(r7, r0, []);
            r1 = false;
            if (r7 === r1) { block = 238; continue; }
            r7 = r2[0];
            r7 = Reflect.apply(r5, r0, [r7]);
            r8 = r7.minimizeToStack;
            r7 = {key: null, labelKey: null};
            r7.key = r4;
            r9 = r3.labelKey;
            r7.labelKey = r9;
            r9 = r3.label;
            if (!(r9 === r0)) { block = 158; continue; }
            r9 = {};
            block = 176; continue;
          case 158:
            r10 = {label: null};
            r11 = r3.label;
            r10.label = r11;
            r9 = r10;
          case 176:
            r13 = r7;
            r12 = r9;
            r9 = H.spread(r13, r12);
            r9 = r3.iconUri;
            if (!(r9 === r0)) { block = 200; continue; }
            r9 = {};
            block = 219; continue;
          case 200:
            r10 = {iconUri: null};
            r11 = r3.iconUri;
            r10.iconUri = r11;
            r9 = r10;
          case 219:
            r13 = r7;
            r12 = r9;
            r9 = H.spread(r13, r12);
            r7 = Reflect.apply(r8, r0, [r7]);
            r1 = true;
            return r1;
          case 238:
            r1 = true;
            return r1;
          case 242:
            r6 = Reflect.apply(r6, r0, []);
            r2 = r2[0];
            r2 = Reflect.apply(r5, r0, [r2]);
            r2 = r2.restoreFromStack;
            r2 = Reflect.apply(r2, r0, [r4]);
            r0 = true;
            return r0;
          case 270:
            r2 = r3.run;
            r2 = Reflect.apply(r2, r3, []);
            r0 = true;
            return r0;
        }
      }
    }, env);
  }

  // F13276 · hasEdgeRailEntry
  function make13276(env) {
    return H.capture(function hasEdgeRailEntry(arg1) {
      const value = env[2];
      const get_has = value.has;
      return Reflect.apply(get_has, value, [arg1]);
    }, env);
  }

  // F24318
  function make24318(env) {
    return H.capture(function fn24318() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.get;
      r2 = r1[0];
      r4 = Reflect.apply(r4, r3, [r2]);
      r1 = r1[1];
      if (!(!(r4 === r1))) {
        r1 = r3.delete;
        r1 = Reflect.apply(r1, r3, [r2]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make1887(void 0);
};
