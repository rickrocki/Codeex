// Metro 1152 · AggErr
module.exports = function(H) {
  // F1153
  function make1153(env) {
    return H.capture(function module1152(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.createFROST = make8823(scope);
      const value2 = dependencies[0];
      metroRequire(value2);
      scope[2] = make8824(scope);
      scope[3] = make8825(void 0);
      const global_Error = H.globalValue("Error");
      const value3 = H.derived(make8826(scope), global_Error);
      scope[5] = value3;
      scope[4] = value3;
      return void 0;
    }, env);
  }

  // F8823 · createFROST
  function make8823(env) {
    return H.capture(function createFROST(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r8 = env;
      r6 = H.scope(env);
      r10 = arg1;
      r3 = r8[0];
      r1 = r8[1];
      r2 = r1[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2.validateObject;
      r4 = {hashToScalar: "function", validatePoint: "function", parsePublicKey: "function", adjustScalar: "function", adjustPoint: "function", challenge: "function", adjustNonces: "function", adjustSecret: "function", adjustPublic: "function", adjustGroupCommitmentShare: "function", adjustTx: "object", adjustDKG: "function"};
      r2 = {name: "string", hash: "function"};
      r2 = Reflect.apply(r5, r0, [r10, r2, r4]);
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2._getOwnOption;
      r2 = "Point";
      r4 = Reflect.apply(r4, r0, [r10, r2]);
      r6[0] = r4;
      r2 = r1[2];
      r2 = Reflect.apply(r3, r0, [r2]);
      r2 = r2.validatePointCons;
      r2 = Reflect.apply(r2, r0, [r4]);
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2._getOwnOption;
      r2 = "validatePoint";
      r2 = Reflect.apply(r5, r0, [r10, r2]);
      r6[1] = r2;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2._getOwnOption;
      r2 = "parsePublicKey";
      r2 = Reflect.apply(r5, r0, [r10, r2]);
      r6[2] = r2;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2._getOwnOption;
      r2 = "adjustScalar";
      r2 = Reflect.apply(r5, r0, [r10, r2]);
      r6[3] = r2;
      r2 = r1[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r5 = r2._getOwnOption;
      r2 = "adjustPoint";
      r2 = Reflect.apply(r5, r0, [r10, r2]);
      r6[4] = r2;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "challenge";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[5] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "adjustNonces";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[6] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "adjustSecret";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[7] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "adjustPublic";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[8] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "adjustGroupCommitmentShare";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[9] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "adjustDKG";
      r5 = Reflect.apply(r7, r0, [r10, r5]);
      r6[10] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r7 = r5._getOwnOption;
      r5 = "Fn";
      r7 = Reflect.apply(r7, r0, [r10, r5]);
      if (!(!(r7 === r0))) {
        r7 = r4.Fn;
      }
      r6[11] = r7;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "adjustTx";
      r13 = Reflect.apply(r9, r0, [r10, r5]);
      r11 = void 0;
      if (!(r13 === r11)) {
        r5 = {encode: null, decode: null};
        r9 = r1[1];
        r9 = Reflect.apply(r3, r0, [r9]);
        r12 = r9._getOwnOption;
        r9 = "encode";
        r9 = Reflect.apply(r12, r0, [r13, r9]);
        r5.encode = r9;
        r9 = r1[1];
        r9 = Reflect.apply(r3, r0, [r9]);
        r12 = r9._getOwnOption;
        r9 = "decode";
        r9 = Reflect.apply(r12, r0, [r13, r9]);
        r5.decode = r9;
        r11 = r5;
      }
      r6[12] = r11;
      if (r11) {
        r5 = r1[1];
        r5 = Reflect.apply(r3, r0, [r5]);
        r9 = r5.validateObject;
        r5 = {encode: "function", decode: "function"};
        r5 = Reflect.apply(r9, r0, [r11, r5]);
      }
      r5 = r10.hash;
      r6[13] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "hashToScalar";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      if (!(!(r5 === r0))) {
        r5 = make21473(r6);
      }
      r6[14] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "H1";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "rho";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[15] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "H2";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "chal";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[16] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "H3";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "nonce";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[17] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "H4";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "msg";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[18] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "H5";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "com";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[19] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "HDKG";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r12 = r10.name;
        r11 = "dkg";
        r5 = r12 + r11;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[20] = r5;
      r5 = r1[1];
      r5 = Reflect.apply(r3, r0, [r5]);
      r9 = r5._getOwnOption;
      r5 = "HID";
      r5 = Reflect.apply(r9, r0, [r10, r5]);
      r9 = r1[3];
      r9 = Reflect.apply(r3, r0, [r9]);
      r9 = r9.utf8ToBytes;
      if (!(!(r5 === r0))) {
        r11 = r10.name;
        r10 = "id";
        r5 = r11 + r10;
      }
      r5 = Reflect.apply(r9, r0, [r5]);
      r6[21] = r5;
      r5 = make21474(r6);
      r6[22] = r5;
      r5 = make21475(r6);
      r6[23] = r5;
      r5 = make21476(r6);
      r6[24] = r5;
      r5 = make21477(r6);
      r6[25] = r5;
      r5 = make21478(r6);
      r6[26] = r5;
      r5 = make21479(r6);
      r6[27] = r5;
      r5 = make21480(r6);
      r6[28] = r5;
      r5 = make21481(r6);
      r6[29] = r5;
      r5 = make21482(r0);
      r6[30] = r5;
      r5 = r4.BASE;
      r4 = r5.toBytes;
      r4 = Reflect.apply(r4, r5, []);
      r4 = r4.length;
      r6[31] = r4;
      r4 = make21483(r6);
      r6[32] = r4;
      r4 = make21484(r6);
      r6[33] = r4;
      r4 = make21485(r6);
      r6[34] = r4;
      r4 = make21486(r6);
      r6[35] = r4;
      r4 = make21487(r8);
      r6[36] = r4;
      r4 = make21488(r6);
      r6[37] = r4;
      if (!(!(r2 === r0))) {
        r2 = make21489(r0);
      }
      r6[38] = r2;
      r2 = make21490(r6);
      r6[39] = r2;
      r2 = make21491(r6);
      r6[40] = r2;
      r2 = make21492(r6);
      r6[41] = r2;
      r2 = make21493(r6);
      r6[42] = r2;
      r2 = make21494(r6);
      r6[43] = r2;
      r2 = make21495(r8);
      r6[44] = r2;
      r2 = {encode: null, decode: null};
      r4 = make21496(r6);
      r2.encode = r4;
      r4 = make21497(r6);
      r2.decode = r4;
      r6[45] = r2;
      r2 = make21498(r6);
      r6[46] = r2;
      r2 = "roots are unavailable in FROST polynomial mode";
      r6[47] = r2;
      r2 = {info: null, roots: null, brp: null, inverse: null, omega: null, clear: null};
      r4 = {G: null, oddFactor: null, powerOfTwo: 0};
      r5 = r7.ZERO;
      r4.G = r5;
      r5 = r7.ZERO;
      r4.oddFactor = r5;
      r2.info = r4;
      r4 = make21499(r6);
      r2.roots = r4;
      r4 = make21500(r6);
      r2.brp = r4;
      r4 = make21501(r6);
      r2.inverse = r4;
      r4 = make21502(r6);
      r2.omega = r4;
      r4 = make21503(r0);
      r2.clear = r4;
      r1 = r1[5];
      r1 = Reflect.apply(r3, r0, [r1]);
      r1 = r1.poly;
      r1 = Reflect.apply(r1, r0, [r7, r2]);
      r6[48] = r1;
      r1 = make21504(r6);
      r6[49] = r1;
      r1 = make21505(r6);
      r6[50] = r1;
      r1 = make21506(r6);
      r6[51] = r1;
      r1 = make21507(r6);
      r6[52] = r1;
      r1 = make21508(r6);
      r6[53] = r1;
      r1 = {challenge: null, compute: null, validate: null};
      r2 = make21509(r6);
      r1.challenge = r2;
      r2 = make21510(r6);
      r1.compute = r2;
      r2 = make21511(r6);
      r1.validate = r2;
      r6[54] = r1;
      r1 = {challenge: null, sign: null, verify: null};
      r2 = make21512(r6);
      r1.challenge = r2;
      r2 = make21513(r6);
      r1.sign = r2;
      r2 = make21514(r6);
      r1.verify = r2;
      r6[55] = r1;
      r1 = make21515(r6);
      r6[56] = r1;
      r2 = {fromNumber: null, derive: null};
      r1 = make21516(r6);
      r2.fromNumber = r1;
      r1 = make21517(r6);
      r2.derive = r1;
      r6[57] = r2;
      r1 = make21518(r6);
      r6[58] = r1;
      r1 = make21519(r6);
      r6[59] = r1;
      r1 = make21520(r6);
      r6[60] = r1;
      r1 = globalThis;
      r4 = H.globalValue("Object");
      r3 = r4.freeze;
      r3 = Reflect.apply(r3, r4, [r2]);
      r3 = {Identifier: null, DKG: null, trustedDealer: null, validateSecret: null, commit: null, signShare: null, verifyShare: null, aggregate: null, sign: null, verify: null, combineSecret: null, utils: null};
      r3.Identifier = r2;
      r5 = H.globalValue("Object");
      r4 = r5.freeze;
      r2 = {round1: null, round2: null, round3: null, clean: null};
      r9 = make21521(r6);
      r2.round1 = r9;
      r9 = make21522(r6);
      r2.round2 = r9;
      r9 = make21523(r6);
      r2.round3 = r9;
      r8 = make21524(r8);
      r2.clean = r8;
      r2 = Reflect.apply(r4, r5, [r2]);
      r3.DKG = r2;
      r2 = make21525(r6);
      r3.trustedDealer = r2;
      r2 = make21526(r6);
      r3.validateSecret = r2;
      r2 = make21527(r6);
      r3.commit = r2;
      r2 = make21528(r6);
      r3.signShare = r2;
      r2 = make21529(r6);
      r3.verifyShare = r2;
      r2 = make21530(r6);
      r3.aggregate = r2;
      r2 = make21531(r6);
      r3.sign = r2;
      r2 = make21532(r6);
      r3.verify = r2;
      r2 = make21533(r6);
      r3.combineSecret = r2;
      r5 = H.globalValue("Object");
      r4 = r5.freeze;
      r2 = {Fn: null, randomScalar: null, generateSecretPolynomial: null};
      r2.Fn = r7;
      r7 = make21534(r6);
      r2.randomScalar = r7;
      r6 = make21535(r6);
      r2.generateSecretPolynomial = r6;
      r2 = Reflect.apply(r4, r5, [r2]);
      r3.utils = r2;
      r2 = H.globalValue("Object");
      r1 = r2.freeze;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F8824 · validateSigners
  function make8824(env) {
    return H.capture(function validateSigners(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = "signers";
      }
      r3 = env;
      r2 = arg1;
      r4 = r3[0];
      r3 = r3[1];
      r5 = r3[1];
      r5 = Reflect.apply(r4, r1, [r5]);
      r8 = r5.validateObject;
      r10 = {};
      r11 = {min: "number", max: "number"};
      r13 = void 0;
      r12 = r2;
      r9 = r6;
      r5 = Reflect.apply(r8, r13, [r12, r11, r10, r9]);
      r5 = r3[1];
      r5 = Reflect.apply(r4, r1, [r5]);
      r8 = r5.anumber;
      r7 = r2.min;
      r5 = ".min";
      r5 = r6 + r5;
      r5 = Reflect.apply(r8, r1, [r7, r5]);
      r3 = r3[1];
      r3 = Reflect.apply(r4, r1, [r3]);
      r5 = r3.anumber;
      r4 = r2.max;
      r3 = ".max";
      r3 = r6 + r3;
      r3 = Reflect.apply(r5, r1, [r4, r3]);
      r3 = r2.min;
      r0 = 2;
      if (!(r3 < r0)) {
        r3 = r2.max;
        if (!(r3 < r0)) {
          r4 = r2.min;
          r3 = r2.max;
          if (!(r4 > r3)) {
            return r1;
          }
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("RangeError");
      r5 = r2.min;
      r3 = "Wrong signers info: min=";
      r5 = r3 + r5;
      r3 = r2.max;
      r2 = " max=";
      r2 = r5 + r2;
      r12 = r2 + r3;
      r3 = void 0;
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F8825 · validateCommitmentsNum
  function make8825(env) {
    return H.capture(function validateCommitmentsNum(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = arg1;
      r2 = arg2;
      r3 = r1.min;
      if (!(r2 < r3)) {
        r1 = r1.max;
        if (!(r2 > r1)) {
          r0 = void 0;
          return r0;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Wrong number of commitments=";
      r4 = r1 + r2;
      r2 = void 0;
      r5 = r2;
      r1 = Reflect.construct(r3, [r4]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F8826 · AggErr
  function make8826(env) {
    return H.capture(function AggErr(arg1, arg2) {
      "use strict";
      const get_target = new.target;
      const value = env[5];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [arg1], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      value4.cheaters = arg2;
      return value4;
    }, env);
  }

  // F21473
  function make21473(env) {
    return H.capture(function fn21473(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arguments[1];
      r0 = void 0;
      if (!(!(r2 === r0))) {
        r1 = {DST: null};
        r3 = globalThis;
        r3 = H.globalValue("Uint8Array");
        r4 = void 0;
        r10 = r4;
        r3 = Reflect.construct(r3, []);
        r3 = H.isObject(r3) ? r3 : r4;
        r1.DST = r3;
        r2 = r1;
      }
      r1 = env;
      r7 = arg1;
      r3 = r1[13];
      r4 = env.p;
      r6 = r4[0];
      r4 = r4[1];
      r5 = r4[1];
      r5 = Reflect.apply(r6, r0, [r5]);
      r5 = r5.concatBytes;
      r2 = r2.DST;
      r2 = Reflect.apply(r5, r0, [r2, r7]);
      r5 = Reflect.apply(r3, r0, [r2]);
      r3 = r1[11];
      r2 = r3.create;
      r1 = r3.isLE;
      r4 = r4[1];
      r4 = Reflect.apply(r6, r0, [r4]);
      if (!(r1)) {
        r1 = r4.bytesToNumberBE;
        r1 = Reflect.apply(r1, r0, [r5]);
      } else {
        r4 = r4.bytesToNumberLE;
        r1 = Reflect.apply(r4, r0, [r5]);
      }
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21474 · H1
  function make21474(env) {
    return H.capture(function H1(arg1) {
      const value = env[14];
      const value2 = {DST: null};
      const value3 = env[15];
      value2.DST = value3;
      return value(arg1, value2);
    }, env);
  }

  // F21475 · H2
  function make21475(env) {
    return H.capture(function H2(arg1) {
    }, env);
  }

  // F21476 · H3
  function make21476(env) {
    return H.capture(function H3(arg1) {
    }, env);
  }

  // F21477 · H4
  function make21477(env) {
    return H.capture(function H4(arg1) {
      const value = env[13];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_concatBytes = value5.concatBytes;
      const value6 = env[18];
      const value7 = get_concatBytes(value6, arg1);
      return value(value7);
    }, env);
  }

  // F21478 · H5
  function make21478(env) {
    return H.capture(function H5(arg1) {
      const value = env[13];
      const get_p = env.p;
      const value2 = get_p[0];
      const value3 = get_p[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_concatBytes = value5.concatBytes;
      const value6 = env[19];
      const value7 = get_concatBytes(value6, arg1);
      return value(value7);
    }, env);
  }

  // F21479 · HDKG
  function make21479(env) {
    return H.capture(function HDKG(arg1) {
    }, env);
  }

  // F21480 · HID
  function make21480(env) {
    return H.capture(function HID(arg1) {
    }, env);
  }

  // F21481 · randomScalar
  function make21481(env) {
    return H.capture(function randomScalar() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = arguments[0];
      r0 = void 0;
      if (!(!(r1 === r0))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r2 = Reflect.apply(r3, r0, [r2]);
        r1 = r2.randomBytes;
      }
      if (!(!(typeof r1 === "function"))) {
        r2 = env;
        r3 = env.p;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[4];
        r4 = Reflect.apply(r5, r0, [r4]);
        r7 = r4.mapHashToField;
        r5 = r3[0];
        r4 = r3[1];
        r4 = r4[4];
        r4 = Reflect.apply(r5, r0, [r4]);
        r5 = r4.getMinHashLength;
        r2 = r2[11];
        r4 = r2.ORDER;
        r4 = Reflect.apply(r5, r0, [r4]);
        r6 = Reflect.apply(r1, r0, [r4]);
        r5 = r2.ORDER;
        r4 = r2.isLE;
        r4 = Reflect.apply(r7, r0, [r6, r5, r4]);
        r2 = r2.isLE;
        r5 = r3[0];
        r3 = r3[1];
        r3 = r3[1];
        r3 = Reflect.apply(r5, r0, [r3]);
        if (!(r2)) {
          r2 = r3.bytesToNumberBE;
          r2 = Reflect.apply(r2, r0, [r4]);
        } else {
          r3 = r3.bytesToNumberLE;
          r2 = Reflect.apply(r3, r0, [r4]);
        }
        return r2;
      }
      r2 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r4 = "\"rng\" expected function, got type=";
      r1 = typeof r1;
      r10 = r4 + r1;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21482 · serializePoint
  function make21482(env) {
    return H.capture(function serializePoint(arg1) {
      const get_toBytes = arg1.toBytes;
      return Reflect.apply(get_toBytes, arg1, []);
    }, env);
  }

  // F21483 · validatePublicPoint
  function make21483(env) {
    return H.capture(function validatePublicPoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = arg1;
      r2 = r1.assertValidity;
      r2 = Reflect.apply(r2, r1, []);
      r2 = r1.is0;
      r2 = Reflect.apply(r2, r1, []);
      if (!(r2)) {
        r2 = r1.isTorsionFree;
        r2 = Reflect.apply(r2, r1, []);
        if (!(r2)) {
          r2 = globalThis;
          r4 = H.globalValue("RangeError");
          r3 = void 0;
          r5 = "bad point: not in prime-order subgroup";
          r6 = r3;
          r2 = Reflect.construct(r4, [r5]);
          r2 = H.isObject(r2) ? r2 : r3;
          throw r2;
        }
        r2 = env;
        r2 = r2[1];
        if (r2) {
          r0 = void 0;
          r2 = Reflect.apply(r2, r0, [r1]);
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r5 = "invalid point: identity";
      r6 = r2;
      r1 = Reflect.construct(r3, [r5]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21484 · parsePoint
  function make21484(env) {
    return H.capture(function parsePoint(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r2 = env;
      r3 = r2[32];
      r5 = r2[0];
      r4 = r5.fromBytes;
      r1 = env.p;
      r6 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r6, r0, [r1]);
      r8 = r1.abytes;
      r7 = r2[31];
      r6 = "point";
      r1 = arg1;
      r1 = Reflect.apply(r8, r0, [r1, r7, r6]);
      r1 = Reflect.apply(r4, r5, [r1]);
      if (!(typeof r3 === "function")) {
        r11 = "Trying to call a non-function";
        r3 = H.invalid(r11);
      }
      r3 = r1.assertValidity;
      r3 = Reflect.apply(r3, r1, []);
      r3 = r1.is0;
      r3 = Reflect.apply(r3, r1, []);
      if (!(r3)) {
        r3 = r1.isTorsionFree;
        r3 = Reflect.apply(r3, r1, []);
        if (!(r3)) {
          r3 = globalThis;
          r5 = H.globalValue("RangeError");
          r4 = void 0;
          r11 = "bad point: not in prime-order subgroup";
          r12 = r4;
          r3 = Reflect.construct(r5, [r11]);
          r3 = H.isObject(r3) ? r3 : r4;
          throw r3;
        }
        r2 = r2[1];
        if (r2) {
          r2 = Reflect.apply(r2, r0, [r1]);
        }
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r11 = "invalid point: identity";
      r12 = r2;
      r1 = Reflect.construct(r3, [r11]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21485 · parseScalar
  function make21485(env) {
    return H.capture(function parseScalar(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r4 = arg1;
      r1 = env;
      r5 = r1[11];
      r6 = r5.fromBytes;
      r1 = env.p;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r8 = r1.abytes;
      r7 = r5.BYTES;
      r1 = "scalar";
      r1 = Reflect.apply(r8, r0, [r4, r7, r1]);
      r1 = Reflect.apply(r6, r5, [r1]);
      r2 = r2[1];
      r2 = Reflect.apply(r3, r0, [r2]);
      r3 = r2.equalBytes;
      r2 = r5.toBytes;
      r2 = Reflect.apply(r2, r5, [r1]);
      r2 = Reflect.apply(r3, r0, [r2, r4]);
      if (!(r2)) {
        r2 = globalThis;
        r4 = H.globalValue("RangeError");
        r3 = void 0;
        r11 = "invalid scalar encoding";
        r12 = r3;
        r2 = Reflect.construct(r4, [r11]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      return r1;
    }, env);
  }

  // F21486 · parseShare
  function make21486(env) {
    return H.capture(function parseShare(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = 19;
              r0 = env;
              r2 = arg1;
              r1 = r0[34];
              r0 = void 0;
              r0 = Reflect.apply(r1, r0, [r2]);
              handler = -1;
              return r0;
            case 19:
              handler = -1;
              r0 = caught;
              r0 = void 0;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21487 · copyCommitmentList
  function make21487(env) {
    return H.capture(function copyCommitmentList(arg1) {
      const get_map = arg1.map;
      const value = make31176(env);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F21488 · nonceCommitments
  function make21488(env) {
    return H.capture(function nonceCommitments(arg1, arg2) {
    }, env);
  }

  // F21489
  function make21489(env) {
    return H.capture(function fn21489(arg1) {
      return arg1;
    }, env);
  }

  // F21490 · validateIdentifier
  function make21490(env) {
    return H.capture(function validateIdentifier(arg1) {
    }, env);
  }

  // F21491 · serializeIdentifier
  function make21491(env) {
    return H.capture(function serializeIdentifier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r2 = env;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r1 = r1[1];
      r0 = void 0;
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.bytesToHex;
      r4 = r2[11];
      r1 = r4.toBytes;
      r2 = r2[39];
      if (!(typeof r2 === "function")) {
        r6 = "Trying to call a non-function";
        r2 = H.invalid(r6);
      }
      r2 = arg1;
      r5 = r4.isValid;
      r5 = Reflect.apply(r5, r4, [r2]);
      if (r5) {
        r5 = r4.is0;
        r5 = Reflect.apply(r5, r4, [r2]);
        if (!(r5)) {
          r1 = Reflect.apply(r1, r4, [r2]);
          r1 = Reflect.apply(r3, r0, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Invalid identifier ";
      r6 = r1 + r2;
      r2 = void 0;
      r7 = r2;
      r1 = Reflect.construct(r3, [r6]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21492 · parseIdentifier
  function make21492(env) {
    return H.capture(function parseIdentifier(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = arguments[1];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r5 = "identifier";
      }
      r7 = env;
      r3 = arg1;
      r1 = env.p;
      r4 = r1[0];
      r1 = r1[1];
      r2 = r1[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.astring;
      r2 = Reflect.apply(r2, r0, [r3, r5]);
      r6 = r7[39];
      r5 = r7[11];
      r8 = r5.fromBytes;
      r2 = r1[1];
      r2 = Reflect.apply(r4, r0, [r2]);
      r2 = r2.hexToBytes;
      r2 = Reflect.apply(r2, r0, [r3]);
      r2 = Reflect.apply(r8, r5, [r2]);
      if (!(typeof r6 === "function")) {
        r10 = "Trying to call a non-function";
        r8 = H.invalid(r10);
      }
      r8 = r5.isValid;
      r8 = Reflect.apply(r8, r5, [r2]);
      if (r8) {
        r8 = r5.is0;
        r8 = Reflect.apply(r8, r5, [r2]);
        if (!(r8)) {
          r7 = r7[40];
          if (!(typeof r7 === "function")) {
            r10 = "Trying to call a non-function";
            r7 = H.invalid(r10);
          }
          r1 = r1[1];
          r1 = Reflect.apply(r4, r0, [r1]);
          r4 = r1.bytesToHex;
          r1 = r5.toBytes;
          if (!(typeof r6 === "function")) {
            r10 = "Trying to call a non-function";
            r6 = H.invalid(r10);
          }
          r6 = r5.isValid;
          r6 = Reflect.apply(r6, r5, [r2]);
          if (r6) {
            r6 = r5.is0;
            r6 = Reflect.apply(r6, r5, [r2]);
            if (!(r6)) {
              r1 = Reflect.apply(r1, r5, [r2]);
              r1 = Reflect.apply(r4, r0, [r1]);
              if (!(!(r1 === r3))) {
                return r2;
              }
              r1 = globalThis;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r10 = "expected canonical identifier hex";
              r11 = r3;
              r1 = Reflect.construct(r4, [r10]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            }
          }
          r1 = globalThis;
          r4 = H.globalValue("Error");
          r1 = "Invalid identifier ";
          r10 = r1 + r2;
          r3 = void 0;
          r11 = r3;
          r1 = Reflect.construct(r4, [r10]);
          r1 = H.isObject(r1) ? r1 : r3;
          throw r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Invalid identifier ";
      r10 = r1 + r2;
      r2 = void 0;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21493 · copyRound1Package
  function make21493(env) {
    return H.capture(function copyRound1Package(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r3 = arg1;
      r4 = r1[40];
      r5 = r1[41];
      r2 = r3.identifier;
      r0 = void 0;
      r2 = Reflect.apply(r5, r0, [r2]);
      if (!(typeof r4 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r6 = env.p;
      r5 = r6[0];
      r4 = r6[1];
      r7 = r4[1];
      r7 = Reflect.apply(r5, r0, [r7]);
      r8 = r7.bytesToHex;
      r9 = r1[11];
      r7 = r9.toBytes;
      r1 = r1[39];
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r1 = r9.isValid;
      r1 = Reflect.apply(r1, r9, [r2]);
      if (r1) {
        r1 = r9.is0;
        r1 = Reflect.apply(r1, r9, [r2]);
        if (!(r1)) {
          r1 = {identifier: null, commitment: null, proofOfKnowledge: null};
          r7 = Reflect.apply(r7, r9, [r2]);
          r7 = Reflect.apply(r8, r0, [r7]);
          r1.identifier = r7;
          r8 = r3.commitment;
          r7 = r8.map;
          r6 = make31177(r6);
          r6 = Reflect.apply(r7, r8, [r6]);
          r1.commitment = r6;
          r4 = r4[1];
          r4 = Reflect.apply(r5, r0, [r4]);
          r4 = r4.copyBytes;
          r3 = r3.proofOfKnowledge;
          r3 = Reflect.apply(r4, r0, [r3]);
          r1.proofOfKnowledge = r3;
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Invalid identifier ";
      r10 = r1 + r2;
      r2 = void 0;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21494 · canonicalRound1Packages
  function make21494(env) {
    return H.capture(function canonicalRound1Packages(arg1) {
      const get_map = arg1.map;
      const value = env[42];
      const value2 = Reflect.apply(get_map, arg1, [value]);
      const get_sort = value2.sort;
      const value3 = make31178(env);
      Reflect.apply(get_sort, value2, [value3]);
      return value2;
    }, env);
  }

  // F21495 · equalRound1Transcripts
  function make21495(env) {
    return H.capture(function equalRound1Transcripts(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r11 = env;
            r10 = arg1;
            r9 = arg2;
            r12 = r10.length;
            r8 = r9.length;
            if (!(r12 === r8)) { block = 279; continue; }
            r8 = r10.length;
            r4 = 0;
            r7 = r4 < r8;
            r2 = 1;
            r6 = void 0;
            r3 = 0;
            if (!r7) { block = 271; continue; }
          case 50:
            r12 = r10[r3];
            r8 = r9[r3];
            r14 = r12.identifier;
            r13 = r8.identifier;
            r5 = r3;
            if (!(r14 === r13)) { block = 275; continue; }
            r13 = r12.commitment;
            r14 = r13.length;
            r13 = r8.commitment;
            r13 = r13.length;
            if (!(r14 === r13)) { block = 275; continue; }
            r13 = r12.commitment;
            r13 = r13.length;
            r7 = r4 < r13;
            r0 = 0;
            if (!r7) { block = 207; continue; }
          case 129:
            r14 = r11[0];
            r13 = r11[1];
            r13 = r13[1];
            r13 = Reflect.apply(r14, r6, [r13]);
            r15 = r13.equalBytes;
            r13 = r12.commitment;
            r14 = r13[r0];
            r13 = r8.commitment;
            r13 = r13[r0];
            r13 = Reflect.apply(r15, r6, [r14, r13]);
            r1 = r0;
            if (r13) { block = 188; continue; }
            r7 = false;
            return r7;
          case 188:
            r0 = r1 + r2;
            r13 = r12.commitment;
            r13 = r13.length;
            if (r0 < r13) { block = 129; continue; }
          case 207:
            r14 = r11[0];
            r13 = r11[1];
            r13 = r13[1];
            r13 = Reflect.apply(r14, r6, [r13]);
            r13 = r13.equalBytes;
            r12 = r12.proofOfKnowledge;
            r8 = r8.proofOfKnowledge;
            r8 = Reflect.apply(r13, r6, [r12, r8]);
            if (r8) { block = 255; continue; }
            r7 = false;
            return r7;
          case 255:
            r3 = r5 + r2;
            r8 = r10.length;
            if (r3 < r8) { block = 50; continue; }
          case 271:
            r6 = true;
            return r6;
          case 275:
            r6 = false;
            return r6;
          case 279:
            r6 = false;
            return r6;
        }
      }
    }, env);
  }

  // F21496 · encode
  function make21496(env) {
    return H.capture(function encode(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r1 = env;
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.concatBytes;
      r2 = r1[30];
      if (!(typeof r2 === "function")) {
        r8 = "Trying to call a non-function";
        r2 = H.invalid(r8);
      }
      r3 = arg1;
      r6 = arg2;
      r2 = r3.toBytes;
      r3 = Reflect.apply(r2, r3, []);
      r5 = r1[11];
      r2 = r5.toBytes;
      r2 = Reflect.apply(r2, r5, [r6]);
      r4 = Reflect.apply(r4, r0, [r3, r2]);
      r3 = r1[12];
      r1 = r4;
      if (r3) {
        r2 = r3.encode;
        r1 = Reflect.apply(r2, r3, [r4]);
      }
      return r1;
    }, env);
  }

  // F21497 · decode
  function make21497(env) {
    return H.capture(function decode(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r3 = env;
      r6 = arg1;
      r5 = r3[12];
      r4 = r6;
      if (r5) {
        r2 = r5.decode;
        r4 = Reflect.apply(r2, r5, [r6]);
      }
      r2 = r3[33];
      r6 = r4.subarray;
      r7 = r3[11];
      r5 = r7.BYTES;
      r5 = -r5;
      r0 = 0;
      r13 = Reflect.apply(r6, r4, [r0, r5]);
      r9 = r4;
      if (!(typeof r2 === "function")) {
        r16 = "Trying to call a non-function";
        r2 = H.invalid(r16);
      }
      r6 = r3[32];
      r10 = r3[0];
      r8 = r10.fromBytes;
      r2 = env.p;
      r5 = r2[0];
      r2 = r2[1];
      r4 = r2[1];
      r1 = void 0;
      r4 = Reflect.apply(r5, r1, [r4]);
      r12 = r4.abytes;
      r11 = r3[31];
      r4 = "point";
      r4 = Reflect.apply(r12, r1, [r13, r11, r4]);
      r4 = Reflect.apply(r8, r10, [r4]);
      if (!(typeof r6 === "function")) {
        r16 = "Trying to call a non-function";
        r6 = H.invalid(r16);
      }
      r6 = r4.assertValidity;
      r6 = Reflect.apply(r6, r4, []);
      r6 = r4.is0;
      r6 = Reflect.apply(r6, r4, []);
      if (!(r6)) {
        r6 = r4.isTorsionFree;
        r6 = Reflect.apply(r6, r4, []);
        if (!(r6)) {
          r6 = globalThis;
          r10 = H.globalValue("RangeError");
          r8 = void 0;
          r16 = "bad point: not in prime-order subgroup";
          r17 = r8;
          r6 = Reflect.construct(r10, [r16]);
          r6 = H.isObject(r6) ? r6 : r8;
          throw r6;
        }
        r6 = r3[1];
        if (r6) {
          r6 = Reflect.apply(r6, r1, [r4]);
        }
        r3 = r3[34];
        r8 = r9.subarray;
        r6 = r7.BYTES;
        r6 = -r6;
        r6 = Reflect.apply(r8, r9, [r6]);
        if (!(typeof r3 === "function")) {
          r16 = "Trying to call a non-function";
          r3 = H.invalid(r16);
        }
        r8 = r7.fromBytes;
        r3 = r2[1];
        r3 = Reflect.apply(r5, r1, [r3]);
        r10 = r3.abytes;
        r9 = r7.BYTES;
        r3 = "scalar";
        r3 = Reflect.apply(r10, r1, [r6, r9, r3]);
        r3 = Reflect.apply(r8, r7, [r3]);
        r2 = r2[1];
        r2 = Reflect.apply(r5, r1, [r2]);
        r5 = r2.equalBytes;
        r2 = r7.toBytes;
        r2 = Reflect.apply(r2, r7, [r3]);
        r2 = Reflect.apply(r5, r1, [r2, r6]);
        if (!(r2)) {
          r2 = globalThis;
          r6 = H.globalValue("RangeError");
          r5 = void 0;
          r16 = "invalid scalar encoding";
          r17 = r5;
          r2 = Reflect.construct(r6, [r16]);
          r2 = H.isObject(r2) ? r2 : r5;
          throw r2;
        }
        r2 = {R: null, z: null};
        r2.R = r4;
        r2.z = r3;
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r16 = "invalid point: identity";
      r17 = r3;
      r2 = Reflect.construct(r4, [r16]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21498 · genPointScalarPair
  function make21498(env) {
    return H.capture(function genPointScalarPair() {
    }, env);
  }

  // F21499 · roots
  function make21499(env) {
    return H.capture(function roots() {
      const global_Error = H.globalValue("Error");
      const value = env[47];
      const value2 = Reflect.construct(global_Error, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F21500 · brp
  function make21500(env) {
    return H.capture(function brp() {
      const global_Error = H.globalValue("Error");
      const value = env[47];
      const value2 = Reflect.construct(global_Error, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F21501 · inverse
  function make21501(env) {
    return H.capture(function inverse() {
      const global_Error = H.globalValue("Error");
      const value = env[47];
      const value2 = Reflect.construct(global_Error, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F21502 · omega
  function make21502(env) {
    return H.capture(function omega() {
      const global_Error = H.globalValue("Error");
      const value = env[47];
      const value2 = Reflect.construct(global_Error, [value]);
      const value3 = H.isObject(value2) ? value2 : void 0;
      throw value3;
    }, env);
  }

  // F21503 · clear
  function make21503(env) {
    return H.capture(function clear() {
      return void 0;
    }, env);
  }

  // F21504 · msm
  function make21504(env) {
    return H.capture(function msm(arg1, arg2) {
      const get_p = env.p;
      const value = get_p[0];
      const value2 = get_p[1];
      const value3 = value2[2];
      const value4 = value(value3);
      const get_mulAddUnsafe = value4.mulAddUnsafe;
      const value5 = env[0];
      return get_mulAddUnsafe(value5, arg1, arg2);
    }, env);
  }

  // F21505 · polynomialEvaluate
  function make21505(env) {
    return H.capture(function polynomialEvaluate(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = arg2;
      r0 = r3.length;
      if (!(r0)) {
        r0 = globalThis;
        r2 = H.globalValue("Error");
        r1 = void 0;
        r5 = "empty coefficients";
        r6 = r1;
        r0 = Reflect.construct(r2, [r5]);
        r0 = H.isObject(r0) ? r0 : r1;
        throw r0;
      }
      r0 = env;
      r2 = arg1;
      r0 = r0[48];
      r1 = r0.monomial;
      r0 = r1.eval;
      r0 = Reflect.apply(r0, r1, [r3, r2]);
      return r0;
    }, env);
  }

  // F21506 · deriveInterpolatingValue
  function make21506(env) {
    return H.capture(function deriveInterpolatingValue(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = H.scope(env);
              r10 = arg1;
              r8 = arg2;
              r0[0] = r8;
              r7 = void 0;
              r2 = void 0;
              r1 = void 0;
              r9 = void 0;
              r3 = r10.some;
              r0 = make31179(r0);
              r3 = Reflect.apply(r3, r10, [r0]);
              r0 = globalThis;
              if (r3) { block = 70; continue; }
              r5 = H.globalValue("Error");
              r4 = void 0;
              r16 = "invalid parameters";
              r17 = r4;
              r3 = Reflect.construct(r5, [r16]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            case 70:
              handler = -1;
              r3 = H.globalValue("Set");
              r4 = void 0;
              r17 = r4;
              r16 = r10;
              r3 = Reflect.construct(r3, [r16]);
              r4 = H.isObject(r3) ? r3 : r4;
              r5 = r4.size;
              r3 = r10.length;
              if (!(r5 === r3)) { block = 298; continue; }
              r3 = r4.has;
              r3 = Reflect.apply(r3, r4, [r8]);
              if (r3) { block = 153; continue; }
              r5 = H.globalValue("Error");
              r4 = void 0;
              r16 = "invalid parameters";
              r17 = r4;
              r3 = Reflect.construct(r5, [r16]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            case 153:
              handler = -1;
              r4 = env;
              r5 = r4[11];
              r3 = r5;
              r2 = r5.ONE;
              r1 = r5.ONE;
              r5 = r10;
              r6 = H.begin(r5);
            case 181:
              handler = -1;
              r10 = r5;
              step = H.next(r6); if (step) { r12 = step.value; } else { r6 = r12 = void 0; };
              r10 = r6;
              if (r10 === r7) { block = 277; continue; }
              handler = 270;
              r9 = r12;
              r11 = r4[11];
              r3 = r11;
              r10 = r11.eql;
              r10 = Reflect.apply(r10, r11, [r12, r8]);
              if (r10) { block = 268; continue; }
              r13 = r3;
              r11 = r13.mul;
              r10 = r2;
              r14 = r9;
              r2 = Reflect.apply(r11, r13, [r10, r14]);
              r12 = r13.mul;
              r11 = r1;
              r10 = r13.sub;
              r10 = Reflect.apply(r10, r13, [r14, r8]);
              r1 = Reflect.apply(r12, r13, [r11, r10]);
              block = 181; continue;
            case 268:
              handler = 270;
              block = 181; continue;
            case 270:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 277:
              handler = -1;
              r4 = r4[11];
              r3 = r4;
              r3 = r4.div;
              r1 = Reflect.apply(r3, r4, [r2, r1]);
              return r1;
            case 298:
              handler = -1;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r16 = "invalid parameters";
              r17 = r1;
              r0 = Reflect.construct(r2, [r16]);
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

  // F21507 · evalutateVSS
  function make21507(env) {
    return H.capture(function evalutateVSS(arg1, arg2) {
    }, env);
  }

  // F21508 · generateSecretPolynomial
  function make21508(env) {
    return H.capture(function generateSecretPolynomial(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = arguments[3];
            r4 = void 0;
            if (!(r6 === r4)) { block = 35; continue; }
            r5 = env.p;
            r7 = r5[0];
            r5 = r5[1];
            r5 = r5[1];
            r5 = Reflect.apply(r7, r4, [r5]);
            r6 = r5.randomBytes;
          case 35:
            r8 = env.p;
            r5 = r8[2];
            if (typeof r5 === "function") { block = 60; continue; }
            r17 = "Trying to call a non-function";
            r5 = H.invalid(r17);
          case 60:
            r5 = arg1;
            r9 = r8[0];
            r7 = r8[1];
            r10 = r7[1];
            r10 = Reflect.apply(r9, r4, [r10]);
            r13 = r10.validateObject;
            r14 = "signers";
            r15 = {};
            r16 = {min: "number", max: "number"};
            r18 = void 0;
            r17 = r5;
            r10 = Reflect.apply(r13, r18, [r17, r16, r15, r14]);
            r10 = r7[1];
            r10 = Reflect.apply(r9, r4, [r10]);
            r12 = r10.anumber;
            r11 = r5.min;
            r10 = "signers.min";
            r10 = Reflect.apply(r12, r4, [r11, r10]);
            r7 = r7[1];
            r7 = Reflect.apply(r9, r4, [r7]);
            r10 = r7.anumber;
            r9 = r5.max;
            r7 = "signers.max";
            r7 = Reflect.apply(r10, r4, [r9, r7]);
            r7 = r5.min;
            r2 = 2;
            if (r7 < r2) { block = 570; continue; }
            r7 = r5.max;
            if (r7 < r2) { block = 570; continue; }
            r9 = r5.min;
            r7 = r5.max;
            if (r9 > r7) { block = 570; continue; }
            r7 = env;
            r11 = arg2;
            if (r11 === r4) { block = 273; continue; }
            r10 = r8[0];
            r9 = r8[1];
            r9 = r9[1];
            r9 = Reflect.apply(r10, r4, [r9]);
            r12 = r9.abytes;
            r9 = r7[11];
            r10 = r9.BYTES;
            r9 = "secret";
            r9 = Reflect.apply(r12, r4, [r11, r10, r9]);
          case 273:
            r9 = arg3;
            if (r9 === r4) { block = 315; continue; }
            r10 = r8[0];
            r8 = r8[1];
            r8 = r8[1];
            r8 = Reflect.apply(r10, r4, [r8]);
            r10 = r8.aarray;
            r8 = "coeffs";
            r8 = Reflect.apply(r10, r4, [r9, r8]);
          case 315:
            if (!(typeof r6 === "function")) { block = 532; continue; }
            if (r11 === r4) { block = 344; continue; }
            r10 = r7[11];
            r8 = r10.fromBytes;
            r8 = Reflect.apply(r8, r10, [r11]);
            block = 353; continue;
          case 344:
            r10 = r7[29];
            r8 = Reflect.apply(r10, r4, [r6]);
          case 353:
            if (r9) { block = 420; continue; }
            r10 = [];
            r11 = r5.min;
            r1 = 1;
            r2 = r11 - r1;
            r9 = r10;
            r0 = 0;
            if (!(r0 < r2)) { block = 420; continue; }
          case 381:
            r12 = r10.push;
            r11 = r7[29];
            r11 = Reflect.apply(r11, r4, [r6]);
            r11 = Reflect.apply(r12, r10, [r11]);
            r0 = r0 + r1;
            r11 = r5.min;
            r2 = r11 - r1;
            r9 = r10;
            if (r0 < r2) { block = 381; continue; }
          case 420:
            r10 = r9.length;
            r11 = r5.min;
            r2 = 1;
            r0 = r11 - r2;
            if (!(r10 === r0)) { block = 501; continue; }
            r10 = [];
            r10[0] = r8;
            r17 = r10;
            r16 = r9;
            r15 = r2;
            r2 = H.append(r17, r16, r15);
            r9 = r10.map;
            r7 = make31180(r7);
            r9 = Reflect.apply(r9, r10, [r7]);
            r7 = {coefficients: null, commitment: null, secret: null};
            r7.coefficients = r10;
            r7.commitment = r9;
            r7.secret = r8;
            return r7;
          case 501:
            r7 = globalThis;
            r9 = H.globalValue("Error");
            r8 = void 0;
            r17 = "wrong coefficients length";
            r18 = r8;
            r7 = Reflect.construct(r9, [r17]);
            r7 = H.isObject(r7) ? r7 : r8;
            throw r7;
          case 532:
            r7 = globalThis;
            r8 = H.globalValue("TypeError");
            r7 = void 0;
            r9 = "\"rng\" expected function, got type=";
            r6 = typeof r6;
            r17 = r9 + r6;
            r18 = r7;
            r6 = Reflect.construct(r8, [r17]);
            r6 = H.isObject(r6) ? r6 : r7;
            throw r6;
          case 570:
            r6 = globalThis;
            r7 = H.globalValue("RangeError");
            r8 = r5.min;
            r6 = "Wrong signers info: min=";
            r8 = r6 + r8;
            r6 = r5.max;
            r5 = " max=";
            r5 = r8 + r5;
            r17 = r5 + r6;
            r6 = void 0;
            r18 = r6;
            r5 = Reflect.construct(r7, [r17]);
            r5 = H.isObject(r5) ? r5 : r6;
            throw r5;
        }
      }
    }, env);
  }

  // F21509 · challenge
  function make21509(env) {
    return H.capture(function challenge(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r4 = env;
      r1 = r4[27];
      r2 = env.p;
      r3 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r6 = r2.concatBytes;
      r5 = r4[11];
      r3 = r5.toBytes;
      r2 = arg1;
      r5 = Reflect.apply(r3, r5, [r2]);
      r2 = r4[30];
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r3 = H.invalid(r10);
      }
      r7 = arg2;
      r3 = r7.toBytes;
      r3 = Reflect.apply(r3, r7, []);
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r7 = arg3;
      r2 = r7.toBytes;
      r2 = Reflect.apply(r2, r7, []);
      r3 = Reflect.apply(r6, r0, [r5, r3, r2]);
      if (!(typeof r1 === "function")) {
        r10 = "Trying to call a non-function";
        r1 = H.invalid(r10);
      }
      r2 = r4[14];
      r1 = {DST: null};
      r4 = r4[20];
      r1.DST = r4;
      r1 = Reflect.apply(r2, r0, [r3, r1]);
      return r1;
    }, env);
  }

  // F21510 · compute
  function make21510(env) {
    return H.capture(function compute(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r5 = arguments[3];
      r1 = void 0;
      if (!(!(r5 === r1))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r2 = Reflect.apply(r3, r1, [r2]);
        r5 = r2.randomBytes;
      }
      r3 = arg2;
      r2 = r3.length;
      r0 = 1;
      if (!(r2 < r0)) {
        r2 = env;
        r4 = r2[46];
        if (!(typeof r4 === "function")) {
          r12 = "Trying to call a non-function";
          r4 = H.invalid(r12);
        }
        if (!(!(r5 === r1))) {
          r4 = env.p;
          r6 = r4[0];
          r4 = r4[1];
          r4 = r4[1];
          r4 = Reflect.apply(r6, r1, [r4]);
          r5 = r4.randomBytes;
        }
        r4 = r2[29];
        r5 = Reflect.apply(r4, r1, [r5]);
        r4 = r2[3];
        r7 = r5;
        if (r4) {
          r7 = Reflect.apply(r4, r1, [r5]);
        }
        r9 = H.thisArg(this);
        r8 = arg1;
        r4 = arg3;
        r5 = r2[0];
        r6 = r5.BASE;
        r5 = r6.multiply;
        r5 = Reflect.apply(r5, r6, [r7]);
        r6 = r4[0];
        r4 = r9.challenge;
        r9 = Reflect.apply(r4, r9, [r8, r6, r5]);
        r6 = r2[11];
        r4 = r6.add;
        r8 = r6.mul;
        r3 = r3[0];
        r3 = Reflect.apply(r8, r6, [r3, r9]);
        r4 = Reflect.apply(r4, r6, [r7, r3]);
        r3 = r2[45];
        r2 = r3.encode;
        r2 = Reflect.apply(r2, r3, [r5, r4]);
        return r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r12 = "coefficients should have at least one element";
      r13 = r3;
      r2 = Reflect.construct(r4, [r12]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21511 · validate
  function make21511(env) {
    return H.capture(function validate(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r5 = arg2;
      r2 = r5.length;
      r0 = 1;
      if (!(r2 < r0)) {
        r3 = env;
        r6 = arg3;
        r4 = r3[45];
        r2 = r4.decode;
        r2 = Reflect.apply(r2, r4, [r6]);
        r4 = r2.R;
        r6 = r2.z;
        r2 = r3[33];
        r11 = r5[0];
        if (!(typeof r2 === "function")) {
          r14 = "Trying to call a non-function";
          r2 = H.invalid(r14);
        }
        r5 = r3[32];
        r2 = r3[0];
        r8 = r2.fromBytes;
        r7 = env.p;
        r9 = r7[0];
        r7 = r7[1];
        r7 = r7[1];
        r1 = void 0;
        r7 = Reflect.apply(r9, r1, [r7]);
        r10 = r7.abytes;
        r9 = r3[31];
        r7 = "point";
        r7 = Reflect.apply(r10, r1, [r11, r9, r7]);
        r8 = Reflect.apply(r8, r2, [r7]);
        if (!(typeof r5 === "function")) {
          r14 = "Trying to call a non-function";
          r5 = H.invalid(r14);
        }
        r5 = r8.assertValidity;
        r5 = Reflect.apply(r5, r8, []);
        r5 = r8.is0;
        r5 = Reflect.apply(r5, r8, []);
        if (!(r5)) {
          r5 = r8.isTorsionFree;
          r5 = Reflect.apply(r5, r8, []);
          if (!(r5)) {
            r5 = globalThis;
            r9 = H.globalValue("RangeError");
            r7 = void 0;
            r14 = "bad point: not in prime-order subgroup";
            r15 = r7;
            r5 = Reflect.construct(r9, [r14]);
            r5 = H.isObject(r5) ? r5 : r7;
            throw r5;
          }
          r3 = r3[1];
          if (r3) {
            r3 = Reflect.apply(r3, r1, [r8]);
          }
          r7 = H.thisArg(this);
          r5 = arg1;
          r3 = r7.challenge;
          r7 = Reflect.apply(r3, r7, [r5, r8, r4]);
          r3 = r4.equals;
          r5 = r2.BASE;
          r2 = r5.multiplyUnsafe;
          r6 = Reflect.apply(r2, r5, [r6]);
          r5 = r6.subtract;
          r2 = r8.multiplyUnsafe;
          r2 = Reflect.apply(r2, r8, [r7]);
          r2 = Reflect.apply(r5, r6, [r2]);
          r2 = Reflect.apply(r3, r4, [r2]);
          if (!(r2)) {
            r2 = globalThis;
            r4 = H.globalValue("Error");
            r3 = void 0;
            r14 = "invalid proof of knowledge";
            r15 = r3;
            r2 = Reflect.construct(r4, [r14]);
            r2 = H.isObject(r2) ? r2 : r3;
            throw r2;
          }
          return r1;
        }
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r3 = void 0;
        r14 = "invalid point: identity";
        r15 = r3;
        r2 = Reflect.construct(r4, [r14]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r2 = globalThis;
      r4 = H.globalValue("Error");
      r3 = void 0;
      r14 = "commitment should have at least one element";
      r15 = r3;
      r2 = Reflect.construct(r4, [r14]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21512 · challenge
  function make21512(env) {
    return H.capture(function challenge(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r8 = env;
      r4 = arg1;
      r3 = arg2;
      r2 = arg3;
      r1 = r8[5];
      if (!(r1)) {
        r5 = r8[23];
        r6 = env.p;
        r7 = r6[0];
        r6 = r6[1];
        r6 = r6[1];
        r0 = void 0;
        r6 = Reflect.apply(r7, r0, [r6]);
        r9 = r6.concatBytes;
        r6 = r8[30];
        if (!(typeof r6 === "function")) {
          r12 = "Trying to call a non-function";
          r7 = H.invalid(r12);
        }
        r7 = r4.toBytes;
        r7 = Reflect.apply(r7, r4, []);
        if (!(typeof r6 === "function")) {
          r12 = "Trying to call a non-function";
          r6 = H.invalid(r12);
        }
        r6 = r3.toBytes;
        r6 = Reflect.apply(r6, r3, []);
        r7 = Reflect.apply(r9, r0, [r7, r6, r2]);
        if (!(typeof r5 === "function")) {
          r12 = "Trying to call a non-function";
          r5 = H.invalid(r12);
        }
        r6 = r8[14];
        r5 = {DST: null};
        r8 = r8[16];
        r5.DST = r8;
        r5 = Reflect.apply(r6, r0, [r7, r5]);
        return r5;
      }
      r0 = void 0;
      r1 = Reflect.apply(r1, r0, [r4, r3, r2]);
      return r1;
    }, env);
  }

  // F21513 · sign
  function make21513(env) {
    return H.capture(function sign(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r3 = arguments[2];
      r0 = void 0;
      if (!(!(r3 === r0))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[1];
        r1 = Reflect.apply(r2, r0, [r1]);
        r3 = r1.randomBytes;
      }
      r1 = env;
      r2 = r1[46];
      if (!(typeof r2 === "function")) {
        r11 = "Trying to call a non-function";
        r2 = H.invalid(r11);
      }
      if (!(!(r3 === r0))) {
        r2 = env.p;
        r4 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r2 = Reflect.apply(r4, r0, [r2]);
        r3 = r2.randomBytes;
      }
      r2 = r1[29];
      r3 = Reflect.apply(r2, r0, [r3]);
      r2 = r1[3];
      r5 = r3;
      if (r2) {
        r5 = Reflect.apply(r2, r0, [r3]);
      }
      r8 = H.thisArg(this);
      r6 = arg1;
      r7 = arg2;
      r2 = r1[0];
      r4 = r2.BASE;
      r3 = r4.multiply;
      r3 = Reflect.apply(r3, r4, [r5]);
      r4 = r2.BASE;
      r2 = r4.multiply;
      r4 = Reflect.apply(r2, r4, [r7]);
      r2 = r8.challenge;
      r6 = Reflect.apply(r2, r8, [r3, r4, r6]);
      r4 = r1[11];
      r2 = r4.add;
      r1 = r4.mul;
      r1 = Reflect.apply(r1, r4, [r6, r7]);
      r2 = Reflect.apply(r2, r4, [r5, r1]);
      r1 = [];
      r1[0] = r3;
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F21514 · verify
  function make21514(env) {
    return H.capture(function verify(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r1 = env;
      r2 = arg4;
      r3 = r1[4];
      r6 = r2;
      if (r3) {
        r0 = void 0;
        r6 = Reflect.apply(r3, r0, [r2]);
      }
      r2 = arg2;
      r4 = r2;
      if (r3) {
        r0 = void 0;
        r4 = Reflect.apply(r3, r0, [r2]);
      }
      r5 = H.thisArg(this);
      r3 = arg1;
      r7 = arg3;
      r2 = r5.challenge;
      r3 = Reflect.apply(r2, r5, [r4, r6, r3]);
      r1 = r1[0];
      r5 = r1.BASE;
      r2 = r5.multiplyUnsafe;
      r5 = Reflect.apply(r2, r5, [r7]);
      r2 = r6.multiplyUnsafe;
      r3 = Reflect.apply(r2, r6, [r3]);
      r2 = r5.subtract;
      r3 = Reflect.apply(r2, r5, [r3]);
      r2 = r3.subtract;
      r4 = Reflect.apply(r2, r3, [r4]);
      r2 = r4.clearCofactor;
      r3 = r4;
      if (r2) {
        r2 = r4.clearCofactor;
        r3 = Reflect.apply(r2, r4, []);
      }
      r2 = r1.ZERO;
      r1 = r2.equals;
      r1 = Reflect.apply(r1, r2, [r3]);
      return r1;
    }, env);
  }

  // F21515 · validateSecretShare
  function make21515(env) {
    return H.capture(function validateSecretShare(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r6 = r1[0];
      r4 = r6.BASE;
      r3 = r4.multiply;
      r2 = arg3;
      r3 = Reflect.apply(r3, r4, [r2]);
      r2 = r3.equals;
      r4 = r1[52];
      if (!(typeof r4 === "function")) {
        r12 = "Trying to call a non-function";
        r4 = H.invalid(r12);
      }
      r9 = arg1;
      r5 = arg2;
      r4 = r1[48];
      r8 = r4.monomial;
      r7 = r8.basis;
      r4 = r5.length;
      r4 = Reflect.apply(r7, r8, [r9, r4]);
      r1 = r1[49];
      if (!(typeof r1 === "function")) {
        r12 = "Trying to call a non-function";
        r1 = H.invalid(r12);
      }
      r1 = env.p;
      r7 = r1[0];
      r1 = r1[1];
      r1 = r1[2];
      r0 = void 0;
      r1 = Reflect.apply(r7, r0, [r1]);
      r1 = r1.mulAddUnsafe;
      r1 = Reflect.apply(r1, r0, [r6, r5, r4]);
      r1 = Reflect.apply(r2, r3, [r1]);
      if (!(r1)) {
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r12 = "invalid secret share";
        r13 = r2;
        r1 = Reflect.construct(r3, [r12]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      return r0;
    }, env);
  }

  // F21516 · fromNumber
  function make21516(env) {
    return H.capture(function fromNumber(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = arg1;
      r1 = globalThis;
      r3 = H.globalValue("Number");
      r2 = r3.isSafeInteger;
      r2 = Reflect.apply(r2, r3, [r4]);
      if (!(r2)) {
        r5 = H.globalValue("Error");
        r3 = void 0;
        r7 = "expected safe interger";
        r8 = r3;
        r2 = Reflect.construct(r5, [r7]);
        r2 = H.isObject(r2) ? r2 : r3;
        throw r2;
      }
      r6 = env;
      r3 = r6[40];
      r2 = H.globalValue("BigInt");
      r0 = void 0;
      r2 = Reflect.apply(r2, r0, [r4]);
      if (!(typeof r3 === "function")) {
        r7 = "Trying to call a non-function";
        r3 = H.invalid(r7);
      }
      r3 = env.p;
      r4 = r3[0];
      r3 = r3[1];
      r3 = r3[1];
      r3 = Reflect.apply(r4, r0, [r3]);
      r4 = r3.bytesToHex;
      r5 = r6[11];
      r3 = r5.toBytes;
      r6 = r6[39];
      if (!(typeof r6 === "function")) {
        r7 = "Trying to call a non-function";
        r6 = H.invalid(r7);
      }
      r6 = r5.isValid;
      r6 = Reflect.apply(r6, r5, [r2]);
      if (r6) {
        r6 = r5.is0;
        r6 = Reflect.apply(r6, r5, [r2]);
        if (!(r6)) {
          r3 = Reflect.apply(r3, r5, [r2]);
          r3 = Reflect.apply(r4, r0, [r3]);
          return r3;
        }
      }
      r3 = H.globalValue("Error");
      r1 = "Invalid identifier ";
      r7 = r1 + r2;
      r2 = void 0;
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21517 · derive
  function make21517(env) {
    return H.capture(function derive(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      r5 = env;
      r7 = arg1;
      r1 = env.p;
      r3 = r1[0];
      r1 = r1[1];
      r2 = r1[1];
      r0 = void 0;
      r2 = Reflect.apply(r3, r0, [r2]);
      r4 = r2.astring;
      r2 = "s";
      r2 = Reflect.apply(r4, r0, [r7, r2]);
      r4 = r5[40];
      r2 = r5[28];
      r6 = r1[3];
      r6 = Reflect.apply(r3, r0, [r6]);
      r6 = r6.utf8ToBytes;
      r7 = Reflect.apply(r6, r0, [r7]);
      if (!(typeof r2 === "function")) {
        r10 = "Trying to call a non-function";
        r2 = H.invalid(r10);
      }
      r6 = r5[14];
      r2 = {DST: null};
      r8 = r5[21];
      r2.DST = r8;
      r2 = Reflect.apply(r6, r0, [r7, r2]);
      if (!(typeof r4 === "function")) {
        r10 = "Trying to call a non-function";
        r4 = H.invalid(r10);
      }
      r1 = r1[1];
      r1 = Reflect.apply(r3, r0, [r1]);
      r3 = r1.bytesToHex;
      r4 = r5[11];
      r1 = r4.toBytes;
      r5 = r5[39];
      if (!(typeof r5 === "function")) {
        r10 = "Trying to call a non-function";
        r5 = H.invalid(r10);
      }
      r5 = r4.isValid;
      r5 = Reflect.apply(r5, r4, [r2]);
      if (r5) {
        r5 = r4.is0;
        r5 = Reflect.apply(r5, r4, [r2]);
        if (!(r5)) {
          r1 = Reflect.apply(r1, r4, [r2]);
          r1 = Reflect.apply(r3, r0, [r1]);
          return r1;
        }
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r1 = "Invalid identifier ";
      r10 = r1 + r2;
      r2 = void 0;
      r11 = r2;
      r1 = Reflect.construct(r3, [r10]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21518 · generateNonce
  function make21518(env) {
    return H.capture(function generateNonce(arg1) {
    }, env);
  }

  // F21519 · getGroupCommitment
  function make21519(env) {
    return H.capture(function getGroupCommitment(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = env;
              r5 = arg2;
              r0 = void 0;
              r8 = void 0;
              r7 = void 0;
              r6 = void 0;
              r14 = void 0;
              r10 = void 0;
              r3 = void 0;
              r13 = void 0;
              r12 = void 0;
              r11 = void 0;
              r4 = r5.map;
              r1 = make31181(r2);
              r4 = Reflect.apply(r4, r5, [r1]);
              r5 = r4.sort;
              r1 = make31182(r0);
              r1 = Reflect.apply(r5, r4, [r1]);
              r18 = [];
              r1 = r4;
              r5 = H.begin(r1);
            case 66:
              handler = -1;
              r9 = r1;
              step = H.next(r5); if (step) { r15 = step.value; } else { r5 = r15 = void 0; };
              r9 = r5;
              if (r9 === r0) { block = 276; continue; }
              handler = 269;
              r17 = r15;
              r9 = H.begin(r17);
              r15 = r17;
              step = H.next(r9); if (step) { r15 = step.value; } else { r9 = r15 = void 0; };
              r15 = r9;
              r15 = r15 === r0;
              r16 = void 0;
              if (r15) { block = 136; continue; }
              r19 = r17;
              step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
              r19 = r9;
              r19 = r19 === r0;
              r16 = void 0;
              r15 = r19;
              if (r19) { block = 136; continue; }
              r16 = r20;
              r15 = r19;
            case 136:
              handler = 269;
              r8 = r16;
              r16 = void 0;
              if (r15) { block = 172; continue; }
              r19 = r17;
              step = H.next(r9); if (step) { r20 = step.value; } else { r9 = r20 = void 0; };
              r19 = r9;
              r19 = r19 === r0;
              r16 = void 0;
              r15 = r19;
              if (r19) { block = 172; continue; }
              r16 = r20;
              r15 = r19;
            case 172:
              handler = 269;
              r7 = r16;
              r16 = void 0;
              if (r15) { block = 205; continue; }
              step = H.next(r9); if (step) { r19 = step.value; } else { r9 = r19 = void 0; };
              r17 = r9;
              r17 = r17 === r0;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 205; continue; }
              r16 = r19;
              r15 = r17;
            case 205:
              handler = 269;
              r6 = r16;
              if (r15) { block = 214; continue; }
              H.close(r9, false);
            case 214:
              handler = 269;
              r17 = r18.push;
              r16 = r2[11];
              r15 = r16.toBytes;
              r9 = r8;
              r16 = Reflect.apply(r15, r16, [r9]);
              r19 = r2[30];
              r9 = r7;
              r15 = Reflect.apply(r19, r0, [r9]);
              r9 = r6;
              r9 = Reflect.apply(r19, r0, [r9]);
              r9 = Reflect.apply(r17, r18, [r16, r15, r9]);
              block = 66; continue;
            case 269:
              handler = -1;
              r1 = caught;
              H.close(r5, true);
              throw r1;
            case 276:
              handler = -1;
              r5 = arg1;
              r8 = arg3;
              r15 = r2[26];
              r9 = env.p;
              r6 = r9[0];
              r1 = r9[1];
              r7 = r1[1];
              r7 = Reflect.apply(r6, r0, [r7]);
              r16 = r7.concatBytes;
              r7 = [];
              r22 = 0;
              r24 = r7;
              r23 = r18;
              r17 = H.append(r24, r23, r22);
              r24 = r16;
              r23 = r7;
              r22 = void 0;
              r7 = Reflect.apply(r24, r22, r23);
              r7 = Reflect.apply(r15, r0, [r7]);
              r1 = r1[1];
              r1 = Reflect.apply(r6, r0, [r1]);
              r6 = r1.concatBytes;
              r1 = r2[30];
              r5 = Reflect.apply(r1, r0, [r5]);
              r1 = r2[25];
              r1 = Reflect.apply(r1, r0, [r8]);
              r8 = Reflect.apply(r6, r0, [r5, r1, r7]);
              r5 = globalThis;
              r1 = H.globalValue("Map");
              r6 = void 0;
              r25 = r6;
              r1 = Reflect.construct(r1, []);
              r1 = H.isObject(r1) ? r1 : r6;
              r6 = r4;
              r7 = H.begin(r6);
            case 414:
              handler = -1;
              r15 = r6;
              step = H.next(r7); if (step) { r16 = step.value; } else { r7 = r16 = void 0; };
              r15 = r7;
              if (r15 === r0) { block = 583; continue; }
              handler = 576;
              r18 = r16;
              r15 = H.begin(r18);
              r16 = r18;
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r16 = r15;
              r16 = r16 === r0;
              r17 = void 0;
              if (r16) { block = 459; continue; }
              r17 = r19;
            case 459:
              handler = 576;
              r14 = r17;
              r17 = void 0;
              if (r16) { block = 492; continue; }
              step = H.next(r15); if (step) { r19 = step.value; } else { r15 = r19 = void 0; };
              r18 = r15;
              r18 = r18 === r0;
              r17 = void 0;
              r16 = r18;
              if (r18) { block = 492; continue; }
              r17 = r19;
              r16 = r18;
            case 492:
              handler = 576;
              r10 = r17;
              if (r16) { block = 501; continue; }
              H.close(r15, false);
            case 501:
              handler = 576;
              r17 = r1.set;
              r16 = r14;
              r18 = r2[22];
              r19 = r9[0];
              r15 = r9[1];
              r15 = r15[1];
              r15 = Reflect.apply(r19, r0, [r15]);
              r19 = r15.concatBytes;
              r21 = r2[11];
              r20 = r21.toBytes;
              r15 = r10;
              r15 = Reflect.apply(r20, r21, [r15]);
              r15 = Reflect.apply(r19, r0, [r8, r15]);
              r15 = Reflect.apply(r18, r0, [r15]);
              r15 = Reflect.apply(r17, r1, [r16, r15]);
              block = 414; continue;
            case 576:
              handler = -1;
              r6 = caught;
              H.close(r7, true);
              throw r6;
            case 583:
              handler = -1;
              r6 = r2[0];
              r10 = r6;
              r3 = r6.ZERO;
              r7 = [];
              r6 = [];
              r9 = r4;
              r8 = H.begin(r9);
            case 610:
              handler = -1;
              r14 = r9;
              step = H.next(r8); if (step) { r15 = step.value; } else { r8 = r15 = void 0; };
              r14 = r8;
              if (r14 === r0) { block = 899; continue; }
              handler = 892;
              r17 = r15;
              r14 = H.begin(r17);
              r15 = r17;
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r15 = r14;
              r15 = r15 === r0;
              r16 = void 0;
              if (r15) { block = 655; continue; }
              r16 = r18;
            case 655:
              handler = 892;
              r13 = r16;
              if (r15) { block = 675; continue; }
              r16 = r17;
              step = H.next(r14); if (step) { r16 = step.value; } else { r14 = r16 = void 0; };
              r16 = r14;
              r15 = r16 === r0;
            case 675:
              handler = 892;
              r16 = void 0;
              if (r15) { block = 708; continue; }
              r18 = r17;
              step = H.next(r14); if (step) { r19 = step.value; } else { r14 = r19 = void 0; };
              r18 = r14;
              r18 = r18 === r0;
              r16 = void 0;
              r15 = r18;
              if (r18) { block = 708; continue; }
              r16 = r19;
              r15 = r18;
            case 708:
              handler = 892;
              r12 = r16;
              r16 = void 0;
              if (r15) { block = 741; continue; }
              step = H.next(r14); if (step) { r18 = step.value; } else { r14 = r18 = void 0; };
              r17 = r14;
              r17 = r17 === r0;
              r16 = void 0;
              r15 = r17;
              if (r17) { block = 741; continue; }
              r16 = r18;
              r15 = r17;
            case 741:
              handler = 892;
              r11 = r16;
              if (r15) { block = 750; continue; }
              H.close(r14, false);
            case 750:
              handler = 892;
              r14 = r2[0];
              r10 = r14;
              r16 = r14.ZERO;
              r15 = r16.equals;
              r14 = r12;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 863; continue; }
              r14 = r10;
              r16 = r14.ZERO;
              r15 = r16.equals;
              r14 = r11;
              r14 = Reflect.apply(r15, r16, [r14]);
              if (r14) { block = 863; continue; }
              r16 = r3;
              r15 = r16.add;
              r14 = r12;
              r3 = Reflect.apply(r15, r16, [r14]);
              r15 = r7.push;
              r14 = r11;
              r14 = Reflect.apply(r15, r7, [r14]);
              r15 = r6.push;
              r16 = r1.get;
              r14 = r13;
              r14 = Reflect.apply(r16, r1, [r14]);
              r14 = Reflect.apply(r15, r6, [r14]);
              block = 610; continue;
            case 863:
              handler = 892;
              r10 = H.globalValue("Error");
              r9 = void 0;
              r24 = "infinity commitment";
              r25 = r9;
              r5 = Reflect.construct(r10, [r24]);
              r5 = H.isObject(r5) ? r5 : r9;
              throw r5;
            case 892:
              handler = -1;
              r5 = caught;
              H.close(r8, true);
              throw r5;
            case 899:
              handler = -1;
              r5 = r3;
              r3 = r5.add;
              r2 = r2[49];
              r2 = Reflect.apply(r2, r0, [r7, r6]);
              r2 = Reflect.apply(r3, r5, [r2]);
              r3 = r4.map;
              r0 = make31183(r0);
              r3 = Reflect.apply(r3, r4, [r0]);
              r0 = {identifiers: null, groupCommitment: null, bindingFactors: null};
              r0.identifiers = r3;
              r0.groupCommitment = r2;
              r0.bindingFactors = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21520 · prepareShare
  function make21520(env) {
    return H.capture(function prepareShare(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20;
      r1 = env;
      r4 = r1[38];
      r2 = r1[33];
      if (!(typeof r2 === "function")) {
        r12 = "Trying to call a non-function";
        r2 = H.invalid(r12);
      }
      r9 = arg1;
      r3 = r1[32];
      r6 = r1[0];
      r5 = r6.fromBytes;
      r2 = env.p;
      r7 = r2[0];
      r2 = r2[1];
      r2 = r2[1];
      r0 = void 0;
      r2 = Reflect.apply(r7, r0, [r2]);
      r8 = r2.abytes;
      r7 = r1[31];
      r2 = "point";
      r2 = Reflect.apply(r8, r0, [r9, r7, r2]);
      r2 = Reflect.apply(r5, r6, [r2]);
      if (!(typeof r3 === "function")) {
        r12 = "Trying to call a non-function";
        r3 = H.invalid(r12);
      }
      r3 = r2.assertValidity;
      r3 = Reflect.apply(r3, r2, []);
      r3 = r2.is0;
      r3 = Reflect.apply(r3, r2, []);
      if (!(r3)) {
        r3 = r2.isTorsionFree;
        r3 = Reflect.apply(r3, r2, []);
        if (!(r3)) {
          r3 = globalThis;
          r6 = H.globalValue("RangeError");
          r5 = void 0;
          r12 = "bad point: not in prime-order subgroup";
          r13 = r5;
          r3 = Reflect.construct(r6, [r12]);
          r3 = H.isObject(r3) ? r3 : r5;
          throw r3;
        }
        r3 = r1[1];
        if (r3) {
          r3 = Reflect.apply(r3, r0, [r2]);
        }
        r3 = arg2;
        r7 = arg3;
        r9 = arg4;
        r6 = Reflect.apply(r4, r0, [r2]);
        r2 = r1[41];
        r8 = Reflect.apply(r2, r0, [r9]);
        r2 = r1[59];
        r3 = Reflect.apply(r2, r0, [r6, r3, r7]);
        r5 = r3.identifiers;
        r2 = r3.groupCommitment;
        r4 = r3.bindingFactors;
        r3 = r4.get;
        r3 = Reflect.apply(r3, r4, [r9]);
        r4 = r1[51];
        r5 = Reflect.apply(r4, r0, [r5, r8]);
        r4 = r1[55];
        r1 = r4.challenge;
        r4 = Reflect.apply(r1, r4, [r2, r6, r7]);
        r1 = {lambda: null, challenge: null, bindingFactor: null, groupCommitment: null};
        r1.lambda = r5;
        r1.challenge = r4;
        r1.bindingFactor = r3;
        r1.groupCommitment = r2;
        return r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r12 = "invalid point: identity";
      r13 = r2;
      r1 = Reflect.construct(r3, [r12]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F21521 · round1
  function make21521(env) {
    return H.capture(function round1(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r9 = arguments[3];
      r1 = void 0;
      if (!(!(r9 === r1))) {
        r2 = env.p;
        r3 = r2[0];
        r2 = r2[1];
        r2 = r2[1];
        r2 = Reflect.apply(r3, r1, [r2]);
        r9 = r2.randomBytes;
      }
      r6 = env;
      r4 = arg1;
      r3 = r6[41];
      r2 = "id";
      r4 = Reflect.apply(r3, r1, [r4, r2]);
      r10 = env.p;
      r2 = r10[2];
      if (!(typeof r2 === "function")) {
        r16 = "Trying to call a non-function";
        r2 = H.invalid(r16);
      }
      r2 = arg2;
      r5 = r10[0];
      r3 = r10[1];
      r7 = r3[1];
      r7 = Reflect.apply(r5, r1, [r7]);
      r12 = r7.validateObject;
      r13 = "signers";
      r14 = {};
      r15 = {min: "number", max: "number"};
      r17 = void 0;
      r16 = r2;
      r7 = Reflect.apply(r12, r17, [r16, r15, r14, r13]);
      r7 = r3[1];
      r7 = Reflect.apply(r5, r1, [r7]);
      r11 = r7.anumber;
      r8 = r2.min;
      r7 = "signers.min";
      r7 = Reflect.apply(r11, r1, [r8, r7]);
      r3 = r3[1];
      r3 = Reflect.apply(r5, r1, [r3]);
      r7 = r3.anumber;
      r5 = r2.max;
      r3 = "signers.max";
      r3 = Reflect.apply(r7, r1, [r5, r3]);
      r3 = r2.min;
      r0 = 2;
      if (!(r3 < r0)) {
        r3 = r2.max;
        if (!(r3 < r0)) {
          r5 = r2.min;
          r3 = r2.max;
          if (!(r5 > r3)) {
            r15 = arg3;
            r3 = r6[53];
            r17 = void 0;
            r16 = r2;
            r14 = void 0;
            r13 = r9;
            r5 = Reflect.apply(r3, r17, [r16, r15, r14, r13]);
            r3 = r5.coefficients;
            r8 = r5.commitment;
            r7 = r6[54];
            r5 = r7.compute;
            r17 = r7;
            r16 = r4;
            r15 = r3;
            r14 = r8;
            r13 = r9;
            r5 = Reflect.apply(r5, r17, [r16, r15, r14, r13]);
            r9 = r8.map;
            r7 = r6[30];
            r9 = Reflect.apply(r9, r8, [r7]);
            r11 = r6[40];
            if (!(typeof r11 === "function")) {
              r16 = "Trying to call a non-function";
              r11 = H.invalid(r16);
            }
            r11 = r10[0];
            r10 = r10[1];
            r10 = r10[1];
            r10 = Reflect.apply(r11, r1, [r10]);
            r11 = r10.bytesToHex;
            r12 = r6[11];
            r10 = r12.toBytes;
            r6 = r6[39];
            if (!(typeof r6 === "function")) {
              r16 = "Trying to call a non-function";
              r6 = H.invalid(r16);
            }
            r6 = r12.isValid;
            r6 = Reflect.apply(r6, r12, [r4]);
            if (r6) {
              r6 = r12.is0;
              r6 = Reflect.apply(r6, r12, [r4]);
              if (!(r6)) {
                r6 = {identifier: null, commitment: null, proofOfKnowledge: null};
                r10 = Reflect.apply(r10, r12, [r4]);
                r10 = Reflect.apply(r11, r1, [r10]);
                r6.identifier = r10;
                r6.commitment = r9;
                r6.proofOfKnowledge = r5;
                r5 = {identifier: null, coefficients: null, commitment: null, signers: null, step: 1};
                r5.identifier = r4;
                r5.coefficients = r3;
                r3 = r8.map;
                r3 = Reflect.apply(r3, r8, [r7]);
                r5.commitment = r3;
                r3 = {min: null, max: null};
                r7 = r2.min;
                r3.min = r7;
                r7 = r2.max;
                r3.max = r7;
                r5.signers = r3;
                r3 = {public: null, secret: null};
                r3.public = r6;
                r3.secret = r5;
                return r3;
              }
            }
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r3 = "Invalid identifier ";
            r16 = r3 + r4;
            r4 = void 0;
            r17 = r4;
            r3 = Reflect.construct(r5, [r16]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          }
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("RangeError");
      r5 = r2.min;
      r3 = "Wrong signers info: min=";
      r5 = r3 + r5;
      r3 = r2.max;
      r2 = " max=";
      r2 = r5 + r2;
      r16 = r2 + r3;
      r3 = void 0;
      r17 = r3;
      r2 = Reflect.construct(r4, [r16]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21522 · round2
  function make21522(env) {
    return H.capture(function round2(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r16 = arguments[2];
              r6 = void 0;
              if (!(r16 === r6)) { block = 11; continue; }
              r16 = void 0;
            case 11:
              handler = -1;
              r9 = arg1;
              r1 = arg2;
              r14 = void 0;
              r11 = void 0;
              r2 = env.p;
              r3 = r2[0];
              r0 = r2[1];
              r4 = r0[1];
              r4 = Reflect.apply(r3, r6, [r4]);
              r8 = r4.validateObject;
              r21 = "secret";
              r22 = {coefficients: "object", round1Cache: "object", round2Cache: "object", step: "number"};
              r23 = {identifier: "bigint", commitment: "object", signers: "object"};
              r25 = void 0;
              r24 = r9;
              r4 = Reflect.apply(r8, r25, [r24, r23, r22, r21]);
              r5 = r2[2];
              r4 = r9.signers;
              r2 = "secret.signers";
              r2 = Reflect.apply(r5, r6, [r4, r2]);
              r2 = r0[1];
              r2 = Reflect.apply(r3, r6, [r2]);
              r4 = r2.aarray;
              r2 = "others";
              r2 = Reflect.apply(r4, r6, [r1, r2]);
              r4 = r1.length;
              r2 = r9.signers;
              r2 = r2.max;
              r15 = 1;
              r2 = r2 - r15;
              if (!(r4 === r2)) { block = 1194; continue; }
              r2 = r0[1];
              r2 = Reflect.apply(r3, r6, [r2]);
              r4 = r2._getOwnOption;
              r2 = "round1Cache";
              r5 = Reflect.apply(r4, r6, [r9, r2]);
              r2 = r0[1];
              r2 = Reflect.apply(r3, r6, [r2]);
              r4 = r2._getOwnOption;
              r2 = "round2Cache";
              r2 = Reflect.apply(r4, r6, [r9, r2]);
              r4 = r0[1];
              r4 = Reflect.apply(r3, r6, [r4]);
              r7 = r4._getOwnOption;
              r4 = "coefficients";
              r13 = Reflect.apply(r7, r6, [r9, r4]);
              if (!r13) { block = 1163; continue; }
              r0 = r0[1];
              r0 = Reflect.apply(r3, r6, [r0]);
              r3 = r0._getOwnOption;
              r0 = "step";
              r3 = Reflect.apply(r3, r6, [r9, r0]);
              r0 = 3;
              if (r3 === r0) { block = 1163; continue; }
              r3 = env;
              r0 = r3[43];
              r4 = Reflect.apply(r0, r6, [r1]);
              if (r16 === r6) { block = 609; continue; }
              r0 = globalThis;
              r7 = H.globalValue("Array");
              r1 = r7.isArray;
              r1 = Reflect.apply(r1, r7, [r16]);
              if (r1) { block = 342; continue; }
              r8 = H.globalValue("TypeError");
              r7 = void 0;
              r24 = "identifiers must be an array";
              r25 = r7;
              r1 = Reflect.construct(r8, [r24]);
              r1 = H.isObject(r1) ? r1 : r7;
              throw r1;
            case 342:
              handler = -1;
              r1 = r9.signers;
              r1 = r1.max;
              r7 = r16.length;
              if (!(r7 === r1)) { block = 1130; continue; }
              r7 = H.globalValue("Set");
              r8 = void 0;
              r25 = r8;
              r7 = Reflect.construct(r7, []);
              r10 = H.isObject(r7) ? r7 : r8;
              r12 = 0;
              r17 = r12 < r1;
              r8 = "]";
              r7 = "identifiers[";
              if (!r17) { block = 475; continue; }
            case 407:
              handler = -1;
              r19 = r16[r12];
              r18 = r3[41];
              r17 = H.globalValue("HermesInternal");
              r17 = r17.concat;
              r17 = Reflect.apply(r17, r7, [r12, r8]);
              r17 = Reflect.apply(r18, r6, [r19, r17]);
              r17 = r10.has;
              r18 = Reflect.apply(r17, r10, [r19]);
              r17 = r12;
              if (r18) { block = 1101; continue; }
              r18 = r10.add;
              r18 = Reflect.apply(r18, r10, [r19]);
              r12 = r17 + r15;
              if (r12 < r1) { block = 407; continue; }
            case 475:
              handler = -1;
              r8 = r10.has;
              r12 = r3[40];
              r7 = r9.identifier;
              r7 = Reflect.apply(r12, r6, [r7]);
              r7 = Reflect.apply(r8, r10, [r7]);
              if (r7) { block = 532; continue; }
              r12 = H.globalValue("RangeError");
              r8 = void 0;
              r24 = "identifiers must include the local participant";
              r25 = r8;
              r7 = Reflect.construct(r12, [r24]);
              r7 = H.isObject(r7) ? r7 : r8;
              throw r7;
            case 532:
              handler = -1;
              r7 = r4;
              r8 = H.begin(r7);
            case 538:
              handler = -1;
              r12 = r7;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r15 = r8;
              if (r15 === r6) { block = 609; continue; }
              handler = 602;
              r15 = r10.has;
              r12 = r12.identifier;
              r12 = Reflect.apply(r15, r10, [r12]);
              if (r12) { block = 600; continue; }
              r16 = H.globalValue("RangeError");
              r15 = void 0;
              r24 = "round1 package identifier is outside roster";
              r25 = r15;
              r12 = Reflect.construct(r16, [r24]);
              r12 = H.isObject(r12) ? r12 : r15;
              throw r12;
            case 600:
              handler = 602;
              block = 538; continue;
            case 602:
              handler = -1;
              r7 = caught;
              H.close(r8, true);
              throw r7;
            case 609:
              handler = -1;
              if (!(r2 === r6)) { block = 1051; continue; }
              r7 = {};
              r12 = r4;
              r10 = H.begin(r12);
              r8 = globalThis;
            case 626:
              handler = -1;
              r15 = r12;
              step = H.next(r10); if (step) { r15 = step.value; } else { r10 = r15 = void 0; };
              r16 = r10;
              if (r16 === r6) { block = 1028; continue; }
              handler = 1021;
              r14 = r15;
              r15 = r15.commitment;
              r16 = r15.length;
              r15 = r9.signers;
              r15 = r15.min;
              if (!(r16 === r15)) { block = 992; continue; }
              r16 = r3[41];
              r15 = r14;
              r15 = r15.identifier;
              r16 = Reflect.apply(r16, r6, [r15]);
              r11 = r16;
              r15 = r9.identifier;
              if (r16 === r15) { block = 950; continue; }
              r20 = r3[54];
              r19 = r20.validate;
              r18 = r11;
              r15 = r14;
              r17 = r15.commitment;
              r16 = r15.proofOfKnowledge;
              r16 = Reflect.apply(r19, r20, [r18, r17, r16]);
              r17 = r15.commitment;
              r15 = r17;
              r16 = H.begin(r15);
            case 756:
              handler = 1021;
              r17 = r15;
              step = H.next(r16); if (step) { r18 = step.value; } else { r16 = r18 = void 0; };
              r17 = r16;
              if (r17 === r6) { block = 788; continue; }
              handler = 781;
              r17 = r3[33];
              r17 = Reflect.apply(r17, r6, [r18]);
              block = 756; continue;
            case 781:
              handler = 1021;
              r15 = caught;
              H.close(r16, true);
              throw r15;
            case 788:
              handler = 1021;
              r15 = H.globalValue("Object");
              r15 = r15.prototype;
              r17 = r15.hasOwnProperty;
              r15 = r17.call;
              r16 = r14;
              r16 = r16.identifier;
              if (r15 === Function.prototype.call) { block = 831; continue; }
              r15 = Reflect.apply(r15, r17, [r7, r16]);
              block = 836; continue;
            case 831:
              handler = 1021;
              r15 = Reflect.apply(r17, r7, [r16]);
            case 836:
              handler = 1021;
              if (r15) { block = 914; continue; }
              r17 = r3[11];
              r16 = r17.toBytes;
              r18 = r3[50];
              r15 = r11;
              r15 = Reflect.apply(r18, r6, [r15, r13]);
              r17 = Reflect.apply(r16, r17, [r15]);
              r15 = r14;
              r16 = r15.identifier;
              r15 = {identifier: null, signingShare: null};
              r19 = r3[40];
              r18 = r9.identifier;
              r18 = Reflect.apply(r19, r6, [r18]);
              r15.identifier = r18;
              r15.signingShare = r17;
              r7[r16] = r15;
              block = 626; continue;
            case 914:
              handler = 1021;
              r14 = H.globalValue("Error");
              r13 = r11;
              r12 = "Duplicate id=";
              r24 = r12 + r13;
              r13 = void 0;
              r25 = r13;
              r12 = Reflect.construct(r14, [r24]);
              r12 = H.isObject(r12) ? r12 : r13;
              throw r12;
            case 950:
              handler = 1021;
              r13 = H.globalValue("Error");
              r12 = r3[40];
              r12 = Reflect.apply(r12, r6, [r11]);
              r11 = "duplicate id=";
              r24 = r11 + r12;
              r12 = void 0;
              r25 = r12;
              r11 = Reflect.construct(r13, [r24]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 992:
              handler = 1021;
              r12 = H.globalValue("Error");
              r11 = void 0;
              r24 = "wrong number of commitments";
              r25 = r11;
              r8 = Reflect.construct(r12, [r24]);
              r8 = H.isObject(r8) ? r8 : r11;
              throw r8;
            case 1021:
              handler = -1;
              r8 = caught;
              H.close(r10, true);
              throw r8;
            case 1028:
              handler = -1;
              r9.round1Cache = r4;
              r9.round2Cache = r7;
              r8 = 2;
              r9.step = r8;
              return r7;
            case 1051:
              handler = -1;
              if (r5 === r6) { block = 1070; continue; }
              r3 = r3[44];
              r3 = Reflect.apply(r3, r6, [r5, r4]);
              if (!r3) { block = 1070; continue; }
              return r2;
            case 1070:
              handler = -1;
              r2 = globalThis;
              r4 = H.globalValue("Error");
              r3 = void 0;
              r24 = "round1 packages do not match authenticated transcript";
              r25 = r3;
              r2 = Reflect.construct(r4, [r24]);
              r2 = H.isObject(r2) ? r2 : r3;
              throw r2;
            case 1101:
              handler = -1;
              r4 = H.globalValue("RangeError");
              r3 = void 0;
              r24 = "duplicated id in identifiers";
              r25 = r3;
              r2 = Reflect.construct(r4, [r24]);
              r2 = H.isObject(r2) ? r2 : r3;
              throw r2;
            case 1130:
              handler = -1;
              r2 = H.globalValue("RangeError");
              r0 = "identifiers should be array of ";
              r24 = r0 + r1;
              r1 = void 0;
              r25 = r1;
              r0 = Reflect.construct(r2, [r24]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 1163:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r24 = "round3 package used in round2";
              r25 = r1;
              r0 = Reflect.construct(r2, [r24]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 1194:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r24 = "wrong number of round1 packages";
              r25 = r1;
              r0 = Reflect.construct(r2, [r24]);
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

  // F21523 · round3
  function make21523(env) {
    return H.capture(function round3(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33, r34, r35, r36, r37, r38, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = arg1;
              r9 = arg2;
              r21 = arg3;
              r10 = void 0;
              r22 = void 0;
              r20 = void 0;
              r19 = void 0;
              r17 = void 0;
              r11 = void 0;
              r16 = void 0;
              r12 = void 0;
              r5 = void 0;
              r15 = void 0;
              r14 = void 0;
              r2 = env.p;
              r1 = r2[0];
              r0 = r2[1];
              r4 = r0[1];
              r4 = Reflect.apply(r1, r10, [r4]);
              r8 = r4.validateObject;
              r27 = "secret";
              r28 = {coefficients: "object", round1Cache: "object", round2Cache: "object", step: "number"};
              r29 = {identifier: "bigint", commitment: "object", signers: "object"};
              r31 = void 0;
              r30 = r3;
              r4 = Reflect.apply(r8, r31, [r30, r29, r28, r27]);
              r6 = r2[2];
              r4 = r3.signers;
              r2 = "secret.signers";
              r2 = Reflect.apply(r6, r10, [r4, r2]);
              r2 = r0[1];
              r2 = Reflect.apply(r1, r10, [r2]);
              r4 = r2.aarray;
              r2 = "round1";
              r2 = Reflect.apply(r4, r10, [r9, r2]);
              r2 = r0[1];
              r2 = Reflect.apply(r1, r10, [r2]);
              r4 = r2.aarray;
              r2 = "round2";
              r2 = Reflect.apply(r4, r10, [r21, r2]);
              r4 = r9.length;
              r2 = r3.signers;
              r2 = r2.max;
              r8 = 1;
              r2 = r2 - r8;
              if (!(r4 === r2)) { block = 1910; continue; }
              r2 = r0[1];
              r2 = Reflect.apply(r1, r10, [r2]);
              r4 = r2._getOwnOption;
              r2 = "round1Cache";
              r6 = Reflect.apply(r4, r10, [r3, r2]);
              r4 = r0[1];
              r4 = Reflect.apply(r1, r10, [r4]);
              r7 = r4._getOwnOption;
              r4 = "coefficients";
              r7 = Reflect.apply(r7, r10, [r3, r4]);
              if (!r7) { block = 1879; continue; }
              r0 = r0[1];
              r0 = Reflect.apply(r1, r10, [r0]);
              r1 = r0._getOwnOption;
              r0 = "step";
              r1 = Reflect.apply(r1, r10, [r3, r0]);
              r0 = 2;
              if (!(r1 === r0)) { block = 1879; continue; }
              if (r6) { block = 321; continue; }
              r0 = globalThis;
              r13 = H.globalValue("Error");
              r1 = void 0;
              r30 = "round2 package used in round3";
              r31 = r1;
              r0 = Reflect.construct(r13, [r30]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 321:
              handler = -1;
              r1 = env;
              r0 = r1[43];
              r9 = Reflect.apply(r0, r10, [r9]);
              r0 = r1[44];
              r0 = Reflect.apply(r0, r10, [r6, r9]);
              if (r0) { block = 377; continue; }
              r0 = globalThis;
              r13 = H.globalValue("Error");
              r9 = void 0;
              r30 = "round1 packages do not match authenticated transcript";
              r31 = r9;
              r0 = Reflect.construct(r13, [r30]);
              r0 = H.isObject(r0) ? r0 : r9;
              throw r0;
            case 377:
              handler = -1;
              r9 = r21.length;
              r0 = r6.length;
              if (!(r9 === r0)) { block = 1848; continue; }
              r0 = globalThis;
              r9 = H.globalValue("Map");
              r13 = void 0;
              r31 = r13;
              r9 = Reflect.construct(r9, []);
              r18 = H.isObject(r9) ? r9 : r13;
              r9 = r6;
              r13 = H.begin(r9);
            case 423:
              handler = -1;
              r23 = r9;
              step = H.next(r13); if (step) { r23 = step.value; } else { r13 = r23 = void 0; };
              r24 = r13;
              if (r24 === r10) { block = 531; continue; }
              handler = 524;
              r22 = r23;
              r23 = r23.identifier;
              if (!r23) { block = 461; continue; }
              r23 = r22;
              r23 = r23.commitment;
              if (r23) { block = 490; continue; }
            case 461:
              handler = 524;
              r25 = H.globalValue("Error");
              r24 = void 0;
              r30 = "wrong round1 share";
              r31 = r24;
              r23 = Reflect.construct(r25, [r30]);
              r23 = H.isObject(r23) ? r23 : r24;
              throw r23;
            case 490:
              handler = 524;
              r25 = r18.set;
              r26 = r22;
              r24 = r26.identifier;
              r23 = {};
              r30 = r23;
              r29 = r26;
              r26 = H.spread(r30, r29);
              r23 = Reflect.apply(r25, r18, [r24, r23]);
              block = 423; continue;
            case 524:
              handler = -1;
              r9 = caught;
              H.close(r13, true);
              throw r9;
            case 531:
              handler = -1;
              r9 = r21;
              r13 = H.begin(r9);
            case 537:
              handler = -1;
              r21 = r9;
              step = H.next(r13); if (step) { r21 = step.value; } else { r13 = r21 = void 0; };
              r22 = r13;
              if (r22 === r10) { block = 729; continue; }
              handler = 722;
              r20 = r21;
              r21 = r21.identifier;
              if (!r21) { block = 578; continue; }
              r21 = r20;
              r21 = r21.signingShare;
              if (r21) { block = 607; continue; }
            case 578:
              handler = 722;
              r23 = H.globalValue("Error");
              r22 = void 0;
              r30 = "wrong round2 share";
              r31 = r22;
              r21 = Reflect.construct(r23, [r30]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 607:
              handler = 722;
              r22 = r1[40];
              r23 = r1[41];
              r21 = r20;
              r21 = r21.identifier;
              r21 = Reflect.apply(r23, r10, [r21]);
              r22 = Reflect.apply(r22, r10, [r21]);
              r19 = r22;
              r21 = r18.get;
              r21 = Reflect.apply(r21, r18, [r22]);
              r17 = r21;
              if (r21) { block = 699; continue; }
              r23 = H.globalValue("Error");
              r22 = r19;
              r21 = "round1 share for ";
              r24 = r21 + r22;
              r22 = void 0;
              r21 = " is missing";
              r30 = r24 + r21;
              r31 = r22;
              r21 = Reflect.construct(r23, [r30]);
              r21 = H.isObject(r21) ? r21 : r22;
              throw r21;
            case 699:
              handler = 722;
              r22 = r17;
              r21 = r20;
              r21 = r21.signingShare;
              r22.signingShare = r21;
              block = 537; continue;
            case 722:
              handler = -1;
              r9 = caught;
              H.close(r13, true);
              throw r9;
            case 729:
              handler = -1;
              r9 = r18.size;
              r6 = r6.length;
              if (!(r9 === r6)) { block = 1819; continue; }
              r6 = r1[11];
              r11 = r6.ZERO;
              r6 = r3.commitment;
              r9 = r6.length;
              r6 = r3.signers;
              r6 = r6.min;
              if (!(r9 === r6)) { block = 1790; continue; }
              r13 = r3.commitment;
              r9 = r13.map;
              r6 = r1[33];
              r17 = Reflect.apply(r9, r13, [r6]);
              r9 = r1[50];
              r6 = r3.identifier;
              r13 = Reflect.apply(r9, r10, [r6, r7]);
              r9 = r1[56];
              r6 = r3.identifier;
              r6 = Reflect.apply(r9, r10, [r6, r17, r13]);
              r9 = r17.map;
              r6 = r1[30];
              r6 = Reflect.apply(r9, r17, [r6]);
              r17 = H.globalValue("Map");
              r19 = r1[40];
              r9 = r3.identifier;
              r19 = Reflect.apply(r19, r10, [r9]);
              r9 = [];
              r9[0] = r19;
              r9[1] = r6;
              r6 = [];
              r6[0] = r9;
              r9 = void 0;
              r31 = r9;
              r30 = r6;
              r6 = Reflect.construct(r17, [r30]);
              r17 = H.isObject(r6) ? r6 : r9;
              r9 = r18;
              r6 = H.begin(r9);
            case 917:
              handler = -1;
              r18 = r9;
              step = H.next(r6); if (step) { r19 = step.value; } else { r6 = r19 = void 0; };
              r18 = r6;
              if (r18 === r10) { block = 1238; continue; }
              handler = 1231;
              r21 = r19;
              r18 = H.begin(r21);
              r19 = r21;
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r19 = r18;
              r19 = r19 === r10;
              r20 = void 0;
              if (r19) { block = 962; continue; }
              r20 = r22;
            case 962:
              handler = 1231;
              r16 = r20;
              r20 = void 0;
              if (r19) { block = 995; continue; }
              step = H.next(r18); if (step) { r22 = step.value; } else { r18 = r22 = void 0; };
              r21 = r18;
              r21 = r21 === r10;
              r20 = void 0;
              r19 = r21;
              if (r21) { block = 995; continue; }
              r20 = r22;
              r19 = r21;
            case 995:
              handler = 1231;
              r12 = r20;
              if (r19) { block = 1004; continue; }
              H.close(r18, false);
            case 1004:
              handler = 1231;
              r18 = r12;
              r18 = r18.signingShare;
              if (!r18) { block = 1028; continue; }
              r18 = r12;
              r18 = r18.commitment;
              if (r18) { block = 1057; continue; }
            case 1028:
              handler = 1231;
              r20 = H.globalValue("Error");
              r19 = void 0;
              r30 = "mismatch identifiers";
              r31 = r19;
              r18 = Reflect.construct(r20, [r30]);
              r18 = H.isObject(r18) ? r18 : r19;
              throw r18;
            case 1057:
              handler = 1231;
              r19 = r1[41];
              r18 = r16;
              r19 = Reflect.apply(r19, r10, [r18]);
              r21 = r1[34];
              r18 = r12;
              r20 = r18.signingShare;
              r22 = Reflect.apply(r21, r10, [r20]);
              r21 = r18.commitment;
              r20 = r21.map;
              r18 = r1[33];
              r21 = Reflect.apply(r20, r21, [r18]);
              r20 = r1[56];
              r18 = r3.identifier;
              r18 = Reflect.apply(r20, r10, [r18, r21, r22]);
              r21 = r1[11];
              r20 = r21.add;
              r18 = r11;
              r11 = Reflect.apply(r20, r21, [r18, r22]);
              r18 = r1[40];
              r19 = Reflect.apply(r18, r10, [r19]);
              r5 = r19;
              r18 = r17.has;
              r18 = Reflect.apply(r18, r17, [r19]);
              if (r18) { block = 1195; continue; }
              r20 = r17.set;
              r19 = r5;
              r18 = r12;
              r18 = r18.commitment;
              r18 = Reflect.apply(r20, r17, [r19, r18]);
              block = 917; continue;
            case 1195:
              handler = 1231;
              r12 = H.globalValue("Error");
              r9 = r5;
              r5 = "duplicated id=";
              r30 = r5 + r9;
              r9 = void 0;
              r31 = r9;
              r5 = Reflect.construct(r12, [r30]);
              r5 = H.isObject(r5) ? r5 : r9;
              throw r5;
            case 1231:
              handler = -1;
              r5 = caught;
              H.close(r6, true);
              throw r5;
            case 1238:
              handler = -1;
              r5 = H.scope(env);
              r12 = r1[11];
              r9 = r12.add;
              r6 = r11;
              r11 = Reflect.apply(r9, r12, [r6, r13]);
              r12 = H.globalValue("Array");
              r6 = r3.signers;
              r30 = r6.min;
              r9 = void 0;
              r31 = r9;
              r6 = Reflect.construct(r12, [r30]);
              r12 = H.isObject(r6) ? r6 : r9;
              r9 = r12.fill;
              r6 = r1[0];
              r6 = r6.ZERO;
              r13 = Reflect.apply(r9, r12, [r6]);
              r5[0] = r13;
              r6 = r17.values;
              r6 = Reflect.apply(r6, r17, []);
              r9 = r6;
              r12 = H.begin(r9);
              r6 = 0;
            case 1332:
              handler = -1;
              r16 = r9;
              step = H.next(r12); if (step) { r16 = step.value; } else { r12 = r16 = void 0; };
              r18 = r12;
              if (r18 === r10) { block = 1476; continue; }
              handler = 1469;
              r15 = r16;
              r18 = r16.length;
              r16 = r3.signers;
              r16 = r16.min;
              if (!(r18 === r16)) { block = 1440; continue; }
              r14 = 0;
              r16 = r15;
              r16 = r16.length;
              if (!(r6 < r16)) { block = 1438; continue; }
            case 1386:
              handler = 1469;
              r18 = r14;
              r21 = r13[r18];
              r20 = r21.add;
              r22 = r1[33];
              r16 = r15;
              r19 = r16[r18];
              r19 = Reflect.apply(r22, r10, [r19]);
              r19 = Reflect.apply(r20, r21, [r19]);
              r13[r18] = r19;
              r18 = H.inc(r18);
              r14 = r18;
              r16 = r16.length;
              if (r18 < r16) { block = 1386; continue; }
            case 1438:
              handler = 1469;
              block = 1332; continue;
            case 1440:
              handler = 1469;
              r15 = H.globalValue("Error");
              r14 = void 0;
              r30 = "wrong commitments length";
              r31 = r14;
              r9 = Reflect.construct(r15, [r30]);
              r9 = H.isObject(r9) ? r9 : r14;
              throw r9;
            case 1469:
              handler = -1;
              r9 = caught;
              H.close(r12, true);
              throw r9;
            case 1476:
              handler = -1;
              r12 = r13.map;
              r9 = r1[30];
              r12 = Reflect.apply(r12, r13, [r9]);
              r13 = H.globalValue("Object");
              r9 = r13.fromEntries;
              r16 = H.globalValue("Array");
              r15 = r16.from;
              r14 = r17.keys;
              r14 = Reflect.apply(r14, r17, []);
              r5 = make31184(r5);
              r5 = Reflect.apply(r15, r16, [r14, r5]);
              r16 = Reflect.apply(r9, r13, [r5]);
              r9 = {public: null, secret: null};
              r5 = {signers: null, commitments: null, verifyingShares: null};
              r13 = {min: null, max: null};
              r14 = r3.signers;
              r14 = r14.min;
              r13.min = r14;
              r14 = r3.signers;
              r14 = r14.max;
              r13.max = r14;
              r5.signers = r13;
              r5.commitments = r12;
              r14 = H.globalValue("Object");
              r13 = r14.fromEntries;
              r15 = H.globalValue("Object");
              r12 = r15.entries;
              r16 = Reflect.apply(r12, r15, [r16]);
              r15 = r16.map;
              r12 = make31185(r10);
              r12 = Reflect.apply(r15, r16, [r12]);
              r12 = Reflect.apply(r13, r14, [r12]);
              r5.verifyingShares = r12;
              r9.public = r5;
              r5 = {identifier: null, signingShare: null};
              r13 = r1[40];
              r12 = r3.identifier;
              r12 = Reflect.apply(r13, r10, [r12]);
              r5.identifier = r12;
              r13 = r1[11];
              r12 = r13.toBytes;
              r11 = Reflect.apply(r12, r13, [r11]);
              r5.signingShare = r11;
              r9.secret = r5;
              r5 = r1[10];
              r1 = r9;
              if (!r5) { block = 1717; continue; }
              r1 = Reflect.apply(r5, r10, [r9]);
            case 1717:
              handler = -1;
              r5 = r7.length;
              r5 = r6 < r5;
              r6 = 0;
              if (!r5) { block = 1760; continue; }
            case 1731:
              handler = -1;
              r9 = r7[r6];
              r5 = r7[r6];
              r5 = r9 - r5;
              r7[r6] = r5;
              r6 = r6 + r8;
              r5 = r7.length;
              if (r6 < r5) { block = 1731; continue; }
            case 1760:
              handler = -1;
              r4 = delete r3[r4];
              r2 = delete r3[r2];
              r2 = "round2Cache";
              r2 = delete r3[r2];
              r2 = 3;
              r3.step = r2;
              return r1;
            case 1790:
              handler = -1;
              r3 = H.globalValue("Error");
              r2 = void 0;
              r30 = "wrong commitments length";
              r31 = r2;
              r1 = Reflect.construct(r3, [r30]);
              r1 = H.isObject(r1) ? r1 : r2;
              throw r1;
            case 1819:
              handler = -1;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r30 = "mismatch identifiers between rounds";
              r31 = r1;
              r0 = Reflect.construct(r2, [r30]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 1848:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r30 = "wrong length of round2 packages";
              r31 = r1;
              r0 = Reflect.construct(r2, [r30]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 1879:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r30 = "round2 package used in round3";
              r31 = r1;
              r0 = Reflect.construct(r2, [r30]);
              r0 = H.isObject(r0) ? r0 : r1;
              throw r0;
            case 1910:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r30 = "wrong length of round1 packages";
              r31 = r1;
              r0 = Reflect.construct(r2, [r30]);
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

  // F21524 · clean
  function make21524(env) {
    return H.capture(function clean(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r5 = arg1;
            r7 = r6[0];
            r6 = r6[1];
            r8 = r6[1];
            r3 = void 0;
            r8 = Reflect.apply(r7, r3, [r8]);
            r11 = r8.validateObject;
            r12 = "secret";
            r13 = {coefficients: "object", round1Cache: "object", round2Cache: "object", step: "number"};
            r14 = {identifier: "bigint", commitment: "object", signers: "object"};
            r16 = void 0;
            r15 = r5;
            r8 = Reflect.apply(r11, r16, [r15, r14, r13, r12]);
            r9 = r5.identifier;
            r8 = r5.identifier;
            r8 = r9 - r8;
            r5.identifier = r8;
            r6 = r6[1];
            r6 = Reflect.apply(r7, r3, [r6]);
            r7 = r6._getOwnOption;
            r6 = "coefficients";
            r7 = Reflect.apply(r7, r3, [r5, r6]);
            if (!r7) { block = 160; continue; }
            r6 = r7.length;
            r0 = 0;
            r4 = r0 < r6;
            r1 = 1;
            if (!r4) { block = 160; continue; }
          case 131:
            r8 = r7[r0];
            r6 = r7[r0];
            r6 = r8 - r6;
            r7[r0] = r6;
            r0 = r0 + r1;
            r6 = r7.length;
            if (r0 < r6) { block = 131; continue; }
          case 160:
            r6 = "round1Cache";
            r4 = delete r5[r6];
            r6 = "round2Cache";
            r4 = delete r5[r6];
            r1 = 3;
            r5.step = r1;
            return r3;
        }
      }
    }, env);
  }

  // F21525 · trustedDealer
  function make21525(env) {
    return H.capture(function trustedDealer(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r2 = arguments[3];
              r9 = void 0;
              if (!(r2 === r9)) { block = 35; continue; }
              r0 = env.p;
              r1 = r0[0];
              r0 = r0[1];
              r0 = r0[1];
              r0 = Reflect.apply(r1, r9, [r0]);
              r2 = r0.randomBytes;
            case 35:
              handler = -1;
              r8 = env;
              r6 = arg1;
              r4 = arg2;
              r0 = void 0;
              r5 = void 0;
              r1 = env.p;
              r3 = r1[2];
              r3 = Reflect.apply(r3, r9, [r6]);
              if (r4 === r9) { block = 154; continue; }
              r3 = r1[0];
              r1 = r1[1];
              r1 = r1[1];
              r1 = Reflect.apply(r3, r9, [r1]);
              r3 = r1.aarray;
              r1 = "identifiers";
              r1 = Reflect.apply(r3, r9, [r4, r1]);
              r3 = r4.length;
              r1 = r6.max;
              r10 = r4;
              if (r3 === r1) { block = 220; continue; }
              r1 = globalThis;
              r4 = H.globalValue("Error");
              r3 = r6.max;
              r1 = "identifiers should be array of ";
              r18 = r1 + r3;
              r3 = void 0;
              r19 = r3;
              r1 = Reflect.construct(r4, [r18]);
              r1 = H.isObject(r1) ? r1 : r3;
              throw r1;
            case 154:
              handler = -1;
              r7 = [];
              r1 = r6.max;
              r4 = 1;
              r1 = r4 <= r1;
              r3 = r4;
              r10 = r7;
              if (!r1) { block = 220; continue; }
            case 179:
              handler = -1;
              r11 = r7.push;
              r12 = r8[57];
              r1 = r12.fromNumber;
              r1 = Reflect.apply(r1, r12, [r3]);
              r1 = Reflect.apply(r11, r7, [r1]);
              r3 = r3 + r4;
              r1 = r6.max;
              r10 = r7;
              if (r3 <= r1) { block = 179; continue; }
            case 220:
              handler = -1;
              r3 = globalThis;
              r1 = H.globalValue("Map");
              r4 = void 0;
              r19 = r4;
              r1 = Reflect.construct(r1, []);
              r7 = H.isObject(r1) ? r1 : r4;
              r4 = r10;
              r1 = H.begin(r4);
            case 249:
              handler = -1;
              r11 = r4;
              step = H.next(r1); if (step) { r12 = step.value; } else { r1 = r12 = void 0; };
              r11 = r1;
              if (r11 === r9) { block = 350; continue; }
              handler = 343;
              r0 = r12;
              r11 = r8[41];
              r5 = Reflect.apply(r11, r9, [r12]);
              r11 = r7.has;
              r11 = Reflect.apply(r11, r7, [r12]);
              if (r11) { block = 307; continue; }
              r13 = r7.set;
              r12 = r0;
              r11 = r5;
              r11 = Reflect.apply(r13, r7, [r12, r11]);
              block = 249; continue;
            case 307:
              handler = 343;
              r4 = H.globalValue("Error");
              r3 = r0;
              r0 = "duplicated id=";
              r18 = r0 + r3;
              r3 = void 0;
              r19 = r3;
              r0 = Reflect.construct(r4, [r18]);
              r0 = H.isObject(r0) ? r0 : r3;
              throw r0;
            case 343:
              handler = -1;
              r0 = caught;
              H.close(r1, true);
              throw r0;
            case 350:
              handler = -1;
              r17 = arg3;
              r0 = r8[53];
              r19 = void 0;
              r18 = r6;
              r16 = void 0;
              r15 = r2;
              r5 = Reflect.apply(r0, r19, [r18, r17, r16, r15]);
              r2 = r5.commitment;
              r1 = r2.map;
              r0 = r8[30];
              r4 = Reflect.apply(r1, r2, [r0]);
              r1 = {};
              r3 = {};
              r0 = r10;
              r2 = H.begin(r0);
            case 401:
              handler = -1;
              r10 = r0;
              step = H.next(r2); if (step) { r11 = step.value; } else { r2 = r11 = void 0; };
              r10 = r2;
              if (r10 === r9) { block = 517; continue; }
              handler = 510;
              r13 = r8[50];
              r10 = r7.get;
              r12 = Reflect.apply(r10, r7, [r11]);
              r10 = r5.coefficients;
              r14 = Reflect.apply(r13, r9, [r12, r10]);
              r12 = r8[30];
              r10 = r8[0];
              r13 = r10.BASE;
              r10 = r13.multiply;
              r10 = Reflect.apply(r10, r13, [r14]);
              r10 = Reflect.apply(r12, r9, [r10]);
              r3[r11] = r10;
              r10 = {identifier: null, signingShare: null};
              r10.identifier = r11;
              r13 = r8[11];
              r12 = r13.toBytes;
              r12 = Reflect.apply(r12, r13, [r14]);
              r10.signingShare = r12;
              r1[r11] = r10;
              block = 401; continue;
            case 510:
              handler = -1;
              r0 = caught;
              H.close(r2, true);
              throw r0;
            case 517:
              handler = -1;
              r0 = {public: null, secretShares: null};
              r2 = {signers: null, commitments: null, verifyingShares: null};
              r5 = {min: null, max: null};
              r7 = r6.min;
              r5.min = r7;
              r6 = r6.max;
              r5.max = r6;
              r2.signers = r5;
              r2.commitments = r4;
              r2.verifyingShares = r3;
              r0.public = r2;
              r0.secretShares = r1;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21526 · validateSecret
  function make21526(env) {
    return H.capture(function validateSecret(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r10 = env;
      r4 = arg1;
      r5 = arg2;
      r2 = env.p;
      r9 = r2[0];
      r3 = r2[1];
      r6 = r3[1];
      r1 = void 0;
      r6 = Reflect.apply(r9, r1, [r6]);
      r11 = r6.validateObject;
      r14 = "secret";
      r15 = {};
      r16 = {identifier: "string", signingShare: "object"};
      r18 = void 0;
      r17 = r4;
      r6 = Reflect.apply(r11, r18, [r17, r16, r15, r14]);
      r6 = r3[1];
      r6 = Reflect.apply(r9, r1, [r6]);
      r12 = r6.abytes;
      r11 = r4.signingShare;
      r6 = r10[11];
      r8 = r6.BYTES;
      r7 = "secret.signingShare";
      r7 = Reflect.apply(r12, r1, [r11, r8, r7]);
      r7 = r3[1];
      r7 = Reflect.apply(r9, r1, [r7]);
      r12 = r7.validateObject;
      r14 = "pub";
      r15 = {};
      r16 = {signers: "object", commitments: "object", verifyingShares: "object"};
      r18 = void 0;
      r17 = r5;
      r7 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
      r7 = r2[2];
      r2 = r5.signers;
      if (!(typeof r7 === "function")) {
        r17 = "Trying to call a non-function";
        r7 = H.invalid(r17);
      }
      r7 = r3[1];
      r7 = Reflect.apply(r9, r1, [r7]);
      r12 = r7.validateObject;
      r14 = "pub.signers";
      r15 = {};
      r16 = {min: "number", max: "number"};
      r18 = void 0;
      r17 = r2;
      r7 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
      r7 = r3[1];
      r7 = Reflect.apply(r9, r1, [r7]);
      r11 = r7.anumber;
      r8 = r2.min;
      r7 = "pub.signers.min";
      r7 = Reflect.apply(r11, r1, [r8, r7]);
      r7 = r3[1];
      r7 = Reflect.apply(r9, r1, [r7]);
      r11 = r7.anumber;
      r8 = r2.max;
      r7 = "pub.signers.max";
      r7 = Reflect.apply(r11, r1, [r8, r7]);
      r7 = r2.min;
      r0 = 2;
      if (!(r7 < r0)) {
        r7 = r2.max;
        if (!(r7 < r0)) {
          r8 = r2.min;
          r7 = r2.max;
          if (!(r8 > r7)) {
            r7 = r3[1];
            r7 = Reflect.apply(r9, r1, [r7]);
            r11 = r7.aarray;
            r8 = r5.commitments;
            r7 = "pub.commitments";
            r7 = Reflect.apply(r11, r1, [r8, r7]);
            r8 = r10[41];
            r7 = r4.identifier;
            r13 = Reflect.apply(r8, r1, [r7]);
            r8 = r5.commitments;
            r7 = r8.map;
            r5 = r10[33];
            r8 = Reflect.apply(r7, r8, [r5]);
            r5 = r6.fromBytes;
            r4 = r4.signingShare;
            r6 = Reflect.apply(r5, r6, [r4]);
            r4 = r10[56];
            if (!(typeof r4 === "function")) {
              r17 = "Trying to call a non-function";
              r4 = H.invalid(r17);
            }
            r7 = r10[0];
            r5 = r7.BASE;
            r4 = r5.multiply;
            r5 = Reflect.apply(r4, r5, [r6]);
            r4 = r5.equals;
            r6 = r10[52];
            if (!(typeof r6 === "function")) {
              r17 = "Trying to call a non-function";
              r6 = H.invalid(r17);
            }
            r6 = r10[48];
            r12 = r6.monomial;
            r11 = r12.basis;
            r6 = r8.length;
            r6 = Reflect.apply(r11, r12, [r13, r6]);
            r10 = r10[49];
            if (!(typeof r10 === "function")) {
              r17 = "Trying to call a non-function";
              r10 = H.invalid(r17);
            }
            r3 = r3[2];
            r3 = Reflect.apply(r9, r1, [r3]);
            r3 = r3.mulAddUnsafe;
            r3 = Reflect.apply(r3, r1, [r7, r8, r6]);
            r3 = Reflect.apply(r4, r5, [r3]);
            if (!(r3)) {
              r3 = globalThis;
              r5 = H.globalValue("Error");
              r4 = void 0;
              r17 = "invalid secret share";
              r18 = r4;
              r3 = Reflect.construct(r5, [r17]);
              r3 = H.isObject(r3) ? r3 : r4;
              throw r3;
            }
            return r1;
          }
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("RangeError");
      r5 = r2.min;
      r3 = "Wrong signers info: min=";
      r5 = r3 + r5;
      r3 = r2.max;
      r2 = " max=";
      r2 = r5 + r2;
      r17 = r2 + r3;
      r3 = void 0;
      r18 = r3;
      r2 = Reflect.construct(r4, [r17]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21527 · commit
  function make21527(env) {
    return H.capture(function commit(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      r3 = arguments[1];
      r1 = void 0;
      if (!(!(r3 === r1))) {
        r4 = env.p;
        r5 = r4[0];
        r4 = r4[1];
        r4 = r4[1];
        r4 = Reflect.apply(r5, r1, [r4]);
        r3 = r4.randomBytes;
      }
      r8 = env;
      r6 = arg1;
      r12 = env.p;
      r5 = r12[0];
      r4 = r12[1];
      r4 = r4[1];
      r4 = Reflect.apply(r5, r1, [r4]);
      r9 = r4.validateObject;
      r16 = "secret";
      r17 = {};
      r18 = {identifier: "string", signingShare: "object"};
      r20 = void 0;
      r19 = r6;
      r4 = Reflect.apply(r9, r20, [r19, r18, r17, r16]);
      r5 = r12[0];
      r4 = r12[1];
      r4 = r4[1];
      r4 = Reflect.apply(r5, r1, [r4]);
      r9 = r4.abytes;
      r7 = r6.signingShare;
      r11 = r8[11];
      r5 = r11.BYTES;
      r4 = "secret.signingShare";
      r4 = Reflect.apply(r9, r1, [r7, r5, r4]);
      if (!(!(typeof r3 === "function"))) {
        r5 = r11.fromBytes;
        r4 = r6.signingShare;
        r14 = Reflect.apply(r5, r11, [r4]);
        r5 = r8[58];
        if (!(typeof r5 === "function")) {
          r19 = "Trying to call a non-function";
          r4 = H.invalid(r19);
        }
        r2 = r3 !== r1;
        r7 = r3;
        if (!(r2)) {
          r9 = r12[0];
          r4 = r12[1];
          r4 = r4[1];
          r4 = Reflect.apply(r9, r1, [r4]);
          r7 = r4.randomBytes;
        }
        r4 = r8[24];
        r10 = r12[0];
        r9 = r12[1];
        r9 = r9[1];
        r9 = Reflect.apply(r10, r1, [r9]);
        r10 = r9.concatBytes;
        r0 = 32;
        r9 = Reflect.apply(r7, r1, [r0]);
        r7 = r11.toBytes;
        r7 = Reflect.apply(r7, r11, [r14]);
        r13 = Reflect.apply(r10, r1, [r9, r7]);
        if (!(typeof r4 === "function")) {
          r19 = "Trying to call a non-function";
          r7 = H.invalid(r19);
        }
        r7 = r8[14];
        r9 = {DST: null};
        r10 = r8[17];
        r9.DST = r10;
        r9 = Reflect.apply(r7, r1, [r13, r9]);
        if (!(typeof r5 === "function")) {
          r19 = "Trying to call a non-function";
          r5 = H.invalid(r19);
        }
        r5 = r3;
        if (!(r2)) {
          r15 = r12[0];
          r13 = r12[1];
          r13 = r13[1];
          r13 = Reflect.apply(r15, r1, [r13]);
          r5 = r13.randomBytes;
        }
        r13 = r12[0];
        r12 = r12[1];
        r12 = r12[1];
        r12 = Reflect.apply(r13, r1, [r12]);
        r13 = r12.concatBytes;
        r12 = Reflect.apply(r5, r1, [r0]);
        r5 = r11.toBytes;
        r5 = Reflect.apply(r5, r11, [r14]);
        r5 = Reflect.apply(r13, r1, [r12, r5]);
        if (!(typeof r4 === "function")) {
          r19 = "Trying to call a non-function";
          r4 = H.invalid(r19);
        }
        r4 = {DST: null};
        r4.DST = r10;
        r5 = Reflect.apply(r7, r1, [r5, r4]);
        r7 = {hiding: null, binding: null};
        r4 = r11.toBytes;
        r4 = Reflect.apply(r4, r11, [r9]);
        r7.hiding = r4;
        r4 = r11.toBytes;
        r4 = Reflect.apply(r4, r11, [r5]);
        r7.binding = r4;
        r4 = {nonces: null, commitments: null};
        r4.nonces = r7;
        r5 = r8[37];
        r6 = r6.identifier;
        if (!(typeof r5 === "function")) {
          r19 = "Trying to call a non-function";
          r5 = H.invalid(r19);
        }
        r5 = {identifier: null, hiding: null, binding: null};
        r5.identifier = r6;
        r6 = r8[30];
        r8 = r8[0];
        r12 = r8.BASE;
        r10 = r12.multiply;
        r13 = r11.fromBytes;
        r9 = r7.hiding;
        r9 = Reflect.apply(r13, r11, [r9]);
        r10 = Reflect.apply(r10, r12, [r9]);
        if (!(typeof r6 === "function")) {
          r19 = "Trying to call a non-function";
          r9 = H.invalid(r19);
        }
        r9 = r10.toBytes;
        r9 = Reflect.apply(r9, r10, []);
        r5.hiding = r9;
        r9 = r8.BASE;
        r8 = r9.multiply;
        r10 = r11.fromBytes;
        r7 = r7.binding;
        r7 = Reflect.apply(r10, r11, [r7]);
        r7 = Reflect.apply(r8, r9, [r7]);
        if (!(typeof r6 === "function")) {
          r19 = "Trying to call a non-function";
          r6 = H.invalid(r19);
        }
        r6 = r7.toBytes;
        r6 = Reflect.apply(r6, r7, []);
        r5.binding = r6;
        r4.commitments = r5;
        return r4;
      }
      r4 = globalThis;
      r5 = H.globalValue("TypeError");
      r4 = void 0;
      r6 = "\"rng\" expected function, got type=";
      r3 = typeof r3;
      r19 = r6 + r3;
      r20 = r4;
      r3 = Reflect.construct(r5, [r19]);
      r3 = H.isObject(r3) ? r3 : r4;
      throw r3;
    }, env);
  }

  // F21528 · signShare
  function make21528(env) {
    return H.capture(function signShare(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, r31, r32, r33;
      r3 = env;
      r10 = H.scope(null);
      r15 = arg1;
      r10[0] = r15;
      r13 = arg2;
      r6 = env.p;
      r17 = r6[0];
      r8 = r6[1];
      r2 = r8[1];
      r1 = void 0;
      r2 = Reflect.apply(r17, r1, [r2]);
      r7 = r2.validateObject;
      r22 = "secret";
      r23 = {};
      r24 = {identifier: "string", signingShare: "object"};
      r26 = void 0;
      r25 = r15;
      r2 = Reflect.apply(r7, r26, [r25, r24, r23, r22]);
      r2 = r8[1];
      r2 = Reflect.apply(r17, r1, [r2]);
      r9 = r2.abytes;
      r5 = r15.signingShare;
      r7 = r3[11];
      r4 = r7.BYTES;
      r2 = "secret.signingShare";
      r2 = Reflect.apply(r9, r1, [r5, r4, r2]);
      r2 = r8[1];
      r2 = Reflect.apply(r17, r1, [r2]);
      r9 = r2.validateObject;
      r22 = "pub";
      r23 = {};
      r24 = {signers: "object", commitments: "object", verifyingShares: "object"};
      r26 = void 0;
      r25 = r13;
      r2 = Reflect.apply(r9, r26, [r25, r24, r23, r22]);
      r4 = r6[2];
      r2 = r13.signers;
      if (!(typeof r4 === "function")) {
        r25 = "Trying to call a non-function";
        r4 = H.invalid(r25);
      }
      r4 = r8[1];
      r4 = Reflect.apply(r17, r1, [r4]);
      r11 = r4.validateObject;
      r22 = "pub.signers";
      r23 = {};
      r24 = {min: "number", max: "number"};
      r26 = void 0;
      r25 = r2;
      r4 = Reflect.apply(r11, r26, [r25, r24, r23, r22]);
      r4 = r8[1];
      r4 = Reflect.apply(r17, r1, [r4]);
      r9 = r4.anumber;
      r5 = r2.min;
      r4 = "pub.signers.min";
      r4 = Reflect.apply(r9, r1, [r5, r4]);
      r4 = r8[1];
      r4 = Reflect.apply(r17, r1, [r4]);
      r9 = r4.anumber;
      r5 = r2.max;
      r4 = "pub.signers.max";
      r4 = Reflect.apply(r9, r1, [r5, r4]);
      r4 = r2.min;
      r0 = 2;
      if (!(r4 < r0)) {
        r4 = r2.max;
        if (!(r4 < r0)) {
          r5 = r2.min;
          r4 = r2.max;
          if (!(r5 > r4)) {
            r5 = arg3;
            r11 = arg4;
            r14 = arg5;
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r12 = r4.aarray;
            r9 = r13.commitments;
            r4 = "pub.commitments";
            r4 = Reflect.apply(r12, r1, [r9, r4]);
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r16 = r4.validateObject;
            r22 = "nonces";
            r23 = {};
            r24 = {hiding: "object", binding: "object"};
            r26 = void 0;
            r25 = r5;
            r4 = Reflect.apply(r16, r26, [r25, r24, r23, r22]);
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r16 = r4.abytes;
            r12 = r5.hiding;
            r9 = r7.BYTES;
            r4 = "nonces.hiding";
            r4 = Reflect.apply(r16, r1, [r12, r9, r4]);
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r16 = r4.abytes;
            r12 = r5.binding;
            r9 = r7.BYTES;
            r4 = "nonces.binding";
            r4 = Reflect.apply(r16, r1, [r12, r9, r4]);
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r9 = r4.aarray;
            r4 = "commitmentList";
            r4 = Reflect.apply(r9, r1, [r11, r4]);
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r9 = r4.copyBytes;
            r4 = r8[1];
            r4 = Reflect.apply(r17, r1, [r4]);
            r12 = r4.abytes;
            r4 = "msg";
            r4 = Reflect.apply(r12, r1, [r14, r1, r4]);
            r14 = Reflect.apply(r9, r1, [r4]);
            r12 = r6[3];
            r9 = r13.signers;
            r4 = r11.length;
            if (!(typeof r12 === "function")) {
              r25 = "Trying to call a non-function";
              r12 = H.invalid(r25);
            }
            r12 = r9.min;
            if (!(r4 < r12)) {
              r9 = r9.max;
              if (!(r4 > r9)) {
                r9 = r3[36];
                if (!(typeof r9 === "function")) {
                  r25 = "Trying to call a non-function";
                  r9 = H.invalid(r25);
                }
                r9 = r11.map;
                r6 = make31176(r6);
                r12 = Reflect.apply(r9, r11, [r6]);
                r9 = r7.fromBytes;
                r6 = r5.hiding;
                r11 = Reflect.apply(r9, r7, [r6]);
                r9 = r7.fromBytes;
                r6 = r5.binding;
                r6 = Reflect.apply(r9, r7, [r6]);
                r9 = r7.is0;
                r9 = Reflect.apply(r9, r7, [r11]);
                if (!(r9)) {
                  r9 = r7.is0;
                  r9 = Reflect.apply(r9, r7, [r6]);
                  if (!(r9)) {
                    r9 = r15.identifier;
                    r9 = r3[30];
                    r16 = r3[0];
                    r19 = r16.BASE;
                    r18 = r19.multiply;
                    r19 = Reflect.apply(r18, r19, [r11]);
                    if (!(typeof r9 === "function")) {
                      r25 = "Trying to call a non-function";
                      r18 = H.invalid(r25);
                    }
                    r18 = r19.toBytes;
                    r20 = Reflect.apply(r18, r19, []);
                    r18 = r16.BASE;
                    r16 = r18.multiply;
                    r16 = Reflect.apply(r16, r18, [r6]);
                    if (!(typeof r9 === "function")) {
                      r25 = "Trying to call a non-function";
                      r9 = H.invalid(r25);
                    }
                    r9 = r16.toBytes;
                    r16 = Reflect.apply(r9, r16, []);
                    r18 = r12.find;
                    r9 = make31186(r10);
                    r9 = Reflect.apply(r18, r12, [r9]);
                    if (!(r9)) {
                      r18 = globalThis;
                      r21 = H.globalValue("Error");
                      r19 = void 0;
                      r25 = "missing signer commitment";
                      r26 = r19;
                      r18 = Reflect.construct(r21, [r25]);
                      r18 = H.isObject(r18) ? r18 : r19;
                      throw r18;
                    }
                    r18 = r8[1];
                    r18 = Reflect.apply(r17, r1, [r18]);
                    r19 = r18.bytesToHex;
                    r18 = r9.hiding;
                    r19 = Reflect.apply(r19, r1, [r18]);
                    r18 = r8[1];
                    r18 = Reflect.apply(r17, r1, [r18]);
                    r18 = r18.bytesToHex;
                    r18 = Reflect.apply(r18, r1, [r20]);
                    if (!(!(r19 === r18))) {
                      r18 = r8[1];
                      r18 = Reflect.apply(r17, r1, [r18]);
                      r18 = r18.bytesToHex;
                      r9 = r9.binding;
                      r9 = Reflect.apply(r18, r1, [r9]);
                      r8 = r8[1];
                      r8 = Reflect.apply(r17, r1, [r8]);
                      r8 = r8.bytesToHex;
                      r8 = Reflect.apply(r8, r1, [r16]);
                      if (!(!(r9 === r8))) {
                        r9 = r3[7];
                        r8 = r15;
                        if (r9) {
                          r9 = Reflect.apply(r9, r1, [r15, r13]);
                          r10[0] = r9;
                          r8 = r9;
                        }
                        r10 = r3[8];
                        r9 = r13;
                        if (r10) {
                          r9 = Reflect.apply(r10, r1, [r13]);
                        }
                        r13 = r7.fromBytes;
                        r10 = r8.signingShare;
                        r13 = Reflect.apply(r13, r7, [r10]);
                        r10 = r3[60];
                        r9 = r9.commitments;
                        r25 = r9[0];
                        r22 = r8.identifier;
                        r26 = void 0;
                        r24 = r12;
                        r23 = r14;
                        r9 = Reflect.apply(r10, r26, [r25, r24, r23, r22]);
                        r12 = r9.lambda;
                        r10 = r9.challenge;
                        r8 = r9.bindingFactor;
                        r14 = r9.groupCommitment;
                        r9 = r3[6];
                        r3 = r5;
                        if (r9) {
                          r3 = Reflect.apply(r9, r1, [r14, r5]);
                        }
                        if (r9) {
                          r15 = r7.fromBytes;
                          r14 = r3.hiding;
                          r11 = Reflect.apply(r15, r7, [r14]);
                        }
                        if (r9) {
                          r9 = r7.fromBytes;
                          r3 = r3.binding;
                          r6 = Reflect.apply(r9, r7, [r3]);
                        }
                        r9 = r7.mul;
                        r3 = r7.mul;
                        r3 = Reflect.apply(r3, r7, [r12, r13]);
                        r9 = Reflect.apply(r9, r7, [r3, r10]);
                        r3 = r7.mul;
                        r10 = Reflect.apply(r3, r7, [r6, r8]);
                        r6 = r7.toBytes;
                        r8 = r7.add;
                        r3 = r7.add;
                        r3 = Reflect.apply(r3, r7, [r11, r10]);
                        r3 = Reflect.apply(r8, r7, [r3, r9]);
                        r3 = Reflect.apply(r6, r7, [r3]);
                        r7 = r5.hiding;
                        r6 = r7.fill;
                        r0 = 0;
                        r6 = Reflect.apply(r6, r7, [r0]);
                        r6 = r5.binding;
                        r5 = r6.fill;
                        r5 = Reflect.apply(r5, r6, [r0]);
                        return r3;
                      }
                    }
                    r3 = globalThis;
                    r6 = H.globalValue("Error");
                    r5 = void 0;
                    r25 = "incorrect signer commitment";
                    r26 = r5;
                    r3 = Reflect.construct(r6, [r25]);
                    r3 = H.isObject(r3) ? r3 : r5;
                    throw r3;
                  }
                }
                r3 = globalThis;
                r6 = H.globalValue("Error");
                r5 = void 0;
                r25 = "signing nonces already used";
                r26 = r5;
                r3 = Reflect.construct(r6, [r25]);
                r3 = H.isObject(r3) ? r3 : r5;
                throw r3;
              }
            }
            r3 = globalThis;
            r5 = H.globalValue("Error");
            r3 = "Wrong number of commitments=";
            r25 = r3 + r4;
            r4 = void 0;
            r26 = r4;
            r3 = Reflect.construct(r5, [r25]);
            r3 = H.isObject(r3) ? r3 : r4;
            throw r3;
          }
        }
      }
      r3 = globalThis;
      r4 = H.globalValue("RangeError");
      r5 = r2.min;
      r3 = "Wrong signers info: min=";
      r5 = r3 + r5;
      r3 = r2.max;
      r2 = " max=";
      r2 = r5 + r2;
      r25 = r2 + r3;
      r3 = void 0;
      r26 = r3;
      r2 = Reflect.construct(r4, [r25]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F21529 · verifyShare
  function make21529(env) {
    return H.capture(function verifyShare(arg1, arg2, arg3, arg4, arg5) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r0 = env;
              r2 = H.scope(null);
              r5 = arg1;
              r10 = arg2;
              r8 = arg4;
              r2[0] = r8;
              r4 = env.p;
              r3 = r4[0];
              r1 = r4[1];
              r6 = r1[1];
              r9 = void 0;
              r6 = Reflect.apply(r3, r9, [r6]);
              r12 = r6.validateObject;
              r14 = "pub";
              r15 = {};
              r16 = {signers: "object", commitments: "object", verifyingShares: "object"};
              r18 = void 0;
              r17 = r5;
              r6 = Reflect.apply(r12, r18, [r17, r16, r15, r14]);
              r7 = r4[2];
              r6 = r5.signers;
              r4 = "pub.signers";
              r4 = Reflect.apply(r7, r9, [r6, r4]);
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r7 = r4.aarray;
              r6 = r5.commitments;
              r4 = "pub.commitments";
              r4 = Reflect.apply(r7, r9, [r6, r4]);
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r6 = r4.aarray;
              r4 = "commitmentList";
              r4 = Reflect.apply(r6, r9, [r10, r4]);
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r6 = r4.copyBytes;
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r11 = r4.abytes;
              r7 = "msg";
              r4 = arg3;
              r4 = Reflect.apply(r11, r9, [r4, r9, r7]);
              r7 = Reflect.apply(r6, r9, [r4]);
              r4 = r0[41];
              r4 = Reflect.apply(r4, r9, [r8]);
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r6 = r4.copyBytes;
              r4 = r1[1];
              r4 = Reflect.apply(r3, r9, [r4]);
              r13 = r4.abytes;
              r4 = r0[11];
              r12 = r4.BYTES;
              r11 = "sigShare";
              r4 = arg5;
              r4 = Reflect.apply(r13, r9, [r4, r12, r11]);
              r4 = Reflect.apply(r6, r9, [r4]);
              r6 = r0[36];
              r6 = Reflect.apply(r6, r9, [r10]);
              r10 = r6.find;
              r2 = make31187(r2);
              r2 = Reflect.apply(r10, r6, [r2]);
              r10 = globalThis;
              if (r2) { block = 336; continue; }
              r13 = H.globalValue("Error");
              r12 = void 0;
              r17 = "cannot find identifier commitment";
              r18 = r12;
              r11 = Reflect.construct(r13, [r17]);
              r11 = H.isObject(r11) ? r11 : r12;
              throw r11;
            case 336:
              handler = -1;
              r11 = H.globalValue("Object");
              r11 = r11.prototype;
              r13 = r11.hasOwnProperty;
              r11 = r13.call;
              r12 = r5.verifyingShares;
              if (r11 === Function.prototype.call) { block = 376; continue; }
              r11 = Reflect.apply(r11, r13, [r12, r8]);
              block = 381; continue;
            case 376:
              handler = -1;
              r11 = Reflect.apply(r13, r12, [r8]);
            case 381:
              handler = -1;
              if (r11) { block = 413; continue; }
              r12 = H.globalValue("Error");
              r11 = void 0;
              r17 = "cannot find identifier verifying share";
              r18 = r11;
              r10 = Reflect.construct(r12, [r17]);
              r10 = H.isObject(r10) ? r10 : r11;
              throw r10;
            case 413:
              handler = -1;
              r10 = r1[1];
              r10 = Reflect.apply(r3, r9, [r10]);
              r13 = r10.abytes;
              r10 = r5.verifyingShares;
              r12 = r10[r8];
              r11 = r0[31];
              r10 = "verifyingShare";
              r10 = Reflect.apply(r13, r9, [r12, r11, r10]);
              r10 = r1[1];
              r10 = Reflect.apply(r3, r9, [r10]);
              r13 = r10.abytes;
              r12 = r2.hiding;
              r10 = "hiding";
              r10 = Reflect.apply(r13, r9, [r12, r11, r10]);
              r1 = r1[1];
              r1 = Reflect.apply(r3, r9, [r1]);
              r10 = r1.abytes;
              r3 = r2.binding;
              r1 = "binding";
              r1 = Reflect.apply(r10, r9, [r3, r11, r1]);
              handler = 831;
              r1 = r5.verifyingShares;
              r1 = r1[r8];
              r10 = [];
              r10[0] = r1;
              r1 = r2.hiding;
              r10[1] = r1;
              r1 = r2.binding;
              r10[2] = r1;
              r1 = r10;
              r3 = H.begin(r1);
            case 563:
              handler = 831;
              r10 = r1;
              step = H.next(r3); if (step) { r11 = step.value; } else { r3 = r11 = void 0; };
              r10 = r3;
              if (r10 === r9) { block = 595; continue; }
              handler = 588;
              r10 = r0[33];
              r10 = Reflect.apply(r10, r9, [r11]);
              block = 563; continue;
            case 588:
              handler = 831;
              r1 = caught;
              H.close(r3, true);
              throw r1;
            case 595:
              handler = -1;
              r3 = r0[8];
              r1 = r5;
              if (!r3) { block = 610; continue; }
              r1 = Reflect.apply(r3, r9, [r5]);
            case 610:
              handler = -1;
              r10 = r0[33];
              r3 = r1.verifyingShares;
              r3 = r3[r8];
              r5 = Reflect.apply(r10, r9, [r3]);
              r3 = r2.hiding;
              r3 = Reflect.apply(r10, r9, [r3]);
              r2 = r2.binding;
              r11 = Reflect.apply(r10, r9, [r2]);
              r2 = r0[35];
              r4 = Reflect.apply(r2, r9, [r4]);
              if (r4 === r9) { block = 827; continue; }
              r2 = r0[60];
              r1 = r1.commitments;
              r17 = r1[0];
              r18 = void 0;
              r16 = r6;
              r15 = r7;
              r14 = r8;
              r1 = Reflect.apply(r2, r18, [r17, r16, r15, r14]);
              r8 = r1.lambda;
              r7 = r1.challenge;
              r10 = r1.bindingFactor;
              r6 = r1.groupCommitment;
              r2 = r3.add;
              r1 = r11.multiplyUnsafe;
              r1 = Reflect.apply(r1, r11, [r10]);
              r2 = Reflect.apply(r2, r3, [r1]);
              r1 = r0[9];
              r3 = r2;
              if (!r1) { block = 757; continue; }
              r3 = Reflect.apply(r1, r9, [r6, r2]);
            case 757:
              handler = -1;
              r1 = r0[0];
              r2 = r1.BASE;
              r1 = r2.multiplyUnsafe;
              r2 = Reflect.apply(r1, r2, [r4]);
              r1 = r3.add;
              r4 = r5.multiplyUnsafe;
              r6 = r0[11];
              r0 = r6.mul;
              r0 = Reflect.apply(r0, r6, [r7, r8]);
              r0 = Reflect.apply(r4, r5, [r0]);
              r1 = Reflect.apply(r1, r3, [r0]);
              r0 = r2.equals;
              r0 = Reflect.apply(r0, r2, [r1]);
              return r0;
            case 827:
              handler = -1;
              r0 = false;
              return r0;
            case 831:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21530 · aggregate
  function make21530(env) {
    return H.capture(function aggregate(arg1, arg2, arg3, arg4) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var r28, r29, r30, step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r5 = env;
              r0 = env.p;
              r1 = H.scope(r0);
              r3 = H.thisArg(this);
              r1[6] = r3;
              r8 = arg1;
              r7 = arg2;
              r1[1] = r7;
              r15 = arg3;
              r1[2] = r15;
              r13 = arg4;
              r1[3] = r13;
              r3 = void 0;
              r16 = void 0;
              r14 = void 0;
              r2 = void 0;
              r12 = void 0;
              r6 = r0[0];
              r4 = r0[1];
              r9 = r4[1];
              r9 = Reflect.apply(r6, r3, [r9]);
              r17 = r9.validateObject;
              r19 = "pub";
              r20 = {};
              r21 = {signers: "object", commitments: "object", verifyingShares: "object"};
              r23 = void 0;
              r22 = r8;
              r9 = Reflect.apply(r17, r23, [r22, r21, r20, r19]);
              r11 = r0[2];
              r10 = r8.signers;
              r9 = "pub.signers";
              r9 = Reflect.apply(r11, r3, [r10, r9]);
              r9 = r4[1];
              r9 = Reflect.apply(r6, r3, [r9]);
              r11 = r9.aarray;
              r10 = r8.commitments;
              r9 = "pub.commitments";
              r9 = Reflect.apply(r11, r3, [r10, r9]);
              r9 = r4[1];
              r9 = Reflect.apply(r6, r3, [r9]);
              r10 = r9.aarray;
              r9 = "commitmentList";
              r9 = Reflect.apply(r10, r3, [r7, r9]);
              r9 = r4[1];
              r9 = Reflect.apply(r6, r3, [r9]);
              r10 = r9.copyBytes;
              r9 = r4[1];
              r9 = Reflect.apply(r6, r3, [r9]);
              r11 = r9.abytes;
              r9 = "msg";
              r9 = Reflect.apply(r11, r3, [r15, r3, r9]);
              r11 = Reflect.apply(r10, r3, [r9]);
              r1[2] = r11;
              r4 = r4[1];
              r4 = Reflect.apply(r6, r3, [r4]);
              r10 = r4.validateObject;
              r19 = "sigShares";
              r20 = {};
              r21 = {};
              r23 = void 0;
              r22 = r13;
              r4 = Reflect.apply(r10, r23, [r22, r21, r20, r19]);
              r1[4] = r8;
              r4 = r5[8];
              r6 = r8;
              if (!r4) { block = 288; continue; }
              r6 = Reflect.apply(r4, r3, [r8]);
            case 288:
              handler = 900;
              r9 = r0[3];
              r8 = r6.signers;
              r4 = r7.length;
              r4 = Reflect.apply(r9, r3, [r8, r4]);
              handler = -1;
              r4 = r5[36];
              r7 = Reflect.apply(r4, r3, [r7]);
              r1[1] = r7;
              r8 = r7.map;
              r4 = make31188(r3);
              r4 = Reflect.apply(r8, r7, [r4]);
              r10 = globalThis;
              r8 = H.globalValue("Set");
              r9 = void 0;
              r23 = r9;
              r8 = Reflect.construct(r8, []);
              r15 = H.isObject(r8) ? r8 : r9;
              r8 = r4;
              r9 = H.begin(r8);
            case 366:
              handler = -1;
              r17 = r8;
              step = H.next(r9); if (step) { r18 = step.value; } else { r9 = r18 = void 0; };
              r17 = r9;
              if (r17 === r3) { block = 444; continue; }
              handler = 437;
              r16 = r18;
              r17 = r15.has;
              r17 = Reflect.apply(r17, r15, [r18]);
              if (r17) { block = 411; continue; }
              r18 = r15.add;
              r17 = r16;
              r17 = Reflect.apply(r18, r15, [r17]);
              block = 366; continue;
            case 411:
              handler = 437;
              r16 = r0[4];
              r8 = void 0;
              r22 = "aggregation failed";
              r21 = [];
              r23 = void 0;
              r8 = Reflect.construct(r16, [r22, r21]);
              throw r8;
            case 437:
              handler = -1;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 444:
              handler = -1;
              r9 = r4.length;
              r15 = H.globalValue("Object");
              r8 = r15.keys;
              r8 = Reflect.apply(r8, r15, [r13]);
              r8 = r8.length;
              if (!(r9 === r8)) { block = 874; continue; }
              r8 = r4;
              r9 = H.begin(r8);
            case 483:
              handler = -1;
              r15 = r8;
              step = H.next(r9); if (step) { r17 = step.value; } else { r9 = r17 = void 0; };
              r15 = r9;
              if (r15 === r3) { block = 634; continue; }
              handler = 627;
              r14 = r17;
              r15 = H.globalValue("Object");
              r15 = r15.prototype;
              r16 = r15.hasOwnProperty;
              r15 = r16.call;
              if (r15 === Function.prototype.call) { block = 537; continue; }
              r15 = Reflect.apply(r15, r16, [r13, r17]);
              block = 542; continue;
            case 537:
              handler = 627;
              r15 = Reflect.apply(r16, r13, [r17]);
            case 542:
              handler = 627;
              if (!r15) { block = 596; continue; }
              r15 = H.globalValue("Object");
              r15 = r15.prototype;
              r18 = r15.hasOwnProperty;
              r15 = r18.call;
              r17 = r6.verifyingShares;
              r16 = r14;
              if (r15 === Function.prototype.call) { block = 588; continue; }
              r15 = Reflect.apply(r15, r18, [r17, r16]);
              block = 593; continue;
            case 588:
              handler = 627;
              r15 = Reflect.apply(r18, r17, [r16]);
            case 593:
              handler = 627;
              if (r15) { block = 622; continue; }
            case 596:
              handler = 627;
              r17 = r0[4];
              r15 = void 0;
              r22 = "aggregation failed";
              r21 = [];
              r23 = void 0;
              r15 = Reflect.construct(r17, [r22, r21]);
              throw r15;
            case 622:
              handler = 627;
              block = 483; continue;
            case 627:
              handler = -1;
              r8 = caught;
              H.close(r9, true);
              throw r8;
            case 634:
              handler = -1;
              r9 = r4.map;
              r8 = make31189(r1);
              r10 = Reflect.apply(r9, r4, [r8]);
              r1[5] = r10;
              r9 = r10.map;
              r8 = r5[35];
              r8 = Reflect.apply(r9, r10, [r8]);
              r1[0] = r8;
              r9 = r5[33];
              r6 = r6.commitments;
              r6 = r6[0];
              r10 = Reflect.apply(r9, r3, [r6]);
              r6 = r5[59];
              r6 = Reflect.apply(r6, r3, [r10, r7, r11]);
              r7 = r6.groupCommitment;
              r6 = r5[11];
              r2 = r6.ZERO;
              r6 = r8;
              r9 = H.begin(r6);
            case 723:
              handler = -1;
              r13 = r6;
              step = H.next(r9); if (step) { r13 = step.value; } else { r9 = r13 = void 0; };
              r14 = r9;
              if (r14 === r3) { block = 774; continue; }
              handler = 767;
              r12 = r13;
              if (r13 === r3) { block = 765; continue; }
              r16 = r5[11];
              r15 = r16.add;
              r14 = r2;
              r13 = r12;
              r2 = Reflect.apply(r15, r16, [r14, r13]);
            case 765:
              handler = 767;
              block = 723; continue;
            case 767:
              handler = -1;
              r6 = caught;
              H.close(r9, true);
              throw r6;
            case 774:
              handler = -1;
              r6 = r8.includes;
              r6 = Reflect.apply(r6, r8, [r3]);
              if (r6) { block = 837; continue; }
              r9 = r5[55];
              r8 = r9.verify;
              r20 = r2;
              r23 = r9;
              r22 = r11;
              r21 = r7;
              r19 = r10;
              r6 = Reflect.apply(r8, r23, [r22, r21, r20, r19]);
              if (!r6) { block = 837; continue; }
              r6 = r5[45];
              r5 = r6.encode;
              r2 = Reflect.apply(r5, r6, [r7, r2]);
              return r2;
            case 837:
              handler = -1;
              r2 = r4.filter;
              r1 = make31190(r1);
              r21 = Reflect.apply(r2, r4, [r1]);
              r2 = r0[4];
              r1 = void 0;
              r22 = "aggregation failed";
              r23 = void 0;
              r1 = Reflect.construct(r2, [r22, r21]);
              throw r1;
            case 874:
              handler = -1;
              r4 = r0[4];
              r1 = void 0;
              r22 = "aggregation failed";
              r21 = [];
              r23 = void 0;
              r1 = Reflect.construct(r4, [r22, r21]);
              throw r1;
            case 900:
              handler = -1;
              r1 = caught;
              r2 = r0[4];
              r0 = void 0;
              r22 = "aggregation failed";
              r21 = [];
              r23 = void 0;
              r0 = Reflect.construct(r2, [r22, r21]);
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

  // F21531 · sign
  function make21531(env) {
    return H.capture(function sign(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, step;
      r3 = env;
      r6 = r3[11];
      r5 = r6.fromBytes;
      r4 = arg2;
      r5 = Reflect.apply(r5, r6, [r4]);
      r4 = r3[3];
      r7 = r5;
      if (r4) {
        r0 = void 0;
        r7 = Reflect.apply(r4, r0, [r5]);
      }
      r6 = arg1;
      r5 = r3[55];
      r4 = r5.sign;
      r5 = Reflect.apply(r4, r5, [r6, r7]);
      r7 = r5;
      r4 = H.begin(r7);
      r5 = r7;
      step = H.next(r4); if (step) { r5 = step.value; } else { r4 = r5 = void 0; };
      r6 = r4;
      r1 = void 0;
      r0 = r6 === r1;
      r6 = void 0;
      if (!(r0)) {
        r6 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r4); if (step) { r7 = step.value; } else { r4 = r7 = void 0; };
        r8 = r4;
        r2 = r8 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r7;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r4, false);
      }
      r4 = r3[45];
      r3 = r4.encode;
      r3 = Reflect.apply(r3, r4, [r6, r5]);
      return r3;
    }, env);
  }

  // F21532 · verify
  function make21532(env) {
    return H.capture(function verify(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r3 = env;
              r7 = void 0;
              r0 = void 0;
              r2 = void 0;
              r1 = void 0;
              r4 = env.p;
              r11 = r4[0];
              r9 = r4[1];
              r4 = r9[1];
              r4 = Reflect.apply(r11, r7, [r4]);
              r8 = r4.abytes;
              r4 = r3[2];
              r6 = void 0;
              if (r4) { block = 50; continue; }
              r6 = r3[31];
            case 50:
              handler = -1;
              r10 = arg3;
              r5 = "publicKey";
              r5 = Reflect.apply(r8, r7, [r10, r6, r5]);
              r8 = void 0;
              if (!r4) { block = 74; continue; }
              r8 = Reflect.apply(r4, r7, [r10]);
            case 74:
              handler = -1;
              r12 = arg1;
              r4 = r9[1];
              r4 = Reflect.apply(r11, r7, [r4]);
              r4 = r4.abytes;
              r14 = "sig";
              r4 = Reflect.apply(r4, r7, [r12, r7, r14]);
              r5 = r3[12];
              r6 = r12;
              if (!r5) { block = 124; continue; }
              r4 = r5.decode;
              r6 = Reflect.apply(r4, r5, [r12]);
            case 124:
              handler = -1;
              r5 = arg2;
              r4 = r9[1];
              r4 = Reflect.apply(r11, r7, [r4]);
              r13 = r4.abytes;
              r15 = r3[31];
              r4 = r3[11];
              r12 = r4.BYTES;
              r12 = r15 + r12;
              r12 = Reflect.apply(r13, r7, [r6, r12, r14]);
              r9 = r9[1];
              r9 = Reflect.apply(r11, r7, [r9]);
              r11 = r9.abytes;
              r9 = "msg";
              r9 = Reflect.apply(r11, r7, [r5, r7, r9]);
              r9 = r6;
              handler = 317;
              if (r8) { block = 210; continue; }
              r6 = r3[33];
              r6 = Reflect.apply(r6, r7, [r10]);
              block = 222; continue;
            case 210:
              handler = 317;
              r10 = r3[32];
              r10 = Reflect.apply(r10, r7, [r8]);
              r6 = r8;
            case 222:
              handler = 317;
              r0 = r6;
              r8 = r3[33];
              r11 = r9.subarray;
              r6 = r4.BYTES;
              r10 = -r6;
              r6 = 0;
              r6 = Reflect.apply(r11, r9, [r6, r10]);
              r2 = Reflect.apply(r8, r7, [r6]);
              r6 = r3[34];
              r8 = r9.subarray;
              r4 = r4.BYTES;
              r4 = -r4;
              r4 = Reflect.apply(r8, r9, [r4]);
              r1 = Reflect.apply(r6, r7, [r4]);
              handler = -1;
              r4 = r3[55];
              r3 = r4.verify;
              r18 = r2;
              r17 = r1;
              r16 = r0;
              r20 = r4;
              r19 = r5;
              r0 = Reflect.apply(r3, r20, [r19, r18, r17, r16]);
              return r0;
            case 317:
              handler = -1;
              r0 = caught;
              r0 = false;
              return r0;
          }
        } catch (error) {
          if (handler < 0) throw error;
          caught = error;
          block = handler;
        }
      }
    }, env);
  }

  // F21533 · combineSecret
  function make21533(env) {
    return H.capture(function combineSecret(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26, r27;
      var step;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r1 = env;
              r13 = arg1;
              r3 = arg2;
              r5 = void 0;
              r12 = void 0;
              r11 = void 0;
              r2 = void 0;
              r0 = void 0;
              r7 = void 0;
              r6 = void 0;
              r4 = env.p;
              r9 = r4[0];
              r8 = r4[1];
              r8 = r8[1];
              r8 = Reflect.apply(r9, r5, [r8]);
              r9 = r8.aarray;
              r8 = "shares";
              r8 = Reflect.apply(r9, r5, [r13, r8]);
              r4 = r4[2];
              r4 = Reflect.apply(r4, r5, [r3]);
              r8 = r13.length;
              r4 = r3.min;
              if (r8 < r4) { block = 499; continue; }
              r4 = r13.length;
              r3 = r3.max;
              if (r4 > r3) { block = 499; continue; }
              r8 = [];
              r4 = globalThis;
              r3 = H.globalValue("Set");
              r9 = void 0;
              r20 = r9;
              r3 = Reflect.construct(r3, []);
              r10 = H.isObject(r3) ? r3 : r9;
              r9 = r13;
              r3 = H.begin(r9);
            case 137:
              handler = -1;
              r13 = r9;
              step = H.next(r3); if (step) { r13 = step.value; } else { r3 = r13 = void 0; };
              r14 = r3;
              if (r14 === r5) { block = 307; continue; }
              handler = 300;
              r12 = r13;
              r14 = r1[41];
              r13 = r13.identifier;
              r14 = Reflect.apply(r14, r5, [r13]);
              r11 = r14;
              r13 = r1[40];
              r14 = Reflect.apply(r13, r5, [r14]);
              r2 = r14;
              r13 = r10.has;
              r13 = Reflect.apply(r13, r10, [r14]);
              if (r13) { block = 264; continue; }
              r14 = r10.add;
              r13 = r2;
              r13 = Reflect.apply(r14, r10, [r13]);
              r14 = r8.push;
              r15 = r11;
              r13 = [];
              r13[0] = r15;
              r17 = r1[11];
              r16 = r17.fromBytes;
              r15 = r12;
              r15 = r15.signingShare;
              r15 = Reflect.apply(r16, r17, [r15]);
              r13[1] = r15;
              r13 = Reflect.apply(r14, r8, [r13]);
              block = 137; continue;
            case 264:
              handler = 300;
              r9 = H.globalValue("Error");
              r4 = r2;
              r2 = "duplicated id=";
              r19 = r2 + r4;
              r4 = void 0;
              r20 = r4;
              r2 = Reflect.construct(r9, [r19]);
              r2 = H.isObject(r2) ? r2 : r4;
              throw r2;
            case 300:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 307:
              handler = -1;
              r3 = r8.map;
              r2 = make31191(r5);
              r4 = Reflect.apply(r3, r8, [r2]);
              r2 = r1[11];
              r0 = r2.ZERO;
              r2 = r8;
              r3 = H.begin(r2);
            case 338:
              handler = -1;
              r8 = r2;
              step = H.next(r3); if (step) { r9 = step.value; } else { r3 = r9 = void 0; };
              r8 = r3;
              if (r8 === r5) { block = 482; continue; }
              handler = 475;
              r11 = r9;
              r8 = H.begin(r11);
              r9 = r11;
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r9 = r8;
              r9 = r9 === r5;
              r10 = void 0;
              if (r9) { block = 383; continue; }
              r10 = r12;
            case 383:
              handler = 475;
              r7 = r10;
              r10 = void 0;
              if (r9) { block = 416; continue; }
              step = H.next(r8); if (step) { r12 = step.value; } else { r8 = r12 = void 0; };
              r11 = r8;
              r11 = r11 === r5;
              r10 = void 0;
              r9 = r11;
              if (r11) { block = 416; continue; }
              r10 = r12;
              r9 = r11;
            case 416:
              handler = 475;
              r6 = r10;
              if (r9) { block = 425; continue; }
              H.close(r8, false);
            case 425:
              handler = 475;
              r11 = r1[11];
              r10 = r11.add;
              r9 = r0;
              r13 = r11.mul;
              r12 = r6;
              r14 = r1[51];
              r8 = r7;
              r8 = Reflect.apply(r14, r5, [r4, r8]);
              r8 = Reflect.apply(r13, r11, [r12, r8]);
              r0 = Reflect.apply(r10, r11, [r9, r8]);
              block = 338; continue;
            case 475:
              handler = -1;
              r2 = caught;
              H.close(r3, true);
              throw r2;
            case 482:
              handler = -1;
              r2 = r1[11];
              r1 = r2.toBytes;
              r0 = Reflect.apply(r1, r2, [r0]);
              return r0;
            case 499:
              handler = -1;
              r0 = globalThis;
              r2 = H.globalValue("Error");
              r1 = void 0;
              r19 = "wrong secret shares array";
              r20 = r1;
              r0 = Reflect.construct(r2, [r19]);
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

  // F21534 · randomScalar
  function make21534(env) {
    return H.capture(function randomScalar() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r5 = arguments[0];
      r0 = void 0;
      if (!(!(r5 === r0))) {
        r1 = env.p;
        r2 = r1[0];
        r1 = r1[1];
        r1 = r1[1];
        r1 = Reflect.apply(r2, r0, [r1]);
        r5 = r1.randomBytes;
      }
      r4 = env;
      r3 = r4[11];
      r2 = r3.toBytes;
      r1 = r4[46];
      if (!(typeof r1 === "function")) {
        r7 = "Trying to call a non-function";
        r1 = H.invalid(r7);
      }
      if (!(!(r5 === r0))) {
        r1 = env.p;
        r6 = r1[0];
        r1 = r1[1];
        r1 = r1[1];
        r1 = Reflect.apply(r6, r0, [r1]);
        r5 = r1.randomBytes;
      }
      r1 = r4[29];
      r6 = Reflect.apply(r1, r0, [r5]);
      r5 = r4[3];
      r1 = r6;
      if (r5) {
        r1 = Reflect.apply(r5, r0, [r6]);
      }
      r4 = r4[0];
      r5 = r4.BASE;
      r4 = r5.multiply;
      r4 = Reflect.apply(r4, r5, [r1]);
      r1 = Reflect.apply(r2, r3, [r1]);
      return r1;
    }, env);
  }

  // F21535 · generateSecretPolynomial
  function make21535(env) {
    return H.capture(function generateSecretPolynomial(arg1, arg2, arg3, arg4) {
      const value = env[53];
      const value2 = value(arg1, arg2, arg3, arg4);
      const value3 = {};
      H.spread(value3, value2);
      const get_commitment = value2.commitment;
      const get_map = get_commitment.map;
      const value4 = env[30];
      const value5 = Reflect.apply(get_map, get_commitment, [value4]);
      H.own(value3, "commitment", value5);
      return value3;
    }, env);
  }

  // F31176
  function make31176(env) {
    return H.capture(function fn31176(arg1) {
      const get_identifier = arg1.identifier;
      const get_hiding = arg1.hiding;
      const get_binding = arg1.binding;
      const value = {identifier: null, hiding: null, binding: null};
      value.identifier = get_identifier;
      const value2 = env[0];
      const value3 = env[1];
      const value4 = value3[1];
      const value5 = value2(value4);
      const get_copyBytes = value5.copyBytes;
      const value6 = get_copyBytes(get_hiding);
      value.hiding = value6;
      const value7 = value3[1];
      const value8 = value2(value7);
      const get_copyBytes2 = value8.copyBytes;
      const value9 = get_copyBytes2(get_binding);
      value.binding = value9;
      return value;
    }, env);
  }

  // F31177
  function make31177(env) {
    return H.capture(function fn31177(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[1];
      const value4 = value(value3);
      const get_copyBytes = value4.copyBytes;
      return get_copyBytes(arg1);
    }, env);
  }

  // F31178
  function make31178(env) {
    return H.capture(function fn31178(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r4 = env;
      r6 = r4[41];
      r4 = arg1;
      r4 = r4.identifier;
      r3 = void 0;
      r5 = Reflect.apply(r6, r3, [r4]);
      r4 = arg2;
      r4 = r4.identifier;
      r4 = Reflect.apply(r6, r3, [r4]);
      r3 = r5 < r4;
      r0 = -1;
      if (!(r3)) {
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F31179
  function make31179(env) {
    return H.capture(function fn31179(arg1) {
      const get_p = env.p;
      const value = get_p[11];
      const get_eql = value.eql;
      const value2 = env[0];
      return Reflect.apply(get_eql, value, [arg1, value2]);
    }, env);
  }

  // F31180
  function make31180(env) {
    return H.capture(function fn31180(arg1) {
      const value = env[0];
      const get_BASE = value.BASE;
      const get_multiply = get_BASE.multiply;
      return Reflect.apply(get_multiply, get_BASE, [arg1]);
    }, env);
  }

  // F31181
  function make31181(env) {
    return H.capture(function fn31181(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      r3 = env;
      r7 = arg1;
      r2 = r7.identifier;
      r1 = [];
      r1[0] = r2;
      r4 = r3[41];
      r2 = r7.identifier;
      r0 = void 0;
      r2 = Reflect.apply(r4, r0, [r2]);
      r1[1] = r2;
      r5 = r3[33];
      r13 = r7.hiding;
      if (!(typeof r5 === "function")) {
        r17 = "Trying to call a non-function";
        r2 = H.invalid(r17);
      }
      r4 = r3[32];
      r6 = r3[0];
      r12 = r6.fromBytes;
      r2 = env.p;
      r10 = r2[0];
      r2 = r2[1];
      r8 = r2[1];
      r8 = Reflect.apply(r10, r0, [r8]);
      r11 = r8.abytes;
      r9 = r3[31];
      r8 = "point";
      r11 = Reflect.apply(r11, r0, [r13, r9, r8]);
      r11 = Reflect.apply(r12, r6, [r11]);
      if (!(typeof r4 === "function")) {
        r17 = "Trying to call a non-function";
        r12 = H.invalid(r17);
      }
      r12 = r11.assertValidity;
      r12 = Reflect.apply(r12, r11, []);
      r12 = r11.is0;
      r12 = Reflect.apply(r12, r11, []);
      if (!(r12)) {
        r12 = r11.isTorsionFree;
        r12 = Reflect.apply(r12, r11, []);
        if (!(r12)) {
          r12 = globalThis;
          r14 = H.globalValue("RangeError");
          r13 = void 0;
          r17 = "bad point: not in prime-order subgroup";
          r18 = r13;
          r12 = Reflect.construct(r14, [r17]);
          r12 = H.isObject(r12) ? r12 : r13;
          throw r12;
        }
        r3 = r3[1];
        if (r3) {
          r12 = Reflect.apply(r3, r0, [r11]);
        }
        r1[2] = r11;
        r7 = r7.binding;
        if (!(typeof r5 === "function")) {
          r17 = "Trying to call a non-function";
          r5 = H.invalid(r17);
        }
        r5 = r6.fromBytes;
        r2 = r2[1];
        r2 = Reflect.apply(r10, r0, [r2]);
        r2 = r2.abytes;
        r2 = Reflect.apply(r2, r0, [r7, r9, r8]);
        r2 = Reflect.apply(r5, r6, [r2]);
        if (!(typeof r4 === "function")) {
          r17 = "Trying to call a non-function";
          r4 = H.invalid(r17);
        }
        r4 = r2.assertValidity;
        r4 = Reflect.apply(r4, r2, []);
        r4 = r2.is0;
        r4 = Reflect.apply(r4, r2, []);
        if (!(r4)) {
          r4 = r2.isTorsionFree;
          r4 = Reflect.apply(r4, r2, []);
          if (!(r4)) {
            r4 = globalThis;
            r6 = H.globalValue("RangeError");
            r5 = void 0;
            r17 = "bad point: not in prime-order subgroup";
            r18 = r5;
            r4 = Reflect.construct(r6, [r17]);
            r4 = H.isObject(r4) ? r4 : r5;
            throw r4;
          }
          if (r3) {
            r3 = Reflect.apply(r3, r0, [r2]);
          }
          r1[3] = r2;
          return r1;
        }
        r1 = globalThis;
        r3 = H.globalValue("Error");
        r2 = void 0;
        r17 = "invalid point: identity";
        r18 = r2;
        r1 = Reflect.construct(r3, [r17]);
        r1 = H.isObject(r1) ? r1 : r2;
        throw r1;
      }
      r1 = globalThis;
      r3 = H.globalValue("Error");
      r2 = void 0;
      r17 = "invalid point: identity";
      r18 = r2;
      r1 = Reflect.construct(r3, [r17]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F31182
  function make31182(env) {
    return H.capture(function fn31182(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7;
      r5 = arg1;
      r4 = arg2;
      r7 = r5[1];
      r6 = r4[1];
      r3 = r7 < r6;
      r0 = -1;
      if (!(r3)) {
        r5 = r5[1];
        r4 = r4[1];
        r3 = r5 > r4;
        r1 = 0;
        if (r3) {
          r1 = 1;
        }
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F31183
  function make31183(env) {
    return H.capture(function fn31183(arg1) {
      return arg1[1];
    }, env);
  }

  // F31184
  function make31184(env) {
    return H.capture(function fn31184(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      r1 = [];
      r1[0] = r6;
      r3 = env.p;
      r2 = r3[30];
      r4 = r3[52];
      r5 = r3[41];
      r0 = void 0;
      r8 = Reflect.apply(r5, r0, [r6]);
      r5 = env;
      r6 = r5[0];
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r4 = r3[48];
      r7 = r4.monomial;
      r5 = r7.basis;
      r4 = r6.length;
      r5 = Reflect.apply(r5, r7, [r8, r4]);
      r4 = r3[49];
      if (!(typeof r4 === "function")) {
        r11 = "Trying to call a non-function";
        r4 = H.invalid(r11);
      }
      r4 = r3.p;
      r7 = r4[0];
      r4 = r4[1];
      r4 = r4[2];
      r4 = Reflect.apply(r7, r0, [r4]);
      r4 = r4.mulAddUnsafe;
      r3 = r3[0];
      r3 = Reflect.apply(r4, r0, [r3, r6, r5]);
      if (!(typeof r2 === "function")) {
        r11 = "Trying to call a non-function";
        r2 = H.invalid(r11);
      }
      r2 = r3.toBytes;
      r2 = Reflect.apply(r2, r3, []);
      r1[1] = r2;
      return r1;
    }, env);
  }

  // F31185
  function make31185(env) {
    return H.capture(function fn31185(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, step;
      r6 = arg1;
      r3 = H.begin(r6);
      r4 = r6;
      step = H.next(r3); if (step) { r5 = step.value; } else { r3 = r5 = void 0; };
      r4 = r3;
      r1 = void 0;
      r0 = r4 === r1;
      r4 = void 0;
      if (!(r0)) {
        r4 = r5;
      }
      r5 = void 0;
      if (!(r0)) {
        step = H.next(r3); if (step) { r6 = step.value; } else { r3 = r6 = void 0; };
        r7 = r3;
        r2 = r7 === r1;
        r5 = void 0;
        r0 = r2;
        if (!(r2)) {
          r5 = r6;
          r0 = r2;
        }
      }
      if (!(r0)) {
        H.close(r3, false);
      }
      r3 = [];
      r3[0] = r4;
      r4 = r5.slice;
      r4 = Reflect.apply(r4, r5, []);
      r3[1] = r4;
      return r3;
    }, env);
  }

  // F31186
  function make31186(env) {
    return H.capture(function fn31186(arg1) {
      const get_identifier = arg1.identifier;
      const value = env[0];
      const get_identifier2 = value.identifier;
      return get_identifier === get_identifier2;
    }, env);
  }

  // F31187
  function make31187(env) {
    return H.capture(function fn31187(arg1) {
      const get_identifier = arg1.identifier;
      const value = env[0];
      return get_identifier === value;
    }, env);
  }

  // F31188
  function make31188(env) {
    return H.capture(function fn31188(arg1) {
      return arg1.identifier;
    }, env);
  }

  // F31189
  function make31189(env) {
    return H.capture(function fn31189(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r1 = env;
      r2 = r1[3];
      r1 = arg1;
      r3 = r2[r1];
      r1 = env.p;
      r4 = r1[0];
      r2 = r1[1];
      r1 = r2[1];
      r0 = void 0;
      r1 = Reflect.apply(r4, r0, [r1]);
      r1 = r1.isBytes;
      r5 = Reflect.apply(r1, r0, [r3]);
      r1 = r3;
      if (r5) {
        r2 = r2[1];
        r2 = Reflect.apply(r4, r0, [r2]);
        r2 = r2.copyBytes;
        r1 = Reflect.apply(r2, r0, [r3]);
      }
      return r1;
    }, env);
  }

  // F31190
  function make31190(env) {
    return H.capture(function fn31190(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r2 = env;
      r9 = arg2;
      r3 = r2[0];
      r3 = r3[r9];
      r0 = void 0;
      r0 = r3 === r0;
      if (!(r0)) {
        r11 = arg1;
        r7 = r2[6];
        r6 = r7.verifyShare;
        r14 = r2[4];
        r13 = r2[1];
        r12 = r2[2];
        r2 = r2[5];
        r10 = r2[r9];
        r15 = r7;
        r2 = Reflect.apply(r6, r15, [r14, r13, r12, r11, r10]);
        r0 = !r2;
      }
      return r0;
    }, env);
  }

  // F31191
  function make31191(env) {
    return H.capture(function fn31191(arg1) {
      var r0, r1, r2, r3, r4, step;
      r1 = arg1;
      r2 = H.begin(r1);
      step = H.next(r2); if (step) { r3 = step.value; } else { r2 = r3 = void 0; };
      r4 = r2;
      r1 = void 0;
      r0 = r4 === r1;
      if (!(r0)) {
        r1 = r3;
      }
      if (!(r0)) {
        H.close(r2, false);
      }
      return r1;
    }, env);
  }

  return make1153(void 0);
};
