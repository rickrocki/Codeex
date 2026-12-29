// Metro 2498 · prepareForwardedUploadSources
module.exports = function(H) {
  // F2499
  function make2499(env) {
    return H.capture(function module2498(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[3] = make17135(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.prepareForwardedUploadSources = make17134(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      return void 0;
    }, env);
  }

  // F17134 · prepareForwardedUploadSources
  function make17134(env) {
    return H.capture(function prepareForwardedUploadSources(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = void 0;
      r3 = H.thisArg(this);
      r2 = env;
      r2 = r2[3];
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

  // F17135 · _prepareForwardedUploadSources
  function make17135(env) {
    return H.capture(function _prepareForwardedUploadSources() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r0 = void 0;
      r1 = void 0;
      r3 = H.thisArg(this);
      r4 = env;
      r2 = r4[2];
      r5 = r2.default;
      r2 = make27466(r4);
      r2 = Reflect.apply(r5, r0, [r2]);
      r4[3] = r2;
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

  // F27466
  function make27466(env) {
    return H.capture(function fn27466(arg1, arg2, arg3) {
      const scope = H.scope(env);
      scope[0] = arg1;
      scope[1] = arg2;
      scope[2] = arg3;
      scope[9] = 0;
      scope[10] = 0;
      scope[8] = 0;
      return H.generator(make34319(scope));
    }, env);
  }

  // F34319 · ?anon_0_
  function make34319(env) {
    return H.capture(function fn34319(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r0 = r1[10];
              r2 = r0;
              r4 = 2;
              if (r0 === r4) { block = 738; continue; }
              r0 = arg2;
              r3 = arg1;
              r11 = r2;
              r7 = 3;
              r5 = 1;
              r10 = 0;
              r9 = void 0;
              r8 = env.p;
              if (r11 === r7) { block = 704; continue; }
            case 49:
              handler = 656;
              r2 = r4;
              r1[10] = r4;
              r11 = r1[9];
              if (r10 === r11) { block = 359; continue; }
              if (r5 === r11) { block = 339; continue; }
              if (r4 === r11) { block = 180; continue; }
              if (r3 === r5) { block = 171; continue; }
              if (r3 === r4) { block = 141; continue; }
              r14 = r1[5];
              r14[3] = r0;
              r13 = r14[0];
              r11 = r14[2];
              r12 = r11.transferId;
              r11 = {uri: null, preparing: void 0};
              r14 = r14[3];
              r11.uri = r14;
              r11 = Reflect.apply(r13, r9, [r12, r11]);
              r1[8] = r5;
              block = 333; continue;
            case 141:
              handler = 656;
              r1[8] = r10;
              r11 = r1[3];
              H.close(r11, false);
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 171:
              handler = 656;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 180:
              handler = 656;
              r14 = r1[5];
              r11 = r1[6];
              r12 = r1[7];
              r6 = r12;
              r1[8] = r5;
              r14[4] = r12;
              r12 = r11[0];
              r11 = r11[1];
              r11 = r11[3];
              r11 = Reflect.apply(r12, r9, [r11]);
              r13 = r11.reportTransferFailure;
              r12 = r14[4];
              r11 = {operation: "upload", name: null, stage: "prepare", sourcePath: null, requestId: null};
              r15 = r14[2];
              r15 = r15.name;
              r11.name = r15;
              r15 = r14[2];
              r15 = r15.uri;
              r11.sourcePath = r15;
              r15 = r14[2];
              r15 = r15.transferId;
              r11.requestId = r15;
              r11 = Reflect.apply(r13, r9, [r12, r11]);
              r13 = r14[0];
              r11 = r14[2];
              r12 = r11.transferId;
              r11 = {error: null, preparing: void 0};
              r15 = r14[1];
              r14 = r14[4];
              r14 = Reflect.apply(r15, r9, [r14]);
              r11.error = r14;
              r11 = Reflect.apply(r13, r9, [r12, r11]);
            case 333:
              handler = 656;
              r1[8] = r10;
              block = 433; continue;
            case 339:
              handler = 656;
              r11 = r1[7];
              r6 = r11;
              r1[8] = r10;
              r12 = r1[3];
              H.close(r12, true);
              throw r11;
            case 359:
              handler = 656;
              if (r3 === r5) { block = 647; continue; }
              if (r3 === r4) { block = 628; continue; }
              r1[6] = r8;
              r12 = H.scope(null);
              r1[5] = r12;
              r11 = r1[0];
              r13 = r1[1];
              r12[0] = r13;
              r13 = r1[2];
              r12[1] = r13;
              r12[2] = r9;
              r12[3] = r9;
              r1[4] = r11;
              r12 = r11;
              r11 = H.begin(r12);
              r1[4] = r12;
              r1[3] = r11;
            case 433:
              handler = 656;
              r12 = r1[4];
              r11 = r1[3];
              step = H.next(r11); if (step) { r12 = step.value; } else { r11 = r12 = void 0; };
              r1[3] = r11;
              if (r11 === r9) { block = 609; continue; }
              r11 = r1[5];
              r1[8] = r5;
              r11[2] = r12;
              r11 = r11[2];
              r11 = r11.uri;
              if (!r11) { block = 600; continue; }
              r11 = r1[5];
              r11 = r11[2];
              r11 = r11.path;
              if (r11) { block = 600; continue; }
              r11 = r1[5];
              r11 = r11[2];
              r11 = r11.transferId;
              if (!r11) { block = 600; continue; }
              r11 = r1[5];
              r12 = r1[6];
              r1[8] = r4;
              r13 = r12[0];
              r12 = r12[1];
              r12 = r12[2];
              r12 = Reflect.apply(r13, r9, [r12]);
              r13 = r12.prepareUploadSource;
              r12 = r11[2];
              r12 = r12.transferId;
              r11 = r11[2];
              r11 = r11.uri;
              r12 = Reflect.apply(r13, r9, [r12, r11]);
              r1[9] = r7;
              r2 = r5;
              r1[10] = r5;
              handler = -1;
              r11 = {value: null, done: false};
              r11.value = r12;
              return r11;
            case 600:
              handler = 656;
              r1[8] = r10;
              block = 433; continue;
            case 609:
              handler = 656;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r11 = {value: void 0, done: true};
              return r11;
            case 628:
              handler = 656;
              r2 = r7;
              r1[10] = r7;
              handler = -1;
              r11 = {value: null, done: true};
              r11.value = r0;
              return r11;
            case 647:
              handler = 656;
              r2 = r7;
              r1[10] = r7;
              throw r0;
            case 656:
              handler = -1;
              r11 = caught;
              r6 = r11;
              r1[7] = r11;
              r11 = r1[8];
              if (r10 === r11) { block = 695; continue; }
              if (r5 === r11) { block = 686; continue; }
              r1[9] = r4;
              block = 49; continue;
            case 686:
              handler = -1;
              r1[9] = r5;
              block = 49; continue;
            case 695:
              handler = -1;
              r2 = r7;
              r1[10] = r7;
              throw r6;
            case 704:
              handler = -1;
              if (r3 === r5) { block = 736; continue; }
              if (r3 === r4) { block = 724; continue; }
              r3 = {value: void 0, done: true};
              return r3;
            case 724:
              handler = -1;
              r3 = {value: null, done: true};
              r3.value = r0;
              return r3;
            case 736:
              handler = -1;
              throw r0;
            case 738:
              handler = -1;
              r0 = 3;
              r2 = r0;
              r1[10] = r0;
              r17 = "Generator functions may not be called on executing generators";
              r0 = H.invalid(r17);
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  return make2499(void 0);
};
