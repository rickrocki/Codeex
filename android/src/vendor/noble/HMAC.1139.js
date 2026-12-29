// Metro 1139 · HMAC
module.exports = function(H) {
  // F1140
  function make1140(env) {
    return H.capture(function module1139(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r3 = H.scope(env);
      r1 = metroRequire;
      r3[0] = r1;
      r2 = exports;
      r1 = dependencies;
      r3[1] = r1;
      r1 = globalThis;
      r6 = H.globalValue("Object");
      r5 = r6.defineProperty;
      r4 = "__esModule";
      r1 = {value: true};
      r1 = Reflect.apply(r5, r6, [r2, r4, r1]);
      r0 = void 0;
      r2._HMAC = r0;
      r2.hmac = r0;
      r1 = make8477(r0);
      r3[3] = r1;
      r1 = make8478(r3); r4 = r1.prototype;
      r6 = r4;
      r5 = "update";
      r4 = make8479(r3);
      H.own(r6, r5, r4, false);
      r5 = "digestInto";
      r4 = make8480(r3);
      H.own(r6, r5, r4, false);
      r5 = "digest";
      r4 = make8481(r3);
      H.own(r6, r5, r4, false);
      r5 = "_cloneInto";
      r4 = make8482(r0);
      H.own(r6, r5, r4, false);
      r5 = "clone";
      r4 = make8483(r0);
      H.own(r6, r5, r4, false);
      r5 = "destroy";
      r4 = make8484(r0);
      H.own(r6, r5, r4, false);
      r3[2] = r1;
      r2._HMAC = r1;
      r1 = make21369(r3);
      r3 = make21370(r3);
      r1.create = r3;
      r2.hmac = r1;
      return r0;
    }, env);
  }

  // F8477 · <instance_members_initializer:_HMAC>
  function make8477(env) {
    return H.capture(function fn8477() {
      "use strict";
      H.own(this, "canXOF", false);
      H.own(this, "finished", false);
      H.own(this, "destroyed", false);
      return void 0;
    }, env);
  }

  // F8478 · _HMAC
  function make8478(env) {
    return H.capture(function _HMAC(arg1, arg2) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r0 = new.target;
              r0 = r0.prototype;
              r5 = H.objectOf(r0);
              r0 = r2[3];
              r0 = Reflect.apply(r0, r5, []);
              r9 = arg1;
              r11 = arg2;
              r3 = void 0;
              r1 = void 0;
              r4 = void 0;
              r7 = void 0;
              r13 = void 0;
              r10 = void 0;
              r8 = r2[0];
              r0 = r2[1];
              r6 = r0[0];
              r6 = Reflect.apply(r8, r3, [r6]);
              r6 = r6.ahash;
              r6 = Reflect.apply(r6, r3, [r9]);
              r6 = r0[0];
              r6 = Reflect.apply(r8, r3, [r6]);
              r12 = r6.abytes;
              r6 = "key";
              r6 = Reflect.apply(r12, r3, [r11, r3, r6]);
              r6 = r9.create;
              r6 = Reflect.apply(r6, r9, []);
              r5.iHash = r6;
              r6 = r5.iHash;
              r6 = r6.update;
              if (!(typeof r6 === "function")) { block = 636; continue; }
              r6 = r5.iHash;
              r6 = r6.blockLen;
              r5.blockLen = r6;
              r6 = r5.iHash;
              r6 = r6.outputLen;
              r5.outputLen = r6;
              r15 = r5.blockLen;
              r12 = globalThis;
              r6 = H.globalValue("Uint8Array");
              r14 = void 0;
              r19 = r14;
              r18 = r15;
              r6 = Reflect.construct(r6, [r18]);
              r6 = H.isObject(r6) ? r6 : r14;
              handler = 539;
              r14 = r11.length;
              if (!(r14 > r15)) { block = 302; continue; }
              r14 = r9.create;
              r7 = Reflect.apply(r14, r9, []);
              handler = 522;
              r14 = H.globalValue("Uint8Array");
              r0 = r0[0];
              r0 = Reflect.apply(r8, r3, [r0]);
              r12 = r0._checkOutputLength;
              r8 = r7;
              r0 = r8.outputLen;
              r18 = Reflect.apply(r12, r3, [r0]);
              r12 = void 0;
              r19 = r12;
              r0 = Reflect.construct(r14, [r18]);
              r12 = H.isObject(r0) ? r0 : r12;
              r1 = r12;
              r0 = r8.update;
              r8 = Reflect.apply(r0, r8, [r11]);
              r0 = r8.digestInto;
              r0 = Reflect.apply(r0, r8, [r12]);
              handler = 539;
              r8 = r7;
              r0 = r8.destroy;
              r0 = Reflect.apply(r0, r8, []);
            case 302:
              handler = 539;
              r8 = r6.set;
              r0 = r1;
              r12 = null;
              if (!(r0 == r12)) { block = 319; continue; }
              r0 = r11;
            case 319:
              handler = 539;
              r0 = Reflect.apply(r8, r6, [r0]);
              r8 = 0;
              r13 = 0;
              r0 = r6.length;
              r12 = 54;
              if (!(r8 < r0)) { block = 370; continue; }
            case 340:
              handler = 539;
              r0 = r13;
              r11 = r6[r0];
              r11 = r11 ^ r12;
              r6[r0] = r11;
              r11 = H.inc(r0);
              r13 = r11;
              r0 = r6.length;
              if (r11 < r0) { block = 340; continue; }
            case 370:
              handler = 539;
              r11 = r5.iHash;
              r0 = r11.update;
              r0 = Reflect.apply(r0, r11, [r6]);
              r0 = r9.create;
              r0 = Reflect.apply(r0, r9, []);
              r4 = r0;
              r5.oHash = r0;
              r10 = 0;
              r0 = r6.length;
              r9 = 106;
              if (!(r8 < r0)) { block = 449; continue; }
            case 419:
              handler = 539;
              r0 = r10;
              r8 = r6[r0];
              r8 = r8 ^ r9;
              r6[r0] = r8;
              r8 = H.inc(r0);
              r10 = r8;
              r0 = r6.length;
              if (r8 < r0) { block = 419; continue; }
            case 449:
              handler = 539;
              r8 = r4;
              r0 = r8.update;
              r0 = Reflect.apply(r0, r8, [r6]);
              handler = -1;
              r8 = r2[0];
              r0 = r2[1];
              r9 = r0[0];
              r9 = Reflect.apply(r8, r3, [r9]);
              r9 = r9.clean;
              r9 = Reflect.apply(r9, r3, [r6]);
              r9 = r1;
              if (!r9) { block = 520; continue; }
              r0 = r0[0];
              r0 = Reflect.apply(r8, r3, [r0]);
              r8 = r0.clean;
              r0 = r1;
              r0 = Reflect.apply(r8, r3, [r0]);
            case 520:
              handler = -1;
              return r5;
            case 522:
              handler = 539;
              r0 = caught;
              r8 = r7;
              r7 = r8.destroy;
              r7 = Reflect.apply(r7, r8, []);
              throw r0;
            case 539:
              handler = 578;
              r0 = caught;
              r7 = r5.iHash;
              r5 = r7.destroy;
              r5 = Reflect.apply(r5, r7, []);
              r5 = r4;
              r4 = null;
              if (r5 == r4) { block = 576; continue; }
              r4 = r5.destroy;
              r4 = Reflect.apply(r4, r5, []);
            case 576:
              handler = 578;
              throw r0;
            case 578:
              handler = -1;
              r0 = caught;
              r4 = r2[0];
              r2 = r2[1];
              r5 = r2[0];
              r5 = Reflect.apply(r4, r3, [r5]);
              r5 = r5.clean;
              r5 = Reflect.apply(r5, r3, [r6]);
              r5 = r1;
              if (!r5) { block = 634; continue; }
              r2 = r2[0];
              r2 = Reflect.apply(r4, r3, [r2]);
              r2 = r2.clean;
              r1 = Reflect.apply(r2, r3, [r1]);
            case 634:
              handler = -1;
              throw r0;
            case 636:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r18 = "expected Hash instance";
              r19 = r1;
              r0 = Reflect.construct(r2, [r18]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F8479 · update
  function make8479(env) {
    return H.capture(function update(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_aexists = value4.aexists;
      get_aexists(this);
      const get_iHash = this.iHash;
      const get_update = get_iHash.update;
      Reflect.apply(get_update, get_iHash, [arg1]);
      return this;
    }, env);
  }

  // F8480 · digestInto
  function make8480(env) {
    return H.capture(function digestInto(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_aexists = value4.aexists;
      get_aexists(this);
      const value5 = value2[0];
      const value6 = value(value5);
      const get_aoutput = value6.aoutput;
      get_aoutput(arg1, this);
      this.finished = true;
      const get_subarray = arg1.subarray;
      const get_outputLen = this.outputLen;
      const value7 = Reflect.apply(get_subarray, arg1, [0, get_outputLen]);
      const get_iHash = this.iHash;
      const get_digestInto = get_iHash.digestInto;
      Reflect.apply(get_digestInto, get_iHash, [value7]);
      const get_oHash = this.oHash;
      const get_update = get_oHash.update;
      Reflect.apply(get_update, get_oHash, [value7]);
      const get_oHash2 = this.oHash;
      const get_digestInto2 = get_oHash2.digestInto;
      Reflect.apply(get_digestInto2, get_oHash2, [value7]);
      const get_destroy = this.destroy;
      Reflect.apply(get_destroy, this, []);
      return void 0;
    }, env);
  }

  // F8481 · digest
  function make8481(env) {
    return H.capture(function digest() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get_aexists = value4.aexists;
      get_aexists(this);
      const value5 = value2[0];
      const value6 = value(value5);
      const get__digestOutput = value6._digestOutput;
      return get__digestOutput(this);
    }, env);
  }

  // F8482 · _cloneInto
  function make8482(env) {
    return H.capture(function _cloneInto(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r3 = this;
      r6 = arg1;
      r2 = r6;
      if (!(r2)) {
        r4 = globalThis;
        r8 = H.globalValue("Object");
        r7 = r8.create;
        r5 = H.globalValue("Object");
        r4 = r5.getPrototypeOf;
        r5 = Reflect.apply(r4, r5, [r3]);
        r4 = {};
        r2 = Reflect.apply(r7, r8, [r5, r4]);
      }
      r8 = r3.oHash;
      r5 = r3.iHash;
      r10 = r3.finished;
      r9 = r3.destroyed;
      r7 = r3.blockLen;
      r4 = r3.outputLen;
      r3 = r3.canXOF;
      r2.finished = r10;
      r2.destroyed = r9;
      r2.blockLen = r7;
      r2.outputLen = r4;
      r2.canXOF = r3;
      r7 = r8._cloneInto;
      r0 = null;
      r1 = r6 == r0;
      r3 = void 0;
      if (!(r1)) {
        r3 = r6.oHash;
      }
      r3 = Reflect.apply(r7, r8, [r3]);
      r2.oHash = r3;
      r3 = r5._cloneInto;
      r0 = r6 == r0;
      r4 = void 0;
      if (!(r0)) {
        r4 = r6.iHash;
      }
      r3 = Reflect.apply(r3, r5, [r4]);
      r2.iHash = r3;
      return r2;
    }, env);
  }

  // F8483 · clone
  function make8483(env) {
    return H.capture(function clone() {
      "use strict";
      const get__cloneInto = this._cloneInto;
      return Reflect.apply(get__cloneInto, this, []);
    }, env);
  }

  // F8484 · destroy
  function make8484(env) {
    return H.capture(function destroy() {
      "use strict";
      this.destroyed = true;
      const get_oHash = this.oHash;
      const get_destroy = get_oHash.destroy;
      Reflect.apply(get_destroy, get_oHash, []);
      const get_iHash = this.iHash;
      const get_destroy2 = get_iHash.destroy;
      Reflect.apply(get_destroy2, get_iHash, []);
      return void 0;
    }, env);
  }

  // F21369 · hmac_
  function make21369(env) {
    return H.capture(function hmac_(arg1, arg2, arg3) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[0];
      const value4 = value(value3);
      const get__hashOnce = value4._hashOnce;
      const value5 = env[2];
      const value6 = Reflect.construct(value5, [arg1, arg2]);
      return get__hashOnce(value6, arg3);
    }, env);
  }

  // F21370
  function make21370(env) {
    return H.capture(function fn21370(arg1, arg2) {
      const value = env[2];
      return Reflect.construct(value, [arg1, arg2]);
    }, env);
  }

  return make1140(void 0);
};
