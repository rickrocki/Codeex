// Metro 2107 · openSync
module.exports = function(H) {
  // F2108
  function make2108(env) {
    return H.capture(function module2107(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = H.scope(env);
            r3 = global;
            r8 = metroRequire;
            r5[0] = r8;
            r4 = exports;
            r7 = dependencies;
            r5[1] = r7;
            r2 = make14741(r5);
            r5[5] = r2;
            r2 = globalThis;
            r11 = H.globalValue("Object");
            r10 = r11.defineProperty;
            r9 = "__esModule";
            r6 = {value: true};
            r6 = Reflect.apply(r10, r11, [r4, r9, r6]);
            r0 = void 0;
            r4.OPSQLite = r0;
            r4.getDylibPath = r0;
            r4.isIOSEmbedded = r0;
            r4.isLibsql = r0;
            r4.isSQLCipher = r0;
            r4.isTurso = r0;
            r4.moveAssetsDatabase = r0;
            r4.open = r0;
            r4.openAsync = r0;
            r4.openRemote = r0;
            r4.openSync = r0;
            r6 = r7[0];
            r10 = Reflect.apply(r8, r0, [r6]);
            r9 = r10.default;
            r6 = r7[1];
            r6 = Reflect.apply(r8, r0, [r6]);
            r6 = Reflect.apply(r9, r10, [r6]);
            r5[2] = r6;
            r7 = r7[2];
            r7 = Reflect.apply(r8, r0, [r7]);
            r5[3] = r7;
            r8 = r3.__OPSQLiteProxy;
            r1 = null;
            if (!(r8 == r1)) { block = 275; continue; }
            r8 = r7.NativeModules;
            r8 = r8.OPSQLite;
            if (r8 == r1) { block = 504; continue; }
            r7 = r7.NativeModules;
            r8 = r7.OPSQLite;
            r7 = r8.install;
            r7 = Reflect.apply(r7, r8, []);
            if (r7) { block = 262; continue; }
            r9 = H.globalValue("Error");
            r8 = void 0;
            r14 = "Failed to install op-sqlite: The native OPSQLite Module could not be installed! Looks like something went wrong when installing JSI bindings, check the native logs for more info";
            r15 = r8;
            r7 = Reflect.construct(r9, [r14]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 262:
            r7 = r3.__OPSQLiteProxy;
            if (r7 == r1) { block = 475; continue; }
          case 275:
            r3 = r3.__OPSQLiteProxy;
            r4.OPSQLite = r3;
            r5[4] = r3;
            r3 = make14742(r5);
            r4.openSync = r3;
            r3 = make14743(r5);
            r4.openRemote = r3;
            r3 = make14744(r5);
            r5[6] = r3;
            r4.open = r3;
            r3 = H.scope(r5);
            r3[0] = r0;
            r8 = r6.default;
            r7 = make25475(r3);
            r7 = Reflect.apply(r8, r0, [r7]);
            r3[0] = r7;
            r3 = make25476(r3);
            r4.openAsync = r3;
            r3 = H.scope(r5);
            r3[0] = r0;
            r7 = r6.default;
            r6 = make25477(r3);
            r6 = Reflect.apply(r7, r0, [r6]);
            r3[0] = r6;
            r3 = make25478(r3);
            r4.moveAssetsDatabase = r3;
            r3 = make14745(r5);
            r4.getDylibPath = r3;
            r3 = make14746(r5);
            r4.isSQLCipher = r3;
            r3 = make14747(r5);
            r5[7] = r3;
            r4.isLibsql = r3;
            r3 = make14748(r5);
            r5[8] = r3;
            r4.isTurso = r3;
            r3 = make14749(r0);
            r4.isIOSEmbedded = r3;
            return r0;
          case 475:
            r5 = H.globalValue("Error");
            r4 = void 0;
            r14 = "OPSqlite native object is not available. Something is wrong. Check the native logs for more information.";
            r15 = r4;
            r3 = Reflect.construct(r5, [r14]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          case 504:
            r4 = H.globalValue("Error");
            r3 = void 0;
            r14 = "Base module not found. Did you do a pod install/clear the gradle cache?";
            r15 = r3;
            r2 = Reflect.construct(r4, [r14]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
        }
      }
    }, env);
  }

  // F14741 · enhanceDB
  function make14741(env) {
    return H.capture(function enhanceDB(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      const value = {queue: null, inProgress: false};
      const value2 = [];
      value.queue = value2;
      scope[2] = value;
      scope[3] = make25472(scope);
      const get_inTransaction = arg1.inTransaction;
      scope[4] = get_inTransaction;
      const value3 = {delete: null, attach: null, detach: null, loadFile: null, updateHook: null, commitHook: null, rollbackHook: null, loadExtension: null, getDbPath: null, reactiveExecute: null, sync: null, setReservedBytes: null, getReservedBytes: null, close: null, interrupt: null, executeSync: null, closeAsync: null, flushPendingReactiveQueries: null, executeBatch: null, executeWithHostObjects: null, executeRaw: null, executeRawSync: null, executeRawAsync: null, executeAsync: null, execute: null, prepareStatement: null, transaction: null};
      const get_delete = arg1.delete;
      value3.delete = get_delete;
      const get_attach = arg1.attach;
      value3.attach = get_attach;
      const get_detach = arg1.detach;
      value3.detach = get_detach;
      const get_loadFile = arg1.loadFile;
      value3.loadFile = get_loadFile;
      const get_updateHook = arg1.updateHook;
      value3.updateHook = get_updateHook;
      const get_commitHook = arg1.commitHook;
      value3.commitHook = get_commitHook;
      const get_rollbackHook = arg1.rollbackHook;
      value3.rollbackHook = get_rollbackHook;
      const get_loadExtension = arg1.loadExtension;
      value3.loadExtension = get_loadExtension;
      const get_getDbPath = arg1.getDbPath;
      value3.getDbPath = get_getDbPath;
      const get_reactiveExecute = arg1.reactiveExecute;
      value3.reactiveExecute = get_reactiveExecute;
      const get_sync = arg1.sync;
      value3.sync = get_sync;
      const get_setReservedBytes = arg1.setReservedBytes;
      value3.setReservedBytes = get_setReservedBytes;
      const get_getReservedBytes = arg1.getReservedBytes;
      value3.getReservedBytes = get_getReservedBytes;
      const get_close = arg1.close;
      value3.close = get_close;
      const get_interrupt = arg1.interrupt;
      value3.interrupt = get_interrupt;
      const get_executeSync = arg1.executeSync;
      value3.executeSync = get_executeSync;
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const value4 = env[2];
      const get_default = value4.default;
      const value5 = make33184(scope2);
      const value6 = get_default(value5);
      scope2[0] = value6;
      value3.closeAsync = make33185(scope2);
      const get_flushPendingReactiveQueries = arg1.flushPendingReactiveQueries;
      value3.flushPendingReactiveQueries = get_flushPendingReactiveQueries;
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value4.default;
      const value7 = make33186(scope3);
      const value8 = get_default2(value7);
      scope3[0] = value8;
      value3.executeBatch = make33187(scope3);
      const scope4 = H.scope(scope);
      scope4[0] = void 0;
      const get_default3 = value4.default;
      const value9 = make33188(scope4);
      const value10 = get_default3(value9);
      scope4[0] = value10;
      value3.executeWithHostObjects = make33189(scope4);
      const scope5 = H.scope(scope);
      scope5[0] = void 0;
      const get_default4 = value4.default;
      const value11 = make33190(scope5);
      const value12 = get_default4(value11);
      scope5[0] = value12;
      value3.executeRaw = make33191(scope5);
      value3.executeRawSync = make25473(scope);
      const scope6 = H.scope(scope);
      scope6[0] = void 0;
      const get_default5 = value4.default;
      const value13 = make33192(scope6);
      const value14 = get_default5(value13);
      scope6[0] = value14;
      value3.executeRawAsync = make33193(scope6);
      const scope7 = H.scope(scope);
      scope7[0] = void 0;
      const get_default6 = value4.default;
      const value15 = make33194(scope7);
      const value16 = get_default6(value15);
      scope7[0] = value16;
      value3.executeAsync = make33195(scope7);
      const scope8 = H.scope(scope);
      scope8[0] = void 0;
      const get_default7 = value4.default;
      const value17 = make33196(scope8);
      const value18 = get_default7(value17);
      scope8[0] = value18;
      value3.execute = make33197(scope8);
      value3.prepareStatement = make25474(scope);
      const scope9 = H.scope(scope);
      scope9[0] = void 0;
      const get_default8 = value4.default;
      const value19 = make33199(scope9);
      const value20 = get_default8(value19);
      scope9[0] = value20;
      value3.transaction = make33200(scope9);
      scope[5] = value3;
      return value3;
    }, env);
  }

  // F14742 · openSync
  function make14742(env) {
    return H.capture(function openSync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[7];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r4 = r1[4];
      r2 = r4.isLibsql;
      r2 = Reflect.apply(r2, r4, []);
      if (!(r2)) {
        r2 = r1[8];
        if (!(typeof r2 === "function")) {
          r7 = "Trying to call a non-function";
          r2 = H.invalid(r7);
        }
        r2 = r4.isTurso;
        r2 = Reflect.apply(r2, r4, []);
        if (!(r2)) {
          r2 = globalThis;
          r5 = H.globalValue("Error");
          r3 = void 0;
          r7 = "This function is only available for libsql or turso backends";
          r8 = r3;
          r2 = Reflect.construct(r5, [r7]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r3 = arg1;
      r2 = r4.openSync;
      r2 = Reflect.apply(r2, r4, [r3]);
      r1 = r1[5];
      r0 = 0;
      r1 = Reflect.apply(r1, r0, [r2, r3]);
      return r1;
    }, env);
  }

  // F14743 · openRemote
  function make14743(env) {
    return H.capture(function openRemote(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = env;
      r2 = r1[7];
      if (!(typeof r2 === "function")) {
        r7 = "Trying to call a non-function";
        r2 = H.invalid(r7);
      }
      r4 = r1[4];
      r2 = r4.isLibsql;
      r2 = Reflect.apply(r2, r4, []);
      if (!(r2)) {
        r2 = r1[8];
        if (!(typeof r2 === "function")) {
          r7 = "Trying to call a non-function";
          r2 = H.invalid(r7);
        }
        r2 = r4.isTurso;
        r2 = Reflect.apply(r2, r4, []);
        if (!(r2)) {
          r2 = globalThis;
          r5 = H.globalValue("Error");
          r3 = void 0;
          r7 = "This function is only available for libsql or turso backends";
          r8 = r3;
          r2 = Reflect.construct(r5, [r7]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
      }
      r3 = arg1;
      r2 = r4.openRemote;
      r2 = Reflect.apply(r2, r4, [r3]);
      r1 = r1[5];
      r0 = 0;
      r1 = Reflect.apply(r1, r0, [r2, r3]);
      return r1;
    }, env);
  }

  // F14744 · open
  function make14744(env) {
    return H.capture(function open(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r4 = arg1;
      r6 = r4.location;
      r1 = null;
      r1 = r6 == r1;
      r2 = void 0;
      if (!(r1)) {
        r5 = r6.startsWith;
        r3 = "file://";
        r2 = Reflect.apply(r5, r6, [r3]);
      }
      if (r2) {
        r3 = r4.location;
        r2 = r3.substring;
        r0 = 7;
        r2 = Reflect.apply(r2, r3, [r0]);
        r4.location = r2;
      }
      r2 = env;
      r5 = r2[4];
      r3 = r5.open;
      r3 = Reflect.apply(r3, r5, [r4]);
      r2 = r2[5];
      r0 = 0;
      r2 = Reflect.apply(r2, r0, [r3, r4]);
      return r2;
    }, env);
  }

  // F14745 · getDylibPath
  function make14745(env) {
    return H.capture(function getDylibPath(arg1, arg2) {
      "use strict";
      const value = env[3];
      const get_NativeModules = value.NativeModules;
      const get_OPSQLite = get_NativeModules.OPSQLite;
      const get_getDylibPath = get_OPSQLite.getDylibPath;
      return Reflect.apply(get_getDylibPath, get_OPSQLite, [arg1, arg2]);
    }, env);
  }

  // F14746 · isSQLCipher
  function make14746(env) {
    return H.capture(function isSQLCipher() {
      "use strict";
      const value = env[4];
      const get_isSQLCipher = value.isSQLCipher;
      return Reflect.apply(get_isSQLCipher, value, []);
    }, env);
  }

  // F14747 · isLibsql
  function make14747(env) {
    return H.capture(function isLibsql() {
      "use strict";
      const value = env[4];
      const get_isLibsql = value.isLibsql;
      return Reflect.apply(get_isLibsql, value, []);
    }, env);
  }

  // F14748 · isTurso
  function make14748(env) {
    return H.capture(function isTurso() {
      "use strict";
      const value = env[4];
      const get_isTurso = value.isTurso;
      return Reflect.apply(get_isTurso, value, []);
    }, env);
  }

  // F14749 · isIOSEmbedded
  function make14749(env) {
    return H.capture(function isIOSEmbedded() {
      "use strict";
      return false;
    }, env);
  }

  // F25472 · startNextTransaction
  function make25472(env) {
    return H.capture(function startNextTransaction() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[2];
      r1 = r2.inProgress;
      if (!(r1)) {
        r1 = r2.queue;
        r1 = r1.length;
        if (r1) {
          r1 = H.scope(null);
          r0 = true;
          r2.inProgress = r0;
          r3 = r2.queue;
          r2 = r3.shift;
          r3 = Reflect.apply(r2, r3, []);
          r1[0] = r3;
          r2 = globalThis;
          if (!(r3)) {
            r5 = H.globalValue("Error");
            r4 = void 0;
            r6 = "Could not get a operation on database";
            r7 = r4;
            r3 = Reflect.construct(r5, [r6]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          }
          r2 = H.globalValue("setImmediate");
          r0 = void 0;
          r1 = make33183(r1);
          r1 = Reflect.apply(r2, r0, [r1]);
        }
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F25473 · executeRawSync
  function make25473(env) {
    return H.capture(function executeRawSync(arg1, arg2) {
      "use strict";
      const value = env[0];
      const get_executeRawSync = value.executeRawSync;
      return Reflect.apply(get_executeRawSync, value, [arg1, arg2]);
    }, env);
  }

  // F25474 · prepareStatement
  function make25474(env) {
    return H.capture(function prepareStatement(arg1) {
      "use strict";
      const scope = H.scope(null);
      const value = env[0];
      const get_prepareStatement = value.prepareStatement;
      const value2 = Reflect.apply(get_prepareStatement, value, [arg1]);
      scope[0] = value2;
      const value3 = {bindSync: null, bind: null, execute: null, executeSync: null};
      value3.bindSync = make33198(scope);
      const scope2 = H.scope(scope);
      scope2[0] = void 0;
      const get_p = env.p;
      const value4 = get_p[2];
      const get_default = value4.default;
      const value5 = make37121(scope2);
      const value6 = get_default(value5);
      scope2[0] = value6;
      value3.bind = make37122(scope2);
      const scope3 = H.scope(scope);
      scope3[0] = void 0;
      const get_default2 = value4.default;
      const value7 = make37123(scope3);
      const value8 = get_default2(value7);
      scope3[0] = value8;
      value3.execute = make37124(scope3);
      const get_executeSync = value2.executeSync;
      value3.executeSync = get_executeSync;
      return value3;
    }, env);
  }

  // F25475
  function make25475(env) {
    return H.capture(function fn25475(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33201(scope));
    }, env);
  }

  // F25476 · openAsync
  function make25476(env) {
    return H.capture(function openAsync(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F25477
  function make25477(env) {
    return H.capture(function fn25477(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make33202(scope));
    }, env);
  }

  // F25478 · moveAssetsDatabase
  function make25478(env) {
    return H.capture(function moveAssetsDatabase(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33183
  function make33183(env) {
    return H.capture(function fn33183() {
      "use strict";
      const value = env[0];
      const get_start = value.start;
      Reflect.apply(get_start, value, []);
      return void 0;
    }, env);
  }

  // F33184
  function make33184(env) {
    return H.capture(function fn33184() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make37114(scope));
    }, env);
  }

  // F33185 · closeAsync
  function make33185(env) {
    return H.capture(function closeAsync() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33186
  function make33186(env) {
    return H.capture(function fn33186(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make37115(scope));
    }, env);
  }

  // F33187 · executeBatch
  function make33187(env) {
    return H.capture(function executeBatch(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33188
  function make33188(env) {
    return H.capture(function fn33188(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make37116(scope));
    }, env);
  }

  // F33189 · executeWithHostObjects
  function make33189(env) {
    return H.capture(function executeWithHostObjects(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33190
  function make33190(env) {
    return H.capture(function fn33190(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make37117(scope));
    }, env);
  }

  // F33191 · executeRaw
  function make33191(env) {
    return H.capture(function executeRaw(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33192
  function make33192(env) {
    return H.capture(function fn33192(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make37118(scope));
    }, env);
  }

  // F33193 · executeRawAsync
  function make33193(env) {
    return H.capture(function executeRawAsync(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33194
  function make33194(env) {
    return H.capture(function fn33194(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = 0;
      return H.generator(make37119(scope));
    }, env);
  }

  // F33195 · executeAsync
  function make33195(env) {
    return H.capture(function executeAsync(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33196
  function make33196(env) {
    return H.capture(function fn33196(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[5] = 0;
      scope[6] = 0;
      return H.generator(make37120(scope));
    }, env);
  }

  // F33197 · execute
  function make33197(env) {
    return H.capture(function execute(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33198 · bindSync
  function make33198(env) {
    return H.capture(function bindSync(arg1) {
      "use strict";
      const value = env[0];
      const get_bindSync = value.bindSync;
      Reflect.apply(get_bindSync, value, [arg1]);
      return void 0;
    }, env);
  }

  // F33199
  function make33199(env) {
    return H.capture(function fn33199(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[2] = 0;
      scope[1] = 0;
      return H.generator(make37125(scope));
    }, env);
  }

  // F33200 · transaction
  function make33200(env) {
    return H.capture(function transaction(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F33201 · ?anon_0_
  function make33201(env) {
    return H.capture(function fn33201(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 171; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 134; continue; }
              handler = 123;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 114; continue; }
              if (r3 === r4) { block = 95; continue; }
              r8 = r1[0];
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[6];
              r5 = void 0;
              r7 = Reflect.apply(r7, r5, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 95:
              handler = 123;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 114:
              handler = 123;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 123:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 134:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 169; continue; }
              if (r3 === r4) { block = 157; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 157:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 169:
              handler = -1;
              throw r0;
            case 171:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F33202 · ?anon_0_
  function make33202(env) {
    return H.capture(function fn33202(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 186; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 149; continue; }
              handler = 138;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 129; continue; }
              if (r3 === r4) { block = 110; continue; }
              r8 = r1[0];
              r5 = env.p;
              r5 = r5.p;
              r5 = r5[3];
              r5 = r5.NativeModules;
              r7 = r5.OPSQLite;
              r5 = r7.moveAssetsDatabase;
              r7 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 110:
              handler = 138;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 129:
              handler = 138;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 138:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 149:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 184; continue; }
              if (r3 === r4) { block = 172; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 172:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 184:
              handler = -1;
              throw r0;
            case 186:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37114 · ?anon_0_
  function make37114(env) {
    return H.capture(function fn37114() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 170; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 133; continue; }
              handler = 122;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.close;
              r5 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: void 0, done: true};
              return r5;
            case 94:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 122:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 133:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 156; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 156:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 168:
              handler = -1;
              throw r0;
            case 170:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37115 · ?anon_0_
  function make37115(env) {
    return H.capture(function fn37115(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 296; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 259; continue; }
              handler = 248;
              r2 = r4;
              r1[1] = r4;
              r7 = r1[2];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 248;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 248;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 248;
              r8 = 1;
              if (r3 === r8) { block = 239; continue; }
              if (r3 === r4) { block = 220; continue; }
              r5 = env.p;
              r5 = r5.p;
              r5 = H.scope(r5);
              r7 = r1[0];
              r5[0] = r7;
              r7 = make38471(r5);
              r5[1] = r7;
              r7 = make38472(r5);
              r5[2] = r7;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r7 = void 0;
              r10 = make38473(r5);
              r11 = r7;
              r5 = Reflect.construct(r9, [r10]);
              r1[2] = r8;
              r2 = r8;
              r1[1] = r8;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 220:
              handler = 248;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 239:
              handler = 248;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 248:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 259:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 294; continue; }
              if (r3 === r4) { block = 282; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 282:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 294:
              handler = -1;
              throw r0;
            case 296:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F37116 · ?anon_0_
  function make37116(env) {
    return H.capture(function fn37116(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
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
              if (r0 === r4) { block = 334; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 297; continue; }
              handler = 286;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 154; continue; }
              r5 = 1;
              if (r5 === r7) { block = 99; continue; }
              if (r3 === r5) { block = 90; continue; }
              if (!(r3 === r4)) { block = 107; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 90:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 99:
              handler = 286;
              if (r3 === r5) { block = 145; continue; }
              if (r3 === r4) { block = 126; continue; }
            case 107:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 126:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 145:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 154:
              handler = 286;
              r5 = 1;
              if (r3 === r5) { block = 277; continue; }
              if (r3 === r4) { block = 258; continue; }
              r10 = r1[0];
              r9 = r1[1];
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.executeWithHostObjects;
              if (r9) { block = 225; continue; }
              r12 = Reflect.apply(r7, r8, [r10]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 225:
              handler = 286;
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[3] = r4;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 258:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 277:
              handler = 286;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 286:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 297:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 332; continue; }
              if (r3 === r4) { block = 320; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 320:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 332:
              handler = -1;
              throw r0;
            case 334:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37117 · ?anon_0_
  function make37117(env) {
    return H.capture(function fn37117(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 180; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 143; continue; }
              handler = 132;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.executeRaw;
              r7 = Reflect.apply(r5, r7, [r9, r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 104:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 123:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 132:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 143:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 166; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 166:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 178:
              handler = -1;
              throw r0;
            case 180:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37118 · ?anon_0_
  function make37118(env) {
    return H.capture(function fn37118(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 180; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 143; continue; }
              handler = 132;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.executeRaw;
              r7 = Reflect.apply(r5, r7, [r9, r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 104:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 123:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 132:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 143:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 166; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 166:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 178:
              handler = -1;
              throw r0;
            case 180:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37119 · ?anon_0_
  function make37119(env) {
    return H.capture(function fn37119(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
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
              if (r0 === r4) { block = 180; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 143; continue; }
              handler = 132;
              r2 = r4;
              r1[2] = r4;
              r5 = 1;
              if (r3 === r5) { block = 123; continue; }
              if (r3 === r4) { block = 104; continue; }
              r9 = r1[0];
              r8 = r1[1];
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.execute;
              r7 = Reflect.apply(r5, r7, [r9, r8]);
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 104:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 123:
              handler = 132;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 132:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 143:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 178; continue; }
              if (r3 === r4) { block = 166; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 166:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 178:
              handler = -1;
              throw r0;
            case 180:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r11 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r11);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37120 · ?anon_0_
  function make37120(env) {
    return H.capture(function fn37120(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[6];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 781; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 744; continue; }
              handler = 733;
              r2 = r4;
              r1[6] = r4;
              r7 = r1[5];
              r10 = 0;
              if (r10 === r7) { block = 551; continue; }
              r5 = 1;
              if (r5 === r7) { block = 102; continue; }
              if (r3 === r5) { block = 93; continue; }
              if (!(r3 === r4)) { block = 116; continue; }
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r7 = {value: null, done: true};
              r7.value = r0;
              return r7;
            case 93:
              handler = 733;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 102:
              handler = 733;
              if (r3 === r5) { block = 542; continue; }
              if (r3 === r4) { block = 523; continue; }
            case 116:
              handler = 733;
              r5 = r1[4];
              r5[0] = r0;
              r5 = r5[0];
              r5 = r5.rows;
              if (r5) { block = 496; continue; }
              r5 = r1[4];
              r7 = [];
              r5[1] = r7;
              r5[2] = r10;
              r7 = r5[2];
              r5 = r5[0];
              r11 = r5.rawRows;
              r9 = null;
              r12 = r11 == r9;
              r5 = void 0;
              if (r12) { block = 186; continue; }
              r5 = r11.length;
            case 186:
              handler = 733;
              r1[2] = r5;
              if (!(r5 == r9)) { block = 198; continue; }
              r1[2] = r10;
            case 198:
              handler = 733;
              r5 = r1[2];
              if (!(r7 < r5)) { block = 452; continue; }
            case 209:
              handler = 733;
              r5 = r1[4];
              r7 = {};
              r5[3] = r7;
              r7 = r5[0];
              r11 = r7.rawRows;
              r7 = r5[2];
              r7 = r11[r7];
              r5[4] = r7;
              r5[5] = r10;
              r7 = r5[5];
              r5 = r5[0];
              r5 = r5.columnNames;
              r5 = r5.length;
              if (!(r7 < r5)) { block = 364; continue; }
            case 268:
              handler = 733;
              r5 = r1[4];
              r7 = r5[0];
              r11 = r7.columnNames;
              r7 = r5[5];
              r7 = r11[r7];
              r5[6] = r7;
              r11 = r5[4];
              r7 = r5[5];
              r7 = r11[r7];
              r5[7] = r7;
              r11 = r5[3];
              r7 = r5[6];
              r5 = r5[7];
              r11[r7] = r5;
              r5 = r1[4];
              r7 = r5[5];
              r7 = H.inc(r7);
              r5[5] = r7;
              r7 = r5[5];
              r5 = r5[0];
              r5 = r5.columnNames;
              r5 = r5.length;
              if (r7 < r5) { block = 268; continue; }
            case 364:
              handler = 733;
              r5 = r1[4];
              r11 = r5[1];
              r7 = r11.push;
              r5 = r5[3];
              r5 = Reflect.apply(r7, r11, [r5]);
              r5 = r1[4];
              r7 = r5[2];
              r7 = H.inc(r7);
              r5[2] = r7;
              r7 = r5[2];
              r5 = r5[0];
              r11 = r5.rawRows;
              r12 = r11 == r9;
              r5 = void 0;
              if (r12) { block = 429; continue; }
              r5 = r11.length;
            case 429:
              handler = 733;
              r1[3] = r5;
              if (!(r5 == r9)) { block = 441; continue; }
              r1[3] = r10;
            case 441:
              handler = 733;
              r5 = r1[3];
              if (r7 < r5) { block = 209; continue; }
            case 452:
              handler = 733;
              r7 = r1[4];
              r8 = r7[0];
              r5 = "rawRows";
              r5 = delete r8[r5];
              r5 = {};
              r13 = r7[0];
              r14 = r5;
              r8 = H.spread(r14, r13);
              r8 = r7[1];
              H.own(r5, "rows", r8);
              r7[0] = r5;
            case 496:
              handler = 733;
              r5 = r1[4];
              r7 = r5[0];
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 523:
              handler = 733;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 542:
              handler = 733;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 551:
              handler = 733;
              r5 = 1;
              if (r3 === r5) { block = 724; continue; }
              if (r3 === r4) { block = 705; continue; }
              r8 = H.scope(null);
              r1[4] = r8;
              r10 = r1[0];
              r9 = r1[1];
              r7 = void 0;
              r8[0] = r7;
              r8[1] = r7;
              r8[2] = r7;
              r8[3] = r7;
              r8[4] = r7;
              r8[5] = r7;
              r8[6] = r7;
              r8[7] = r7;
              r7 = env.p;
              r7 = r7.p;
              r8 = r7[0];
              r7 = r8.execute;
              if (r9) { block = 672; continue; }
              r12 = Reflect.apply(r7, r8, [r10]);
              r1[5] = r5;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 672:
              handler = 733;
              r7 = Reflect.apply(r7, r8, [r10, r9]);
              r1[5] = r4;
              r2 = r5;
              r1[6] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 705:
              handler = 733;
              r2 = r6;
              r1[6] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 724:
              handler = 733;
              r2 = r6;
              r1[6] = r6;
              throw r0;
            case 733:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[6] = r6;
              throw r5;
            case 744:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 779; continue; }
              if (r3 === r4) { block = 767; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 767:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 779:
              handler = -1;
              throw r0;
            case 781:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[6] = r0;
              r14 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r14);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F37121
  function make37121(env) {
    return H.capture(function fn37121(arg1) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = 0;
      return H.generator(make38474(scope));
    }, env);
  }

  // F37122 · bind
  function make37122(env) {
    return H.capture(function bind(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F37123
  function make37123(env) {
    return H.capture(function fn37123() {
      "use strict";
      const scope = H.scope(env);
      scope[0] = 0;
      return H.generator(make38475(scope));
    }, env);
  }

  // F37124 · execute
  function make37124(env) {
    return H.capture(function execute() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F37125 · ?anon_0_
  function make37125(env) {
    return H.capture(function fn37125(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 339; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 302; continue; }
              handler = 291;
              r2 = r4;
              r1[1] = r4;
              r5 = r1[2];
              r9 = 0;
              if (r9 === r5) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 114:
              handler = 291;
              r8 = 1;
              if (r3 === r8) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r5 = env.p;
              r5 = r5.p;
              r5 = H.scope(r5);
              r7 = r1[0];
              r5[0] = r7;
              r7 = make38476(r5);
              r5[5] = r7;
              r7 = make38477(r5);
              r5[6] = r7;
              r7 = false;
              r5[1] = r7;
              r7 = make38478(r5);
              r7 = Reflect.apply(r7, r9, []);
              r5[2] = r7;
              r7 = make38479(r5);
              r5[3] = r7;
              r7 = make38480(r5);
              r5[4] = r7;
              r7 = globalThis;
              r9 = H.globalValue("Promise");
              r7 = void 0;
              r10 = make38481(r5);
              r11 = r7;
              r5 = Reflect.construct(r9, [r10]);
              r1[2] = r8;
              r2 = r8;
              r1[1] = r8;
              handler = -1;
              r7 = H.isObject(r5) ? r5 : r7;
              r5 = {value: null, done: false};
              r5.value = r7;
              return r5;
            case 263:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 282:
              handler = 291;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 291:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 302:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 325; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 325:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 337:
              handler = -1;
              throw r0;
            case 339:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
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

  // F38471 · run
  function make38471(env) {
    return H.capture(function run() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = void 0;
      r0 = this;
      r2 = env;
      r2 = r2[2];
      r3 = r2.apply;
      if (!(r3 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r3, r2, [r0, r1]);
      } else {
        r5 = r2;
        r4 = r0;
        r1 = Reflect.apply(r5, r4, arguments);
      }
      return r1;
    }, env);
  }

  // F38472 · _run
  function make38472(env) {
    return H.capture(function _run() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r4 = env;
      r2 = env.p.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make38988(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[2] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F38473
  function make38473(env) {
    return H.capture(function fn38473(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = arg2;
      r2[1] = r3;
      r5 = {start: null};
      r2 = make38989(r2);
      r5.start = r2;
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.queue;
      r2 = r4.push;
      r2 = Reflect.apply(r2, r4, [r5]);
      r2 = H.scope(null);
      r0 = void 0;
      r2[0] = r0;
      r4 = r3.inProgress;
      if (!(r4)) {
        r4 = r3.queue;
        r4 = r4.length;
        if (r4) {
          r1 = true;
          r3.inProgress = r1;
          r4 = r3.queue;
          r3 = r4.shift;
          r4 = Reflect.apply(r3, r4, []);
          r2[0] = r4;
          r3 = globalThis;
          if (!(r4)) {
            r6 = H.globalValue("Error");
            r5 = void 0;
            r7 = "Could not get a operation on database";
            r8 = r5;
            r4 = Reflect.construct(r6, [r7]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          }
          r3 = H.globalValue("setImmediate");
          r2 = make33183(r2);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      return r0;
    }, env);
  }

  // F38474 · ?anon_0_
  function make38474(env) {
    return H.capture(function fn38474(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[1];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 175; continue; }
              r0 = arguments[1];
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 138; continue; }
              handler = 127;
              r2 = r4;
              r1[1] = r4;
              r5 = 1;
              if (r3 === r5) { block = 118; continue; }
              if (r3 === r4) { block = 99; continue; }
              r8 = r1[0];
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.bind;
              r7 = Reflect.apply(r5, r7, [r8]);
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 99:
              handler = 127;
              r2 = r6;
              r1[1] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 118:
              handler = 127;
              r2 = r6;
              r1[1] = r6;
              throw r0;
            case 127:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[1] = r6;
              throw r5;
            case 138:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 173; continue; }
              if (r3 === r4) { block = 161; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 161:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 173:
              handler = -1;
              throw r0;
            case 175:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[1] = r0;
              r9 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r9);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38475 · ?anon_0_
  function make38475(env) {
    return H.capture(function fn38475() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[0];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 170; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 133; continue; }
              handler = 122;
              r2 = r4;
              r1[0] = r4;
              r5 = 1;
              if (r3 === r5) { block = 113; continue; }
              if (r3 === r4) { block = 94; continue; }
              r5 = env.p;
              r5 = r5.p;
              r7 = r5[0];
              r5 = r7.execute;
              r7 = Reflect.apply(r5, r7, []);
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r7;
              return r5;
            case 94:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 113:
              handler = 122;
              r2 = r6;
              r1[0] = r6;
              throw r0;
            case 122:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[0] = r6;
              throw r5;
            case 133:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 168; continue; }
              if (r3 === r4) { block = 156; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 156:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 168:
              handler = -1;
              throw r0;
            case 170:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[0] = r0;
              r8 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r8);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F38476 · run
  function make38476(env) {
    return H.capture(function run() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = void 0;
      r0 = this;
      r2 = env;
      r2 = r2[6];
      r3 = r2.apply;
      if (!(r3 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r3, r2, [r0, r1]);
      } else {
        r5 = r2;
        r4 = r0;
        r1 = Reflect.apply(r5, r4, arguments);
      }
      return r1;
    }, env);
  }

  // F38477 · _run2
  function make38477(env) {
    return H.capture(function _run2() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = this;
      r4 = env;
      r2 = env.p.p;
      r2 = r2[2];
      r5 = r2.default;
      r2 = make38990(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[6] = r2;
      r4 = r2.apply;
      if (!(r4 === Function.prototype.apply)) {
        r1 = arguments;
        r1 = Reflect.apply(r4, r2, [r3, r1]);
      } else {
        r7 = r2;
        r6 = r3;
        r1 = Reflect.apply(r7, r6, arguments);
      }
      return r1;
    }, env);
  }

  // F38478
  function make38478(env) {
    return H.capture(function fn38478() {
      "use strict";
      const scope = H.scope(env);
      const value = env.p.p;
      const value2 = value[2];
      const get_default = value2.default;
      const value3 = make38991(scope);
      const value4 = get_default(value3);
      scope[0] = value4;
      return make38992(scope);
    }, env);
  }

  // F38479 · commit
  function make38479(env) {
    return H.capture(function commit() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r0 = r2[1];
      r3 = env.p;
      if (!(r0)) {
        r5 = r3[5];
        r4 = r5.executeSync;
        r1 = "COMMIT;";
        r1 = Reflect.apply(r4, r5, [r1]);
        r0 = true;
        r2[1] = r0;
        r4 = r3[0];
        r2 = r4.flushPendingReactiveQueries;
        r2 = Reflect.apply(r2, r4, []);
        return r1;
      }
      r1 = globalThis;
      r2 = H.globalValue("Error");
      r3 = r3[1];
      r5 = r3.name;
      if (!(r5)) {
        r5 = r3.url;
      }
      r1 = H.globalValue("HermesInternal");
      r4 = r1.concat;
      r3 = ". Cannot execute query on finalized transaction";
      r1 = "OP-Sqlite Error: Database: ";
      r1 = Reflect.apply(r4, r1, [r5, r3]);
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      throw r1;
    }, env);
  }

  // F38480 · rollback
  function make38480(env) {
    return H.capture(function rollback() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r2 = env;
      r0 = r2[1];
      r4 = env.p;
      if (!(r0)) {
        r5 = r4[4];
        r0 = null;
        r1 = r5 == r0;
        r0 = void 0;
        r3 = void 0;
        if (!(r1)) {
          r3 = Reflect.apply(r5, r0, []);
        }
        r0 = false;
        if (!(r3 === r0)) {
          r6 = r4[5];
          r5 = r6.executeSync;
          r3 = "ROLLBACK;";
          r3 = Reflect.apply(r5, r6, [r3]);
          r0 = true;
          r2[1] = r0;
          return r3;
        }
        r0 = true;
        r2[1] = r0;
        r2 = {rowsAffected: 0, rows: null};
        r3 = [];
        r2.rows = r3;
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("Error");
      r4 = r4[1];
      r6 = r4.name;
      if (!(r6)) {
        r6 = r4.url;
      }
      r2 = H.globalValue("HermesInternal");
      r5 = r2.concat;
      r4 = ". Cannot execute query on finalized transaction";
      r2 = "OP-Sqlite Error: Database: ";
      r2 = Reflect.apply(r5, r2, [r6, r4]);
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      throw r2;
    }, env);
  }

  // F38481
  function make38481(env) {
    return H.capture(function fn38481(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = H.scope(env);
      r3 = arg1;
      r2[0] = r3;
      r3 = arg2;
      r2[1] = r3;
      r5 = {start: null};
      r2 = make38993(r2);
      r5.start = r2;
      r2 = env.p;
      r3 = r2[2];
      r4 = r3.queue;
      r2 = r4.push;
      r2 = Reflect.apply(r2, r4, [r5]);
      r2 = H.scope(null);
      r0 = void 0;
      r2[0] = r0;
      r4 = r3.inProgress;
      if (!(r4)) {
        r4 = r3.queue;
        r4 = r4.length;
        if (r4) {
          r1 = true;
          r3.inProgress = r1;
          r4 = r3.queue;
          r3 = r4.shift;
          r4 = Reflect.apply(r3, r4, []);
          r2[0] = r4;
          r3 = globalThis;
          if (!(r4)) {
            r6 = H.globalValue("Error");
            r5 = void 0;
            r7 = "Could not get a operation on database";
            r8 = r5;
            r4 = Reflect.construct(r6, [r7]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          }
          r3 = H.globalValue("setImmediate");
          r2 = make33183(r2);
          r2 = Reflect.apply(r3, r0, [r2]);
        }
      }
      return r0;
    }, env);
  }

  // F38988
  function make38988(env) {
    return H.capture(function fn38988() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make39218(scope));
    }, env);
  }

  // F38989 · start
  function make38989(env) {
    return H.capture(function start() {
      "use strict";
      const get_p = env.p;
      const value = get_p[1];
      const value2 = value();
      const get_then = value2.then;
      const value3 = env[0];
      const value4 = Reflect.apply(get_then, value2, [value3]);
      const get_catch = value4.catch;
      const value5 = env[1];
      Reflect.apply(get_catch, value4, [value5]);
      return void 0;
    }, env);
  }

  // F38990
  function make38990(env) {
    return H.capture(function fn38990() {
      "use strict";
      const scope = H.scope(env);
      scope[4] = 0;
      scope[5] = 0;
      scope[3] = 0;
      return H.generator(make39219(scope));
    }, env);
  }

  // F38991
  function make38991(env) {
    return H.capture(function fn38991(arg1, arg2) {
      "use strict";
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[3] = 0;
      scope[2] = 0;
      return H.generator(make39220(scope));
    }, env);
  }

  // F38992 · execute
  function make38992(env) {
    return H.capture(function execute(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = this;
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

  // F38993 · start
  function make38993(env) {
    return H.capture(function start() {
      "use strict";
      const get_p = env.p;
      const value = get_p[5];
      const value2 = value();
      const get_then = value2.then;
      const value3 = env[0];
      const value4 = Reflect.apply(get_then, value2, [value3]);
      const get_catch = value4.catch;
      const value5 = env[1];
      Reflect.apply(get_catch, value4, [value5]);
      return void 0;
    }, env);
  }

  // F39218 · ?anon_0_
  function make39218(env) {
    return H.capture(function fn39218() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 545; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r13 = r2;
              r7 = 3;
              r5 = 1;
              r12 = 0;
              r11 = env.p;
              r10 = void 0;
              r9 = r11.p;
              r8 = false;
              if (r13 === r7) { block = 511; continue; }
            case 55:
              handler = 476;
              r2 = r4;
              r1[5] = r4;
              r13 = r1[4];
              if (r12 === r13) { block = 372; continue; }
              if (r5 === r13) { block = 333; continue; }
              if (r4 === r13) { block = 210; continue; }
              if (r3 === r5) { block = 201; continue; }
              if (r3 === r4) { block = 152; continue; }
              r13 = r1[0];
              r14 = r13[0];
              r1[3] = r12;
              r13 = r1[1];
              r13 = r13.p;
              r15 = r13[2];
              r15.inProgress = r8;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r12, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r14;
              return r13;
            case 152:
              handler = 476;
              r1[3] = r12;
              r13 = r1[1];
              r13 = r13.p;
              r14 = r13[2];
              r14.inProgress = r8;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r12, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 201:
              handler = 476;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 210:
              handler = 476;
              if (r3 === r5) { block = 324; continue; }
              if (r3 === r4) { block = 275; continue; }
              r14 = r1[0];
              r13 = r1[1];
              r14[0] = r0;
              r13 = r13.p;
              r14 = r13[0];
              r13 = r14.flushPendingReactiveQueries;
              r14 = Reflect.apply(r13, r14, []);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 275:
              handler = 476;
              r1[3] = r12;
              r13 = r1[1];
              r13 = r13.p;
              r14 = r13[2];
              r14.inProgress = r8;
              r13 = r13[3];
              r13 = Reflect.apply(r13, r12, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 324:
              handler = 476;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 333:
              handler = 476;
              r14 = r1[1];
              r13 = r1[2];
              r6 = r13;
              r1[3] = r12;
              r14 = r14.p;
              r15 = r14[2];
              r15.inProgress = r8;
              r14 = r14[3];
              r14 = Reflect.apply(r14, r12, []);
              throw r13;
            case 372:
              handler = 476;
              if (r3 === r5) { block = 467; continue; }
              if (r3 === r4) { block = 448; continue; }
              r1[1] = r11;
              r13 = H.scope(null);
              r1[0] = r13;
              r13[0] = r10;
              r1[3] = r5;
              r15 = r9[0];
              r14 = r15.executeBatch;
              r13 = r11[0];
              r14 = Reflect.apply(r14, r15, [r13]);
              r1[4] = r4;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r13 = {value: null, done: false};
              r13.value = r14;
              return r13;
            case 448:
              handler = 476;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r13 = {value: null, done: true};
              r13.value = r0;
              return r13;
            case 467:
              handler = 476;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 476:
              handler = -1;
              r13 = caught;
              r6 = r13;
              r1[2] = r13;
              r13 = r1[3];
              if (r12 === r13) { block = 502; continue; }
              r1[4] = r5;
              block = 55; continue;
            case 502:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 511:
              handler = -1;
              if (r3 === r5) { block = 543; continue; }
              if (r3 === r4) { block = 531; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 531:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 543:
              handler = -1;
              throw r0;
            case 545:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
              r16 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r16);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39219 · ?anon_0_
  function make39219(env) {
    return H.capture(function fn39219() {
      "use strict";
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
              r0 = r1[5];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 698; continue; }
              r0 = arguments[1];
              r3 = arguments[0];
              r16 = r2;
              r7 = 3;
              r5 = 1;
              r15 = 0;
              r14 = env.p;
              r13 = r14.p;
              r12 = "BEGIN TRANSACTION;";
              r11 = void 0;
              r10 = false;
              r9 = true;
              r8 = 4;
              if (r16 === r7) { block = 664; continue; }
            case 66:
              handler = 616;
              r2 = r4;
              r1[5] = r4;
              r16 = r1[4];
              if (r15 === r16) { block = 473; continue; }
              if (r5 === r16) { block = 434; continue; }
              if (r4 === r16) { block = 308; continue; }
              if (r7 === r16) { block = 171; continue; }
              if (r3 === r5) { block = 162; continue; }
              if (!(r3 === r4)) { block = 424; continue; }
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[2];
              r17.inProgress = r10;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 162:
              handler = 616;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 171:
              handler = 616;
              if (r3 === r5) { block = 299; continue; }
              if (r3 === r4) { block = 250; continue; }
              r16 = r1[1];
              r17 = r16[1];
              if (r17) { block = 201; continue; }
              r16 = r16[3];
              r16 = Reflect.apply(r16, r11, []);
            case 201:
              handler = 616;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[2];
              r17.inProgress = r10;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: void 0, done: true};
              return r16;
            case 250:
              handler = 616;
              r1[3] = r15;
              r16 = r1[1];
              r16 = r16.p;
              r17 = r16[2];
              r17.inProgress = r10;
              r16 = r16[3];
              r16 = Reflect.apply(r16, r15, []);
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 299:
              handler = 616;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 308:
              handler = 616;
              r16 = r1[0];
              r17 = r1[1];
              r18 = r1[2];
              r6 = r18;
              r1[3] = r5;
              r16[0] = r18;
              r18 = r17[1];
              if (r18) { block = 424; continue; }
              r17[1] = r9;
              r18 = r17.p.p;
              r19 = r18[0];
              r18 = r18[1];
              r18 = r18[3];
              r18 = Reflect.apply(r19, r11, [r18]);
              r19 = r18.rollbackAndRethrow;
              r18 = r16[0];
              r17 = r17.p;
              r17 = r17[4];
              r16 = r16.p;
              r16 = make39291(r16);
              r17 = Reflect.apply(r19, r11, [r18, r16, r17]);
              r1[4] = r8;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 424:
              handler = 616;
              r16 = r1[0];
              r16 = r16[0];
              throw r16;
            case 434:
              handler = 616;
              r17 = r1[1];
              r16 = r1[2];
              r6 = r16;
              r1[3] = r15;
              r17 = r17.p;
              r18 = r17[2];
              r18.inProgress = r10;
              r17 = r17[3];
              r17 = Reflect.apply(r17, r15, []);
              throw r16;
            case 473:
              handler = 616;
              if (r3 === r5) { block = 607; continue; }
              if (r3 === r4) { block = 588; continue; }
              r1[1] = r14;
              r16 = H.scope(r13);
              r1[0] = r16;
              r1[3] = r4;
              r17 = r13[5];
              r16 = r17.executeSync;
              r16 = Reflect.apply(r16, r17, [r12]);
              r17 = r14[0];
              r16 = {commit: null, execute: null, rollback: null};
              r18 = r14[3];
              r16.commit = r18;
              r18 = r14[2];
              r16.execute = r18;
              r18 = r14[4];
              r16.rollback = r18;
              r17 = Reflect.apply(r17, r11, [r16]);
              r1[4] = r7;
              r2 = r5;
              r1[5] = r5;
              handler = -1;
              r16 = {value: null, done: false};
              r16.value = r17;
              return r16;
            case 588:
              handler = 616;
              r2 = r7;
              r1[5] = r7;
              handler = -1;
              r16 = {value: null, done: true};
              r16.value = r0;
              return r16;
            case 607:
              handler = 616;
              r2 = r7;
              r1[5] = r7;
              throw r0;
            case 616:
              handler = -1;
              r16 = caught;
              r6 = r16;
              r1[2] = r16;
              r16 = r1[3];
              if (r15 === r16) { block = 655; continue; }
              if (r5 === r16) { block = 646; continue; }
              r1[4] = r4;
              block = 66; continue;
            case 646:
              handler = -1;
              r1[4] = r5;
              block = 66; continue;
            case 655:
              handler = -1;
              r2 = r7;
              r1[5] = r7;
              throw r6;
            case 664:
              handler = -1;
              if (r3 === r5) { block = 696; continue; }
              if (r3 === r4) { block = 684; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 684:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 696:
              handler = -1;
              throw r0;
            case 698:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[5] = r0;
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

  // F39220 · ?anon_0_
  function make39220(env) {
    return H.capture(function fn39220(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21;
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
              if (r0 === r4) { block = 339; continue; }
              r0 = arg2;
              r3 = arg1;
              r5 = r2;
              r6 = 3;
              if (r5 === r6) { block = 302; continue; }
              handler = 291;
              r2 = r4;
              r1[2] = r4;
              r7 = r1[3];
              r5 = 0;
              if (r5 === r7) { block = 114; continue; }
              r5 = 1;
              if (r3 === r5) { block = 105; continue; }
              if (r3 === r4) { block = 86; continue; }
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 86:
              handler = 291;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 105:
              handler = 291;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 114:
              handler = 291;
              r5 = 1;
              if (r3 === r5) { block = 282; continue; }
              if (r3 === r4) { block = 263; continue; }
              r7 = env.p;
              r11 = r1[0];
              r10 = r1[1];
              r8 = r7.p;
              r8 = r8[1];
              r7 = r7.p.p;
              if (r8) { block = 200; continue; }
              r9 = r7[5];
              r8 = r9.execute;
              r8 = Reflect.apply(r8, r9, [r11, r10]);
              r1[3] = r5;
              r2 = r5;
              r1[2] = r5;
              handler = -1;
              r5 = {value: null, done: false};
              r5.value = r8;
              return r5;
            case 200:
              handler = 291;
              r5 = globalThis;
              r8 = H.globalValue("Error");
              r7 = r7[1];
              r10 = r7.name;
              if (r10) { block = 225; continue; }
              r10 = r7.url;
            case 225:
              handler = 291;
              r5 = H.globalValue("HermesInternal");
              r9 = r5.concat;
              r7 = ". Cannot execute query on finalized transaction";
              r5 = "OP-Sqlite Error: Database: ";
              r7 = Reflect.apply(r9, r5, [r10, r7]);
              r5 = void 0;
              r5 = Reflect.apply(r8, r5, [r7]);
              throw r5;
            case 263:
              handler = 291;
              r2 = r6;
              r1[2] = r6;
              handler = -1;
              r5 = {value: null, done: true};
              r5.value = r0;
              return r5;
            case 282:
              handler = 291;
              r2 = r6;
              r1[2] = r6;
              throw r0;
            case 291:
              handler = -1;
              r5 = caught;
              r2 = r6;
              r1[2] = r6;
              throw r5;
            case 302:
              handler = -1;
              r5 = 1;
              if (r3 === r5) { block = 337; continue; }
              if (r3 === r4) { block = 325; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 325:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 337:
              handler = -1;
              throw r0;
            case 339:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[2] = r0;
              r13 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r13);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F39291
  function make39291(env) {
    return H.capture(function fn39291() {
      "use strict";
      const value = env[5];
      const get_executeSync = value.executeSync;
      return Reflect.apply(get_executeSync, value, ["ROLLBACK;"]);
    }, env);
  }

  return make2108(void 0);
};
