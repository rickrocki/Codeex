// Metro 2104 · localAgentDirectory
module.exports = function(H) {
  // F2105
  function make2105(env) {
    return H.capture(function module2104(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_localAgentDirectory = make14723(scope);
      scope[9] = fn_localAgentDirectory;
      const fn_ensureLocalAgentDirectory = make14724(scope);
      scope[11] = fn_ensureLocalAgentDirectory;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.LOCAL_AGENT_DB_NAME = void 0;
      exports.LOCAL_AGENT_SCHEMA_VERSION = void 0;
      exports.ensureLocalAgentDirectory = fn_ensureLocalAgentDirectory;
      exports.localAgentDb = make14725(scope);
      exports.localAgentDirectory = fn_localAgentDirectory;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[0];
      const imported3 = metroRequire(value5);
      const get_default2 = imported3.default;
      const value6 = dependencies[2];
      const imported4 = metroRequire(value6);
      const value7 = Reflect.apply(get_default2, imported3, [imported4]);
      scope[3] = value7;
      exports.LOCAL_AGENT_DB_NAME = "dsh-agent.sqlite";
      scope[4] = "dsh-agent.sqlite";
      exports.LOCAL_AGENT_SCHEMA_VERSION = 4;
      scope[5] = 4;
      scope[6] = "dsh-agent";
      const value8 = ["CREATE TABLE IF NOT EXISTS messages (\n    id TEXT PRIMARY KEY NOT NULL,\n    chat_id TEXT NOT NULL,\n    role TEXT NOT NULL,\n    text TEXT NOT NULL DEFAULT '',\n    thinking TEXT NOT NULL DEFAULT '',\n    status TEXT NOT NULL,\n    error_code TEXT NOT NULL DEFAULT '',\n    at INTEGER NOT NULL,\n    sort INTEGER NOT NULL,\n    parent_id TEXT,\n    steps TEXT NOT NULL DEFAULT '',\n    usage TEXT NOT NULL DEFAULT '',\n    timing TEXT NOT NULL DEFAULT ''\n  )", "CREATE INDEX IF NOT EXISTS messages_chat_sort ON messages (chat_id, sort)", "CREATE TABLE IF NOT EXISTS attachments (\n    id TEXT PRIMARY KEY NOT NULL,\n    message_id TEXT NOT NULL,\n    kind TEXT NOT NULL,\n    name TEXT NOT NULL DEFAULT '',\n    size INTEGER NOT NULL DEFAULT 0,\n    path TEXT NOT NULL DEFAULT '',\n    remote_url TEXT NOT NULL DEFAULT ''\n  )", "CREATE INDEX IF NOT EXISTS attachments_message ON attachments (message_id)", "CREATE TABLE IF NOT EXISTS chat_state (\n    chat_id TEXT PRIMARY KEY NOT NULL,\n    active_leaf_id TEXT\n  )"];
      scope[7] = value8;
      const value9 = ["CREATE INDEX IF NOT EXISTS messages_chat_at ON messages (chat_id, at)"];
      scope[8] = value9;
      const global_Map = H.globalValue("Map");
      const value10 = Reflect.construct(global_Map, []);
      const value11 = H.isObject(value10) ? value10 : void 0;
      scope[10] = value11;
      scope[12] = null;
      scope[13] = null;
      return void 0;
    }, env);
  }

  // F14723 · localAgentDirectory
  function make14723(env) {
    return H.capture(function localAgentDirectory() {
      const value = env[3];
      const get_default = value.default;
      const get_fs = get_default.fs;
      const get_dirs = get_fs.dirs;
      const get_DocumentDir = get_dirs.DocumentDir;
      const value2 = env[6];
      const global_HermesInternal = H.globalValue("HermesInternal");
      const get_concat = global_HermesInternal.concat;
      return Reflect.apply(get_concat, "", [get_DocumentDir, "/", value2]);
    }, env);
  }

  // F14724 · ensureLocalAgentDirectory
  function make14724(env) {
    return H.capture(function ensureLocalAgentDirectory(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r3 = H.scope(env);
      r6 = arg1;
      r3[0] = r6;
      r5 = r2[10];
      r1 = r5.get;
      r1 = Reflect.apply(r1, r5, [r6]);
      if (!(r1)) {
        r2 = r2[2];
        r4 = r2.default;
        r0 = void 0;
        r2 = make25461(r3);
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = Reflect.apply(r2, r0, []);
        r4 = r5.set;
        r4 = Reflect.apply(r4, r5, [r6, r2]);
        r5 = r2.then;
        r4 = make25463(r3);
        r3 = make25462(r3);
        r3 = Reflect.apply(r5, r2, [r3, r4]);
        return r2;
      }
      return r1;
    }, env);
  }

  // F14725 · localAgentDb
  function make14725(env) {
    return H.capture(function localAgentDb() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[12];
      if (!(r2)) {
        r2 = r1[13];
        if (!(r2)) {
          r3 = r1[2];
          r4 = r3.default;
          r0 = void 0;
          r3 = make25464(r1);
          r3 = Reflect.apply(r4, r0, [r3]);
          r3 = Reflect.apply(r3, r0, []);
          r1[13] = r3;
          return r3;
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Promise");
      r2 = r3.resolve;
      r1 = r1[12];
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F25461
  function make25461(env) {
    return H.capture(function fn25461() {
      const scope = H.scope(env);
      scope[1] = 0;
      scope[2] = 0;
      return H.generator(make33176(scope));
    }, env);
  }

  // F25462
  function make25462(env) {
    return H.capture(function fn25462() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25463
  function make25463(env) {
    return H.capture(function fn25463() {
      const get_p = env.p;
      const value = get_p[10];
      const get_delete = value.delete;
      const value2 = env[0];
      return Reflect.apply(get_delete, value, [value2]);
    }, env);
  }

  // F25464
  function make25464(env) {
    return H.capture(function fn25464() {
      const scope = H.scope(env);
      scope[10] = 0;
      scope[11] = 0;
      scope[9] = 0;
      return H.generator(make33177(scope));
    }, env);
  }

  // F33176 · ?anon_0_
  function make33176(env) {
    return H.capture(function fn33176() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[2];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 397; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 360; continue; }
              handler = 349;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[1];
              r5 = 0;
              if (r5 === r7) { block = 243; continue; }
              r5 = 1;
              if (r5 === r7) { block = 121; continue; }
              if (r3 === r5) { block = 112; continue; }
              if (r3 === r4) { block = 93; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: void 0, done: true};
              return r7;
            case 93:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 112:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 121:
              handler = 349;
              if (r3 === r5) { block = 234; continue; }
              if (r3 === r4) { block = 215; continue; }
              if (r0) { block = 196; continue; }
              r7 = r1[0];
              r8 = r7.p;
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.mkdir;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 196:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 215:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 234:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 243:
              handler = 349;
              r5 = 1;
              if (r3 === r5) { block = 340; continue; }
              if (r3 === r4) { block = 321; continue; }
              r7 = env.p;
              r1[0] = r7;
              r8 = r7.p;
              r8 = r8[3];
              r8 = r8.default;
              r9 = r8.fs;
              r8 = r9.exists;
              r7 = r7[0];
              r7 = Reflect.apply(r8, r9, [r7]);
              r1[1] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 321:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 340:
              handler = 349;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 349:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 360:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 395; continue; }
              if (r3 === r4) { block = 383; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 383:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 395:
              handler = -1;
              throw r0;
            case 397:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r10 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r10);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33177 · ?anon_0_
  function make33177(env) {
    return H.capture(function fn33177() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[11];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 1302; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r24 = r2;
              r7 = 3;
              r5 = 1;
              r23 = 5;
              r22 = 6;
              r21 = 8;
              r20 = 10;
              r19 = 4;
              r18 = 0;
              r17 = null;
              r16 = globalThis;
              r15 = "PRAGMA user_version = ";
              r14 = 9;
              r13 = 11;
              r12 = void 0;
              r11 = env.p;
              r10 = " TEXT NOT NULL DEFAULT ''";
              r9 = "ALTER TABLE messages ADD COLUMN ";
              r8 = 7;
              if (r24 === r7) { block = 1268; continue; }
            case 95:
              handler = 1168;
              r2 = r4;
              r1[11] = r4;
              r24 = r1[10];
              switch (r24) {
                case 0: block = 825; break;
                case 1: block = 804; break;
                case 2: block = 434; break;
                case 3: block = 414; break;
                case 4: block = 346; break;
                case 5: block = 326; break;
                case 6: block = 313; break;
                case 7: block = 248; break;
                case 8: block = 228; break;
                case 9: block = 133; break;
                case 10: block = 124; break;
                default: block = 947;
              }
              continue;
            case 124:
              handler = 1168;
              r1[9] = r23;
              block = 965; continue;
            case 133:
              handler = 1168;
              if (r3 === r5) { block = 219; continue; }
              if (r3 === r4) { block = 188; continue; }
              r25 = r1[6];
              r24 = r1[7];
              r26 = r25[1];
              r24[12] = r26;
              r25 = r25[1];
              r1[9] = r18;
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r25;
              return r24;
            case 188:
              handler = 1168;
              r1[9] = r18;
              r24 = r1[7];
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 219:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 228:
              handler = 1168;
              r24 = r1[8];
              r6 = r24;
              r1[9] = r5;
              r25 = r1[4];
              H.close(r25, true);
              throw r24;
            case 248:
              handler = 1168;
              if (r3 === r5) { block = 304; continue; }
              if (r3 === r4) { block = 262; continue; }
              r1[9] = r7;
              block = 317; continue;
            case 262:
              handler = 1168;
              r1[9] = r5;
              r24 = r1[2];
              H.close(r24, false);
              r1[9] = r18;
              r24 = r1[7];
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 304:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 313:
              handler = 1168;
              r1[9] = r7;
            case 317:
              handler = 1168;
              r1[9] = r5;
              block = 638; continue;
            case 326:
              handler = 1168;
              r24 = r1[8];
              r6 = r24;
              r1[9] = r5;
              r25 = r1[2];
              H.close(r25, true);
              throw r24;
            case 346:
              handler = 1168;
              if (r3 === r5) { block = 405; continue; }
              if (r3 === r4) { block = 363; continue; }
              r1[9] = r5;
              block = 532; continue;
            case 363:
              handler = 1168;
              r1[9] = r5;
              r24 = r1[0];
              H.close(r24, false);
              r1[9] = r18;
              r24 = r1[7];
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 405:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 414:
              handler = 1168;
              r24 = r1[8];
              r6 = r24;
              r1[9] = r5;
              r25 = r1[0];
              H.close(r25, true);
              throw r24;
            case 434:
              handler = 1168;
              if (r3 === r5) { block = 795; continue; }
              if (r3 === r4) { block = 764; continue; }
              r26 = r1[6];
              r24 = r1[7];
              r27 = r24[0];
              r25 = r24[1];
              r25 = r25[3];
              r25 = Reflect.apply(r27, r12, [r25]);
              r27 = r25.open;
              r25 = {name: null, location: null};
              r28 = r24[4];
              r25.name = r28;
              r28 = r26[0];
              r25.location = r28;
              r25 = Reflect.apply(r27, r12, [r25]);
              r26[1] = r25;
              r24 = r24[7];
              r1[1] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[1] = r25;
              r1[0] = r24;
            case 532:
              handler = 1168;
              r25 = r1[1];
              r24 = r1[0];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[0] = r24;
              if (r24 === r12) { block = 610; continue; }
              r24 = r1[6];
              r1[9] = r4;
              r24[2] = r25;
              r26 = r24[1];
              r25 = r26.execute;
              r24 = r24[2];
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[10] = r19;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 610:
              handler = 1168;
              r24 = ["steps", "usage", "timing"];
              r1[3] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[3] = r25;
              r1[2] = r24;
            case 638:
              handler = 1168;
              r25 = r1[3];
              r24 = r1[2];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[2] = r24;
              if (r24 === r12) { block = 733; continue; }
              r24 = r1[6];
              r24[3] = r25;
              r1[9] = r19;
              r26 = r24[1];
              r25 = r26.execute;
              r27 = r24[3];
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r9, [r27, r10]);
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[10] = r8;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 733:
              handler = 1168;
              r24 = r1[7];
              r24 = r24[8];
              r1[5] = r24;
              r25 = r24;
              r24 = H.begin(r25);
              r1[5] = r25;
              r1[4] = r24;
              block = 969; continue;
            case 764:
              handler = 1168;
              r1[9] = r18;
              r24 = r1[7];
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 795:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 804:
              handler = 1168;
              r25 = r1[7];
              r24 = r1[8];
              r6 = r24;
              r1[9] = r18;
              r25[13] = r17;
              throw r24;
            case 825:
              handler = 1168;
              if (r3 === r5) { block = 938; continue; }
              if (r3 === r4) { block = 919; continue; }
              r1[7] = r11;
              r24 = H.scope(null);
              r1[6] = r24;
              r24[0] = r12;
              r24[1] = r12;
              r24[2] = r12;
              r24[3] = r12;
              r24[4] = r12;
              r1[9] = r5;
              r25 = r11[9];
              r25 = Reflect.apply(r25, r12, []);
              r24[0] = r25;
              r24 = r11[11];
              r25 = Reflect.apply(r24, r12, [r25]);
              r1[10] = r4;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 919:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 938:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 947:
              handler = 1168;
              if (r3 === r5) { block = 1159; continue; }
              if (r3 === r4) { block = 1117; continue; }
              r1[9] = r23;
            case 965:
              handler = 1168;
              r1[9] = r5;
            case 969:
              handler = 1168;
              r25 = r1[5];
              r24 = r1[4];
              step = H.next(r24); if (step) { r25 = step.value; } else { r24 = r25 = void 0; };
              r1[4] = r24;
              if (r24 === r12) { block = 1047; continue; }
              r24 = r1[6];
              r24[4] = r25;
              r1[9] = r22;
              r26 = r24[1];
              r25 = r26.execute;
              r24 = r24[4];
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[10] = r13;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1047:
              handler = 1168;
              r25 = r1[6];
              r24 = r1[7];
              r26 = r25[1];
              r25 = r26.execute;
              r27 = r24[5];
              r24 = H.globalValue("HermesInternal");
              r24 = r24.concat;
              r24 = Reflect.apply(r24, r15, [r27]);
              r25 = Reflect.apply(r25, r26, [r24]);
              r1[10] = r14;
              r2 = r5;
              r1[11] = r5;
              handler = -1;
              r24 = {value: null, done: false};
              r24.value = r25;
              return r24;
            case 1117:
              handler = 1168;
              r1[9] = r5;
              r24 = r1[4];
              H.close(r24, false);
              r1[9] = r18;
              r24 = r1[7];
              r24[13] = r17;
              r2 = r7;
              r1[11] = r7;
              handler = -1;
              r24 = {value: null, done: true};
              r24.value = r0;
              return r24;
            case 1159:
              handler = 1168;
              r2 = r7;
              r1[11] = r7;
              throw r0;
            case 1168:
              handler = -1;
              r24 = caught;
              r6 = r24;
              r1[8] = r24;
              r24 = r1[9];
              if (r18 === r24) { block = 1259; continue; }
              if (r5 === r24) { block = 1250; continue; }
              if (r4 === r24) { block = 1241; continue; }
              if (r7 === r24) { block = 1232; continue; }
              if (r19 === r24) { block = 1223; continue; }
              if (r23 === r24) { block = 1214; continue; }
              r1[10] = r20;
              block = 95; continue;
            case 1214:
              handler = -1;
              r1[10] = r21;
              block = 95; continue;
            case 1223:
              handler = -1;
              r1[10] = r22;
              block = 95; continue;
            case 1232:
              handler = -1;
              r1[10] = r23;
              block = 95; continue;
            case 1241:
              handler = -1;
              r1[10] = r7;
              block = 95; continue;
            case 1250:
              handler = -1;
              r1[10] = r5;
              block = 95; continue;
            case 1259:
              handler = -1;
              r2 = r7;
              r1[11] = r7;
              throw r6;
            case 1268:
              handler = -1;
              if (r3 === r5) { block = 1300; continue; }
              if (r3 === r4) { block = 1288; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 1288:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 1300:
              handler = -1;
              throw r0;
            case 1302:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[11] = r0;
              r30 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r30);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2105(void 0);
};
