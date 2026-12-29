// Metro 1286 · ScannerCamera
module.exports = function(H) {
  // F1287
  function make1287(env) {
    return H.capture(function module1286(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      scope[5] = make9823(scope);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.barcodesFromScanEvent = make9821(void 0);
      exports.default = make9822(scope);
      exports.getScannerCameraPermissionStatus = make9827(scope);
      exports.harmonyCodeTypes = make9819(void 0);
      exports.harmonyViewProps = make9820(void 0);
      exports.normalizePermissionStatus = make9826(void 0);
      exports.requestScannerCameraPermission = make9828(scope);
      exports.useScannerCodes = void 0;
      exports.useScannerDevice = void 0;
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      metroRequire(value5);
      const value6 = dependencies[3];
      const imported3 = metroRequire(value6);
      scope[3] = imported3;
      const value7 = [];
      scope[4] = value7;
      exports.useScannerDevice = make9824(scope);
      scope[6] = make9829(void 0);
      exports.useScannerCodes = make9825(scope);
      return void 0;
    }, env);
  }

  // F9819 · harmonyCodeTypes
  function make9819(env) {
    return H.capture(function harmonyCodeTypes(arg1) {
      const get_map = arg1.map;
      const value = make22266(void 0);
      return Reflect.apply(get_map, arg1, [value]);
    }, env);
  }

  // F9820 · harmonyViewProps
  function make9820(env) {
    return H.capture(function harmonyViewProps(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r2 = arg1;
      r4 = r2.device;
      r3 = r2.isActive;
      r2 = r2.scanner;
      r6 = r2.kind;
      r5 = "harmony";
      if (!(r6 === r5)) {
        r6 = [];
      } else {
        r6 = r2.codeTypes;
      }
      r2 = {device: null, isActive: null, preview: true, resizeMode: "cover", codeScanner: null};
      r2.device = r4;
      r2.isActive = r3;
      r3 = r6.length;
      r0 = 0;
      r1 = r3 > r0;
      r3 = void 0;
      if (r1) {
        r4 = {codeTypes: null};
        r5 = [];
        r9 = r5;
        r8 = r6;
        r7 = 0;
        r0 = H.append(r9, r8, r7);
        r4.codeTypes = r5;
        r3 = r4;
      }
      r2.codeScanner = r3;
      return r2;
    }, env);
  }

  // F9821 · barcodesFromScanEvent
  function make9821(env) {
    return H.capture(function barcodesFromScanEvent(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      var block = 0, caught, handler = -1;
      for (;;) {
        try {
          switch (block) {
            case 0:
              handler = -1;
              r6 = arg1;
              r0 = void 0;
              r1 = void 0;
              if (!(typeof r6 === "string")) { block = 152; continue; }
              r2 = r6.length;
              r3 = 0;
              if (r2 === r3) { block = 152; continue; }
              handler = 146;
              r2 = globalThis;
              r5 = H.globalValue("JSON");
              r4 = r5.parse;
              r4 = Reflect.apply(r4, r5, [r6]);
              r1 = r4;
              if (!r4) { block = 142; continue; }
              r5 = H.globalValue("Array");
              r4 = r5.isArray;
              r2 = r1;
              r2 = r2.codes;
              r2 = Reflect.apply(r4, r5, [r2]);
              if (!r2) { block = 142; continue; }
              r2 = r1;
              r2 = r2.codes;
              r2 = r2.length;
              if (r2 === r3) { block = 142; continue; }
              r3 = r1.codes;
              r2 = r3.map;
              r0 = make22267(r0);
              r2 = Reflect.apply(r2, r3, [r0]);
              r0 = {barcodes: null, frame: null};
              r0.barcodes = r2;
              r1 = r1.frame;
              r0.frame = r1;
              handler = -1;
              return r0;
            case 142:
              handler = -1;
              r0 = null;
              return r0;
            case 146:
              handler = -1;
              r0 = caught;
              r0 = null;
              return r0;
            case 152:
              handler = -1;
              r0 = null;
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

  // F9822 · ScannerCamera
  function make9822(env) {
    return H.capture(function ScannerCamera(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[6];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 13;
            r4 = Reflect.apply(r4, r1, [r0]);
            r5 = r2.style;
            r10 = r2.device;
            r8 = r2.isActive;
            r6 = r2.scanner;
            r7 = r2.onError;
            r9 = r2.implementationMode;
            r2 = r4[6];
            if (!(r2 === r10)) { block = 127; continue; }
            r2 = r4[7];
            if (!(r2 === r9)) { block = 127; continue; }
            r2 = r4[8];
            if (!(r2 === r8)) { block = 127; continue; }
            r2 = r4[9];
            if (!(r2 === r7)) { block = 127; continue; }
            r2 = r4[10];
            if (!(r2 === r6)) { block = 127; continue; }
            r2 = r4[11];
            if (!(r2 === r5)) { block = 127; continue; }
            r2 = r4[12];
            block = 232; continue;
          case 127:
            r11 = r3[3];
            r12 = r11.jsx;
            r11 = r3[5];
            r3 = {style: null, device: null, isActive: null, scanner: null, onError: null, implementationMode: null};
            r3.style = r5;
            r3.device = r10;
            r3.isActive = r8;
            r3.scanner = r6;
            r3.onError = r7;
            r3.implementationMode = r9;
            r3 = Reflect.apply(r12, r1, [r11, r3]);
            r0 = 6;
            r4[r0] = r10;
            r0 = 7;
            r4[r0] = r9;
            r0 = 8;
            r4[r0] = r8;
            r0 = 9;
            r4[r0] = r7;
            r0 = 10;
            r4[r0] = r6;
            r0 = 11;
            r4[r0] = r5;
            r0 = 12;
            r4[r0] = r3;
            r2 = r3;
          case 232:
            return r2;
        }
      }
    }, env);
  }

  // F9823 · LibraryScannerCamera
  function make9823(env) {
    return H.capture(function LibraryScannerCamera(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r6 = arg1;
            r12 = r3[0];
            r11 = r3[1];
            r2 = r11[6];
            r1 = void 0;
            r2 = Reflect.apply(r12, r1, [r2]);
            r2 = r2.c;
            r0 = 10;
            r4 = Reflect.apply(r2, r1, [r0]);
            r5 = r6.style;
            r10 = r6.device;
            r8 = r6.isActive;
            r2 = r6.scanner;
            r9 = r6.implementationMode;
            r7 = r6.onError;
            r14 = r2.kind;
            r6 = "output";
            r13 = void 0;
            if (!(r14 === r6)) { block = 94; continue; }
            r13 = r2.output;
          case 94:
            r2 = r4[0];
            if (!(r2 === r13)) { block = 108; continue; }
            r6 = r4[1];
            block = 144; continue;
          case 108:
            if (r13) { block = 117; continue; }
            r2 = r3[4];
            block = 128; continue;
          case 117:
            r14 = [];
            r14[0] = r13;
            r2 = r14;
          case 128:
            r0 = 0;
            r4[r0] = r13;
            r0 = 1;
            r4[r0] = r2;
            r6 = r2;
          case 144:
            r13 = r4[2];
            r2 = globalThis;
            r15 = H.globalValue("Symbol");
            r14 = r15.for;
            r2 = "react.memo_cache_sentinel";
            r2 = Reflect.apply(r14, r15, [r2]);
            if (r13 === r2) { block = 180; continue; }
            r2 = r4[2];
            block = 199; continue;
          case 180:
            r11 = r11[4];
            r11 = Reflect.apply(r12, r1, [r11]);
            r0 = 2;
            r4[r0] = r11;
            r2 = r11;
          case 199:
            r12 = r2.Camera;
            r2 = r4[3];
            if (!(r2 === r10)) { block = 259; continue; }
            r2 = r4[4];
            if (!(r2 === r9)) { block = 259; continue; }
            r2 = r4[5];
            if (!(r2 === r8)) { block = 259; continue; }
            r2 = r4[6];
            if (!(r2 === r7)) { block = 259; continue; }
            r2 = r4[7];
            if (!(r2 === r6)) { block = 259; continue; }
            r2 = r4[8];
            if (!(r2 === r5)) { block = 259; continue; }
            r2 = r4[9];
            block = 360; continue;
          case 259:
            r3 = r3[3];
            r11 = r3.jsx;
            r3 = {style: null, device: null, isActive: null, outputs: null, implementationMode: null, onError: null};
            r3.style = r5;
            r3.device = r10;
            r3.isActive = r8;
            r3.outputs = r6;
            r3.implementationMode = r9;
            r3.onError = r7;
            r3 = Reflect.apply(r11, r1, [r12, r3]);
            r0 = 3;
            r4[r0] = r10;
            r0 = 4;
            r4[r0] = r9;
            r0 = 5;
            r4[r0] = r8;
            r0 = 6;
            r4[r0] = r7;
            r0 = 7;
            r4[r0] = r6;
            r0 = 8;
            r4[r0] = r5;
            r0 = 9;
            r4[r0] = r3;
            r2 = r3;
          case 360:
            return r2;
        }
      }
    }, env);
  }

  // F9824 · useLibraryScannerDevice
  function make9824(env) {
    return H.capture(function useLibraryScannerDevice(arg1) {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_useCameraDevice = value4.useCameraDevice;
      return Reflect.apply(get_useCameraDevice, value4, [arg1]);
    }, env);
  }

  // F9825 · useLibraryScannerCodes
  function make9825(env) {
    return H.capture(function useLibraryScannerCodes(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = env;
      r1 = H.scope(null);
      r4 = arg1;
      r6 = r4.barcodeFormats;
      r3 = r6.join;
      r2 = "|";
      r6 = Reflect.apply(r3, r6, [r2]);
      r1[0] = r6;
      r2 = r5[2];
      r3 = r2.useMemo;
      r2 = [];
      r2[0] = r6;
      r0 = void 0;
      r1 = make22268(r1);
      r6 = Reflect.apply(r3, r0, [r1, r2]);
      r2 = r5[0];
      r1 = r5[1];
      r1 = r1[5];
      r3 = Reflect.apply(r2, r0, [r1]);
      r2 = r3.useBarcodeScannerOutput;
      r1 = {barcodeFormats: null, onBarcodeScanned: null, onError: null};
      r1.barcodeFormats = r6;
      r6 = r4.onBarcodeScanned;
      r1.onBarcodeScanned = r6;
      r4 = r4.onError;
      r0 = null;
      if (!(!(r4 == r0))) {
        r4 = r5[6];
      }
      r1.onError = r4;
      r2 = Reflect.apply(r2, r3, [r1]);
      r1 = {kind: "output", output: null};
      r1.output = r2;
      return r1;
    }, env);
  }

  // F9826 · normalizePermissionStatus
  function make9826(env) {
    return H.capture(function normalizePermissionStatus(arg1) {
      var r0, r1, r2, r3;
      r3 = arg1;
      r0 = "authorized";
      if (!(r3 === r0)) {
        r1 = "granted";
        if (!(r3 === r1)) {
          r1 = "restricted";
          if (!(r3 === r1)) {
            r2 = "not-determined";
            if (!(r3 === r2)) {
              r3 = "denied";
              return r3;
            }
            return r2;
          }
          return r1;
        }
      }
      return r0;
    }, env);
  }

  // F9827 · getScannerCameraPermissionStatus
  function make9827(env) {
    return H.capture(function getScannerCameraPermissionStatus() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.VisionCamera;
      r3 = r1.cameraPermissionStatus;
      r4 = "authorized";
      r1 = r4;
      if (!(r3 === r4)) {
        r2 = "granted";
        r1 = r4;
        if (!(r3 === r2)) {
          r1 = "restricted";
          if (!(r3 === r1)) {
            r1 = "denied";
            r2 = "not-determined";
            if (!(!(r3 === r2))) {
              r1 = r2;
            }
          }
        }
      }
      return r1;
    }, env);
  }

  // F9828 · requestScannerCameraPermission
  function make9828(env) {
    return H.capture(function requestScannerCameraPermission() {
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[4];
      const value4 = value(value3);
      const get_VisionCamera = value4.VisionCamera;
      const get_requestCameraPermission = get_VisionCamera.requestCameraPermission;
      const value5 = Reflect.apply(get_requestCameraPermission, get_VisionCamera, []);
      const get_then = value5.then;
      const value6 = make22269(env);
      return Reflect.apply(get_then, value5, [value6]);
    }, env);
  }

  // F9829 · noop
  function make9829(env) {
    return H.capture(function noop() {
      return void 0;
    }, env);
  }

  // F22266
  function make22266(env) {
    return H.capture(function fn22266(arg1) {
      var r0, r1, r2;
      r1 = arg1;
      r0 = "qr";
      r2 = "qr-code";
      if (!(r1 === r2)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F22267
  function make22267(env) {
    return H.capture(function fn22267(arg1) {
      const value = {rawValue: null, displayValue: null, format: null};
      const get_value = arg1.value;
      value.rawValue = get_value;
      const get_value2 = arg1.value;
      value.displayValue = get_value2;
      const get_type = arg1.type;
      value.format = get_type;
      return value;
    }, env);
  }

  // F22268
  function make22268(env) {
    return H.capture(function fn22268() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r0 = env;
      r3 = r0[0];
      if (!(r3)) {
        r0 = [];
      } else {
        r2 = r3.split;
        r1 = "|";
        r0 = Reflect.apply(r2, r3, [r1]);
      }
      return r0;
    }, env);
  }

  // F22269
  function make22269(env) {
    return H.capture(function fn22269() {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = env;
      r2 = r1[0];
      r1 = r1[1];
      r1 = r1[4];
      r0 = void 0;
      r1 = Reflect.apply(r2, r0, [r1]);
      r1 = r1.VisionCamera;
      r3 = r1.cameraPermissionStatus;
      r4 = "authorized";
      r1 = r4;
      if (!(r3 === r4)) {
        r2 = "granted";
        r1 = r4;
        if (!(r3 === r2)) {
          r1 = "restricted";
          if (!(r3 === r1)) {
            r1 = "denied";
            r2 = "not-determined";
            if (!(!(r3 === r2))) {
              r1 = r2;
            }
          }
        }
      }
      return r1;
    }, env);
  }

  return make1287(void 0);
};
