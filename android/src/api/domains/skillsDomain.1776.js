// Metro 1776 · skillsDomain
module.exports = function(H) {
  // F1777
  function make1777(env) {
    return H.capture(function module1776(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.skillsDomain = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = {skills: null, skillList: null, skillContent: null, skillCreate: null, skillSave: null, skillDelete: null, skillTrash: null, skillTrashRestore: null};
      value5.skills = make12231(scope);
      value5.skillList = make12232(scope);
      value5.skillContent = make12233(scope);
      value5.skillCreate = make12234(scope);
      value5.skillSave = make12235(scope);
      value5.skillDelete = make12236(scope);
      value5.skillTrash = make12237(scope);
      value5.skillTrashRestore = make12238(scope);
      exports.skillsDomain = value5;
      return void 0;
    }, env);
  }

  // F12231 · skills
  function make12231(env) {
    return H.capture(function skills(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23632(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12232 · skillList
  function make12232(env) {
    return H.capture(function skillList(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23633(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12233 · skillContent
  function make12233(env) {
    return H.capture(function skillContent(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      const value = H.thisArg(this);
      scope[3] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23634(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12234 · skillCreate
  function make12234(env) {
    return H.capture(function skillCreate(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23635(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12235 · skillSave
  function make12235(env) {
    return H.capture(function skillSave(arg1, arg2, arg3, arg4, arg5, arg6) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      scope[4] = arg5;
      scope[5] = arg6;
      const value = H.thisArg(this);
      scope[6] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23636(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12236 · skillDelete
  function make12236(env) {
    return H.capture(function skillDelete(arg1, arg2, arg3, arg4) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[3] = arg4;
      const value = H.thisArg(this);
      scope[4] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23637(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12237 · skillTrash
  function make12237(env) {
    return H.capture(function skillTrash(arg1) {
      const scope = H.scope(env);
      scope[0] = arg1;
      const value = H.thisArg(this);
      scope[1] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23638(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F12238 · skillTrashRestore
  function make12238(env) {
    return H.capture(function skillTrashRestore(arg1, arg2) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = H.thisArg(this);
      scope[2] = value;
      const value2 = env[2];
      const get_default = value2.default;
      const value3 = make23639(scope);
      const value4 = get_default(value3);
      return value4();
    }, env);
  }

  // F23632
  function make23632(env) {
    return H.capture(function fn23632() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32236(scope));
    }, env);
  }

  // F23633
  function make23633(env) {
    return H.capture(function fn23633() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32237(scope));
    }, env);
  }

  // F23634
  function make23634(env) {
    return H.capture(function fn23634() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32238(scope));
    }, env);
  }

  // F23635
  function make23635(env) {
    return H.capture(function fn23635() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32239(scope));
    }, env);
  }

  // F23636
  function make23636(env) {
    return H.capture(function fn23636() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32240(scope));
    }, env);
  }

  // F23637
  function make23637(env) {
    return H.capture(function fn23637() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32241(scope));
    }, env);
  }

  // F23638
  function make23638(env) {
    return H.capture(function fn23638() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32242(scope));
    }, env);
  }

  // F23639
  function make23639(env) {
    return H.capture(function fn23639() {
      const scope = H.scope(env);
      scope[2] = 0;
      scope[3] = 0;
      return H.generator(make32243(scope));
    }, env);
  }

  // F32236 · ?anon_0_
  function make32236(env) {
    return H.capture(function fn32236() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 576; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 539; continue; }
              handler = 528;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 286; continue; }
              r5 = 1;
              if (r5 === r7) { block = 193; continue; }
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 165; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.skills;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 122; continue; }
              r7 = [];
              block = 136; continue;
            case 122:
              handler = 528;
              r8 = r1[0];
              r8 = r8[1];
              r7 = r8.skills;
            case 136:
              handler = 528;
              r8 = {skills: null};
              r8.skills = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 165:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 184:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 193:
              handler = 528;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 286:
              handler = 528;
              r5 = 1;
              if (r3 === r5) { block = 519; continue; }
              if (r3 === r4) { block = 500; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.skills;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 500:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 519:
              handler = 528;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 528:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 539:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 574; continue; }
              if (r3 === r4) { block = 562; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 562:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 574:
              handler = -1;
              throw r0;
            case 576:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32237 · ?anon_0_
  function make32237(env) {
    return H.capture(function fn32237() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 716; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 679; continue; }
              handler = 668;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 422; continue; }
              r5 = 1;
              if (r5 === r7) { block = 329; continue; }
              if (r3 === r5) { block = 320; continue; }
              if (r3 === r4) { block = 301; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = r7[1];
              if (!r8) { block = 133; continue; }
              r7 = r7[1];
              r7 = r7.roots;
              if (!r7) { block = 133; continue; }
              r7 = r1[0];
              r7 = r7[1];
              r7 = r7.roots;
              if (typeof r7 === "object") { block = 145; continue; }
            case 133:
              handler = 668;
              r8 = {workspace: false, user: false};
              block = 159; continue;
            case 145:
              handler = 668;
              r7 = r1[0];
              r7 = r7[1];
              r8 = r7.roots;
            case 159:
              handler = 668;
              r7 = r1[0];
              r7[2] = r8;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.skills;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 204; continue; }
              r7 = [];
              block = 218; continue;
            case 204:
              handler = 668;
              r8 = r1[0];
              r8 = r8[1];
              r7 = r8.skills;
            case 218:
              handler = 668;
              r8 = {skills: null, roots: null};
              r9 = r1[0];
              r8.skills = r7;
              r7 = {workspace: null, user: null};
              r10 = r9[2];
              r10 = r10.workspace;
              r10 = !r10;
              r10 = !r10;
              r7.workspace = r10;
              r9 = r9[2];
              r9 = r9.user;
              r9 = !r9;
              r9 = !r9;
              r7.user = r9;
              r8.roots = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 301:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 320:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 329:
              handler = 668;
              if (r3 === r5) { block = 413; continue; }
              if (r3 === r4) { block = 394; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 394:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 413:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 422:
              handler = 668;
              r5 = 1;
              if (r3 === r5) { block = 659; continue; }
              if (r3 === r4) { block = 640; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r7[2] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.skillList;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 640:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 659:
              handler = 668;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 668:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 679:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 714; continue; }
              if (r3 === r4) { block = 702; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 702:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 714:
              handler = -1;
              throw r0;
            case 716:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32238 · ?anon_0_
  function make32238(env) {
    return H.capture(function fn32238() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 527; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 490; continue; }
              handler = 479;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[3];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 479;
              r5 = 1;
              if (r3 === r5) { block = 470; continue; }
              if (r3 === r4) { block = 451; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r18 = void 0;
              r7[0] = r18;
              r7 = globalThis;
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[0];
              r14 = Reflect.apply(r9, r18, [r8]);
              r9 = H.globalValue("encodeURIComponent");
              r8 = r11[1];
              r13 = Reflect.apply(r9, r18, [r8]);
              r9 = r11[2];
              r17 = "";
              r12 = r17;
              if (!r9) { block = 263; continue; }
              r8 = H.globalValue("encodeURIComponent");
              r10 = Reflect.apply(r8, r18, [r9]);
              r8 = H.globalValue("HermesInternal");
              r9 = r8.concat;
              r8 = "&scope=";
              r12 = Reflect.apply(r9, r8, [r10]);
            case 263:
              handler = 479;
              r8 = H.globalValue("HermesInternal");
              r10 = r8.concat;
              r21 = "&name=";
              r23 = "sessionId=";
              r22 = r14;
              r20 = r13;
              r19 = r12;
              r19 = Reflect.apply(r10, r23, [r22, r21, r20, r19]);
              r10 = r11[3];
              r9 = r10.request;
              r12 = r11[3];
              r8 = r12.base;
              r13 = r11.p;
              r14 = r13[0];
              r13 = r13[1];
              r15 = r13[2];
              r15 = Reflect.apply(r14, r18, [r15]);
              r15 = r15.API_BASE;
              r13 = r13[2];
              r13 = Reflect.apply(r14, r18, [r13]);
              r13 = r13.PATH;
              r21 = r13.skillContent;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r20 = "?";
              r23 = r17;
              r22 = r15;
              r7 = Reflect.apply(r13, r23, [r22, r21, r20, r19]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[3];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 451:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 470:
              handler = 479;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 479:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 490:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 525; continue; }
              if (r3 === r4) { block = 513; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 513:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 525:
              handler = -1;
              throw r0;
            case 527:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r22 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r22);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32239 · ?anon_0_
  function make32239(env) {
    return H.capture(function fn32239() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 503; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 466; continue; }
              handler = 455;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[4];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 455;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 455;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 455;
              r5 = 1;
              if (r3 === r5) { block = 446; continue; }
              if (r3 === r4) { block = 427; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[4];
              r9 = r10.request;
              r12 = r14[4];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.skillCreate;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[4];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, name: null, content: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.name = r15;
              r15 = r14[2];
              r11.content = r15;
              r16 = r14[3];
              if (r16) { block = 362; continue; }
              r14 = {};
              block = 375; continue;
            case 362:
              handler = 455;
              r15 = {scope: null};
              r15.scope = r16;
              r14 = r15;
            case 375:
              handler = 455;
              r18 = r11;
              r17 = r14;
              r14 = H.spread(r18, r17);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 427:
              handler = 455;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 446:
              handler = 455;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 455:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 466:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 501; continue; }
              if (r3 === r4) { block = 489; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 489:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 501:
              handler = -1;
              throw r0;
            case 503:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32240 · ?anon_0_
  function make32240(env) {
    return H.capture(function fn32240() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 550; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 513; continue; }
              handler = 502;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[6];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 502;
              r5 = 1;
              if (r3 === r5) { block = 493; continue; }
              if (r3 === r4) { block = 474; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[6];
              r9 = r10.request;
              r12 = r14[6];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.skillSave;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[6];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, name: null, content: null, baseRevision: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.name = r15;
              r15 = r14[2];
              r11.content = r15;
              r15 = r14[3];
              r11.baseRevision = r15;
              r17 = r14[4];
              if (r17) { block = 370; continue; }
              r15 = {};
              block = 383; continue;
            case 370:
              handler = 502;
              r16 = {scope: null};
              r16.scope = r17;
              r15 = r16;
            case 383:
              handler = 502;
              r19 = r11;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r14[5];
              if (typeof r16 === "string") { block = 409; continue; }
              r14 = {};
              block = 422; continue;
            case 409:
              handler = 502;
              r15 = {baseContent: null};
              r15.baseContent = r16;
              r14 = r15;
            case 422:
              handler = 502;
              r19 = r11;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 474:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 493:
              handler = 502;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 502:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 513:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 548; continue; }
              if (r3 === r4) { block = 536; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 536:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 548:
              handler = -1;
              throw r0;
            case 550:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32241 · ?anon_0_
  function make32241(env) {
    return H.capture(function fn32241() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 525; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 488; continue; }
              handler = 477;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[4];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 477;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 477;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 477;
              r5 = 1;
              if (r3 === r5) { block = 468; continue; }
              if (r3 === r4) { block = 449; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[4];
              r9 = r10.request;
              r12 = r14[4];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.skillDelete;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[4];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, name: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r15 = r14[1];
              r11.name = r15;
              r17 = r14[2];
              if (r17) { block = 350; continue; }
              r15 = {};
              block = 363; continue;
            case 350:
              handler = 477;
              r16 = {scope: null};
              r16.scope = r17;
              r15 = r16;
            case 363:
              handler = 477;
              r19 = r11;
              r18 = r15;
              r15 = H.spread(r19, r18);
              r16 = r14[3];
              if (r16) { block = 384; continue; }
              r14 = {};
              block = 397; continue;
            case 384:
              handler = 477;
              r15 = {baseRevision: null};
              r15.baseRevision = r16;
              r14 = r15;
            case 397:
              handler = 477;
              r19 = r11;
              r18 = r14;
              r14 = H.spread(r19, r18);
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 449:
              handler = 477;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 468:
              handler = 477;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 477:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 488:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 523; continue; }
              if (r3 === r4) { block = 511; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 511:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 523:
              handler = -1;
              throw r0;
            case 525:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r19 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r19);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32242 · ?anon_0_
  function make32242(env) {
    return H.capture(function fn32242() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 574; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 537; continue; }
              handler = 526;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 284; continue; }
              r5 = 1;
              if (r5 === r7) { block = 191; continue; }
              if (r3 === r5) { block = 182; continue; }
              if (r3 === r4) { block = 163; continue; }
              r7 = r1[0];
              r7[1] = r0;
              r8 = globalThis;
              r9 = H.globalValue("Array");
              r8 = r9.isArray;
              r7 = r7[1];
              r7 = r7.items;
              r7 = Reflect.apply(r8, r9, [r7]);
              if (r7) { block = 121; continue; }
              r7 = [];
              block = 134; continue;
            case 121:
              handler = 526;
              r8 = r1[0];
              r8 = r8[1];
              r7 = r8.items;
            case 134:
              handler = 526;
              r8 = {items: null};
              r8.items = r7;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r8;
              return r7;
            case 163:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 182:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 191:
              handler = 526;
              if (r3 === r5) { block = 275; continue; }
              if (r3 === r4) { block = 256; continue; }
              r7 = r1[0];
              r8 = r1[1];
              r7[0] = r0;
              r9 = r8[1];
              r8 = r9.unwrap;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[2] = r4;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 256:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 275:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 284:
              handler = 526;
              r5 = 1;
              if (r3 === r5) { block = 517; continue; }
              if (r3 === r4) { block = 498; continue; }
              r11 = env.p;
              r1[1] = r11;
              r7 = H.scope(null);
              r1[0] = r7;
              r15 = void 0;
              r7[0] = r15;
              r7[1] = r15;
              r10 = r11[1];
              r9 = r10.request;
              r12 = r11[1];
              r8 = r12.base;
              r7 = r11.p;
              r13 = r7[0];
              r7 = r7[1];
              r14 = r7[2];
              r14 = Reflect.apply(r13, r15, [r14]);
              r17 = r14.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r13, r15, [r7]);
              r7 = r7.PATH;
              r20 = r7.skillTrash;
              r7 = globalThis;
              r14 = H.globalValue("encodeURIComponent");
              r13 = r11[0];
              r18 = Reflect.apply(r14, r15, [r13]);
              r7 = H.globalValue("HermesInternal");
              r14 = r7.concat;
              r19 = "?sessionId=";
              r22 = "";
              r21 = r17;
              r7 = Reflect.apply(r14, r22, [r21, r20, r19, r18]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {headers: null};
              r12 = r11[1];
              r11 = r12.headers;
              r11 = Reflect.apply(r11, r12, []);
              r7.headers = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 498:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 517:
              handler = 526;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 526:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 537:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 572; continue; }
              if (r3 === r4) { block = 560; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 560:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 572:
              handler = -1;
              throw r0;
            case 574:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r21 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r21);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F32243 · ?anon_0_
  function make32243(env) {
    return H.capture(function fn32243() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[3];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 457; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 420; continue; }
              handler = 409;
              r2 = r4;
              r1[3] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 144; continue; }
              r5 = 1;
              if (r3 === r5) { block = 135; continue; }
              if (r3 === r4) { block = 116; continue; }
              r5 = r1[0];
              r7 = r1[1];
              r5[0] = r0;
              r8 = r7[2];
              r7 = r8.unwrap;
              r5 = r5[0];
              r7 = Reflect.apply(r7, r8, [r5]);
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 116:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 135:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 144:
              handler = 409;
              r5 = 1;
              if (r3 === r5) { block = 400; continue; }
              if (r3 === r4) { block = 381; continue; }
              r14 = env.p;
              r1[1] = r14;
              r7 = H.scope(null);
              r1[0] = r7;
              r13 = void 0;
              r7[0] = r13;
              r10 = r14[2];
              r9 = r10.request;
              r12 = r14[2];
              r8 = r12.base;
              r7 = r14.p;
              r11 = r7[0];
              r7 = r7[1];
              r15 = r7[2];
              r15 = Reflect.apply(r11, r13, [r15]);
              r16 = r15.API_BASE;
              r7 = r7[2];
              r7 = Reflect.apply(r11, r13, [r7]);
              r7 = r7.PATH;
              r15 = r7.skillTrashRestore;
              r11 = globalThis;
              r7 = H.globalValue("HermesInternal");
              r13 = r7.concat;
              r7 = "";
              r7 = Reflect.apply(r13, r7, [r16, r15]);
              r8 = Reflect.apply(r8, r12, [r7]);
              r7 = {method: "POST", headers: null, body: null};
              r15 = r14[2];
              r13 = r15.headers;
              r12 = true;
              r12 = Reflect.apply(r13, r15, [r12]);
              r7.headers = r12;
              r13 = H.globalValue("JSON");
              r12 = r13.stringify;
              r11 = {sessionId: null, entry: null};
              r15 = r14[0];
              r11.sessionId = r15;
              r14 = r14[1];
              r11.entry = r14;
              r11 = Reflect.apply(r12, r13, [r11]);
              r7.body = r11;
              r7 = Reflect.apply(r9, r10, [r8, r7]);
              r1[2] = r5;
              r2 = r5;
              r1[3] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 381:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 400:
              handler = 409;
              r2 = r6;
              r1[3] = r6;
              throw r0;
            case 409:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[3] = r6;
              throw r5;
            case 420:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 455; continue; }
              if (r3 === r4) { block = 443; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 443:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 455:
              handler = -1;
              throw r0;
            case 457:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[3] = r0;
              r18 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r18);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make1777(void 0);
};
