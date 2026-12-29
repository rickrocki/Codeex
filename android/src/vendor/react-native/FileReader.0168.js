// Metro 168 · FileReader
module.exports = function(H) {
  // F169
  function make169(env) {
    return H.capture(function module168(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22;
      r6 = H.scope(env);
      r10 = metroRequire;
      r6[0] = r10;
      r5 = exports;
      r7 = dependencies;
      r6[1] = r7;
      r4 = globalThis;
      r11 = H.globalValue("Object");
      r9 = r11.defineProperty;
      r8 = "__esModule";
      r4 = {value: true};
      r4 = Reflect.apply(r9, r11, [r5, r8, r4]);
      r3 = void 0;
      r5.default = r3;
      r4 = r7[0];
      r9 = Reflect.apply(r10, r3, [r4]);
      r8 = r9.default;
      r4 = r7[1];
      r4 = Reflect.apply(r10, r3, [r4]);
      r4 = Reflect.apply(r8, r9, [r4]);
      r6[2] = r4;
      r4 = r7[0];
      r9 = Reflect.apply(r10, r3, [r4]);
      r8 = r9.default;
      r4 = r7[2];
      r4 = Reflect.apply(r10, r3, [r4]);
      r4 = Reflect.apply(r8, r9, [r4]);
      r8 = r7[0];
      r11 = Reflect.apply(r10, r3, [r8]);
      r9 = r11.default;
      r8 = r7[3];
      r8 = Reflect.apply(r10, r3, [r8]);
      r8 = Reflect.apply(r9, r11, [r8]);
      r6[3] = r8;
      r8 = r7[0];
      r9 = Reflect.apply(r10, r3, [r8]);
      r8 = r9.default;
      r7 = r7[4];
      r7 = Reflect.apply(r10, r3, [r7]);
      r7 = Reflect.apply(r8, r9, [r7]);
      r6[4] = r7;
      r0 = 0;
      r6[5] = r0;
      r1 = 1;
      r6[6] = r1;
      r2 = 2;
      r6[7] = r2;
      r4 = r4.default;
      r4 = H.derived(make4308(r6), r4); r7 = r4.prototype;
      r9 = r7;
      r8 = "_reset";
      r7 = make4309(r6);
      H.own(r9, r8, r7, false);
      r8 = "_startRead";
      r7 = make4310(r6);
      H.own(r9, r8, r7, false);
      r8 = "_setReadyState";
      r7 = make4311(r6);
      H.own(r9, r8, r7, false);
      r8 = "_toDOMException";
      r7 = make4312(r6);
      H.own(r9, r8, r7, false);
      r8 = "readAsArrayBuffer";
      r7 = make4313(r6);
      H.own(r9, r8, r7, false);
      r8 = "readAsDataURL";
      r7 = make4314(r6);
      H.own(r9, r8, r7, false);
      r8 = "readAsText";
      r7 = make4315(r6);
      H.own(r9, r8, r7, false);
      r8 = "abort";
      r7 = make4316(r6);
      H.own(r9, r8, r7, false);
      r8 = "readyState";
      r7 = make4317(r3);
      H.accessors(r9, r8, r7, r3, false);
      r8 = "error";
      r7 = make4318(r3);
      H.accessors(r9, r8, r7, r3, false);
      r8 = "result";
      r7 = make4319(r3);
      H.accessors(r9, r8, r7, r3, false);
      r8 = "onabort";
      r7 = make4320(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4321(r6);
      H.accessors(r9, r8, r3, r7, false);
      r8 = "onerror";
      r7 = make4322(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4323(r6);
      H.accessors(r9, r8, r3, r7, false);
      r8 = "onload";
      r7 = make4324(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4325(r6);
      H.accessors(r9, r8, r3, r7, false);
      r8 = "onloadstart";
      r7 = make4326(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4327(r6);
      H.accessors(r9, r8, r3, r7, false);
      r8 = "onloadend";
      r7 = make4328(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4329(r6);
      H.accessors(r9, r8, r3, r7, false);
      r8 = "onprogress";
      r7 = make4330(r6);
      H.accessors(r9, r8, r7, r3, false);
      r7 = make4331(r6);
      H.accessors(r9, r8, r3, r7, false);
      r6[8] = r4;
      H.own(r4, "EMPTY", r0);
      H.own(r4, "LOADING", r1);
      H.own(r4, "DONE", r2);
      r5.default = r4;
      return r3;
    }, env);
  }

  // F4308 · FileReader
  function make4308(env) {
    return H.capture(function FileReader() {
      "use strict";
      const get_target = new.target;
      const value = env[8];
      const value2 = H.proto(value);
      const value3 = Reflect.construct(value2, [], get_target);
      const value4 = H.isObject(value3) ? value3 : void 0;
      const get_EMPTY = H.EMPTY;
      if (get_EMPTY !== H.EMPTY) H.invalid('Repeated super call');
      const value5 = env[5];
      H.own(value4, "EMPTY", value5);
      const value6 = env[6];
      H.own(value4, "LOADING", value6);
      const value7 = env[7];
      H.own(value4, "DONE", value7);
      H.own(value4, "_aborted", false);
      H.own(value4, "_readId", 0);
      const get__reset = value4._reset;
      Reflect.apply(get__reset, value4, []);
      return value4;
    }, env);
  }

  // F4309 · _reset
  function make4309(env) {
    return H.capture(function _reset() {
      "use strict";
      const value = env[5];
      this._readyState = value;
      this._error = null;
      this._result = null;
      this._blob = null;
      return void 0;
    }, env);
  }

  // F4310 · _startRead
  function make4310(env) {
    return H.capture(function _startRead(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      r5 = this;
      r2 = env;
      r3 = r5._readyState;
      r1 = r2[6];
      if (!(r3 === r1)) {
        r0 = false;
        r5._aborted = r0;
        r0 = null;
        r5._error = r0;
        r5._result = r0;
        r3 = r5._readId;
        r3 = H.inc(r3);
        r5._readId = r3;
        r4 = r5._setReadyState;
        r4 = Reflect.apply(r4, r5, [r1]);
        return r3;
      }
      r6 = arg1;
      r2 = r2[3];
      r5 = r2.default;
      r2 = globalThis;
      r2 = H.globalValue("HermesInternal");
      r4 = r2.concat;
      r3 = "' on 'FileReader': The object is already busy reading Blobs.";
      r2 = "Failed to execute '";
      r8 = Reflect.apply(r4, r2, [r6, r3]);
      r3 = void 0;
      r7 = "InvalidStateError";
      r9 = r3;
      r2 = Reflect.construct(r5, [r8, r7]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4311 · _setReadyState
  function make4311(env) {
    return H.capture(function _setReadyState(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r4 = this;
            r5 = env;
            r3 = arg1;
            r4._readyState = r3;
            r7 = r4.dispatchEvent;
            r2 = r5[2];
            r9 = r2.default;
            r8 = void 0;
            r10 = "readystatechange";
            r11 = r8;
            r6 = Reflect.construct(r9, [r10]);
            r6 = H.isObject(r6) ? r6 : r8;
            r6 = Reflect.apply(r7, r4, [r6]);
            r0 = r5[6];
            if (r3 === r0) { block = 239; continue; }
            r1 = r5[7];
            if (!(r3 === r1)) { block = 276; continue; }
            r3 = r4._aborted;
            if (r3) { block = 155; continue; }
            r3 = r4._error;
            r5 = r4.dispatchEvent;
            r7 = r2.default;
            r6 = void 0;
            if (r3) { block = 133; continue; }
            r10 = "load";
            r11 = r6;
            r3 = Reflect.construct(r7, [r10]);
            r3 = H.isObject(r3) ? r3 : r6;
            r3 = Reflect.apply(r5, r4, [r3]);
            block = 190; continue;
          case 133:
            r10 = "error";
            r11 = r6;
            r3 = Reflect.construct(r7, [r10]);
            r3 = H.isObject(r3) ? r3 : r6;
            r3 = Reflect.apply(r5, r4, [r3]);
            block = 190; continue;
          case 155:
            r5 = r4.dispatchEvent;
            r7 = r2.default;
            r6 = void 0;
            r10 = "abort";
            r11 = r6;
            r3 = Reflect.construct(r7, [r10]);
            r3 = H.isObject(r3) ? r3 : r6;
            r3 = Reflect.apply(r5, r4, [r3]);
          case 190:
            r3 = r4._readyState;
            if (r3 === r0) { block = 276; continue; }
            r5 = r4.dispatchEvent;
            r7 = r2.default;
            r6 = void 0;
            r10 = "loadend";
            r11 = r6;
            r3 = Reflect.construct(r7, [r10]);
            r3 = H.isObject(r3) ? r3 : r6;
            r3 = Reflect.apply(r5, r4, [r3]);
            block = 276; continue;
          case 239:
            r3 = r4.dispatchEvent;
            r6 = r2.default;
            r5 = void 0;
            r10 = "loadstart";
            r11 = r5;
            r2 = Reflect.construct(r6, [r10]);
            r2 = H.isObject(r2) ? r2 : r5;
            r2 = Reflect.apply(r3, r4, [r2]);
          case 276:
            r0 = void 0;
            return r0;
        }
      }
    }, env);
  }

  // F4312 · _toDOMException
  function make4312(env) {
    return H.capture(function _toDOMException(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r1 = arg1;
      r2 = env;
      r3 = r2[3];
      r2 = r3.default;
      r0 = r1 instanceof r2;
      if (!(r0)) {
        r2 = globalThis;
        r4 = H.globalValue("Error");
        r0 = r1 instanceof r4;
        r5 = r3.default;
        if (!(r0)) {
          r2 = H.globalValue("String");
          r0 = void 0;
          r7 = Reflect.apply(r2, r0, [r1]);
          r3 = void 0;
          r6 = "NotReadableError";
          r8 = r3;
          r2 = Reflect.construct(r5, [r7, r6]);
          r2 = H.isObject(r2) ? r2 : r3;
          return r2;
        }
        r7 = r1.message;
        r3 = void 0;
        r6 = "NotReadableError";
        r8 = r3;
        r2 = Reflect.construct(r5, [r7, r6]);
        r2 = H.isObject(r2) ? r2 : r3;
        return r2;
      }
      return r1;
    }, env);
  }

  // F4313 · readAsArrayBuffer
  function make4313(env) {
    return H.capture(function readAsArrayBuffer(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = H.scope(env);
      r1[1] = r3;
      r2 = arg1;
      r0 = null;
      if (!(r2 == r0)) {
        r5 = r3._startRead;
        r4 = "readAsArrayBuffer";
        r5 = Reflect.apply(r5, r3, [r4]);
        r1[0] = r5;
        r4 = r3._readId;
        if (!(!(r5 === r4))) {
          r3._blob = r2;
        }
        r3 = env;
        r3 = r3[4];
        r4 = r3.default;
        r3 = r4.readAsDataURL;
        r2 = r2.data;
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.then;
        r2 = make19498(r1);
        r1 = make19497(r1);
        r1 = Reflect.apply(r3, r4, [r1, r2]);
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "Failed to execute 'readAsArrayBuffer' on 'FileReader': parameter 1 is not of type 'Blob'";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4314 · readAsDataURL
  function make4314(env) {
    return H.capture(function readAsDataURL(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = this;
      r1 = H.scope(env);
      r1[1] = r3;
      r2 = arg1;
      r0 = null;
      if (!(r2 == r0)) {
        r5 = r3._startRead;
        r4 = "readAsDataURL";
        r5 = Reflect.apply(r5, r3, [r4]);
        r1[0] = r5;
        r4 = r3._readId;
        if (!(!(r5 === r4))) {
          r3._blob = r2;
        }
        r3 = env;
        r3 = r3[4];
        r4 = r3.default;
        r3 = r4.readAsDataURL;
        r2 = r2.data;
        r4 = Reflect.apply(r3, r4, [r2]);
        r3 = r4.then;
        r2 = make19500(r1);
        r1 = make19499(r1);
        r1 = Reflect.apply(r3, r4, [r1, r2]);
        r0 = void 0;
        return r0;
      }
      r1 = globalThis;
      r3 = H.globalValue("TypeError");
      r2 = void 0;
      r7 = "Failed to execute 'readAsDataURL' on 'FileReader': parameter 1 is not of type 'Blob'";
      r8 = r2;
      r1 = Reflect.construct(r3, [r7]);
      r1 = H.isObject(r1) ? r1 : r2;
      throw r1;
    }, env);
  }

  // F4315 · readAsText
  function make4315(env) {
    return H.capture(function readAsText(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r4 = this;
      r2 = H.scope(env);
      r2[1] = r4;
      r6 = arguments[1];
      r1 = void 0;
      if (!(!(r6 === r1))) {
        r6 = "UTF-8";
      }
      r3 = arg1;
      r2[0] = r1;
      r0 = null;
      if (!(r3 == r0)) {
        r7 = r4._startRead;
        r5 = "readAsText";
        r7 = Reflect.apply(r7, r4, [r5]);
        r2[0] = r7;
        r5 = r4._readId;
        if (!(!(r7 === r5))) {
          r4._blob = r3;
        }
        r4 = env;
        r4 = r4[4];
        r5 = r4.default;
        r4 = r5.readAsText;
        r3 = r3.data;
        r5 = Reflect.apply(r4, r5, [r3, r6]);
        r4 = r5.then;
        r3 = make19502(r2);
        r2 = make19501(r2);
        r2 = Reflect.apply(r4, r5, [r2, r3]);
        return r1;
      }
      r2 = globalThis;
      r4 = H.globalValue("TypeError");
      r3 = void 0;
      r9 = "Failed to execute 'readAsText' on 'FileReader': parameter 1 is not of type 'Blob'";
      r10 = r3;
      r2 = Reflect.construct(r4, [r9]);
      r2 = H.isObject(r2) ? r2 : r3;
      throw r2;
    }, env);
  }

  // F4316 · abort
  function make4316(env) {
    return H.capture(function abort() {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r3 = this;
      r4 = env;
      r0 = null;
      r3._result = r0;
      r2 = r3._readyState;
      r1 = r4[6];
      if (!(!(r2 === r1))) {
        r1 = true;
        r3._aborted = r1;
        r2 = r3._readId;
        r2 = H.inc(r2);
        r3._readId = r2;
        r3._blob = r0;
        r2 = r3._setReadyState;
        r0 = r4[7];
        r2 = Reflect.apply(r2, r3, [r0]);
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F4317 · get readyState
  function make4317(env) {
    return H.capture(function fn4317() {
      "use strict";
      return this._readyState;
    }, env);
  }

  // F4318 · get error
  function make4318(env) {
    return H.capture(function fn4318() {
      "use strict";
      return this._error;
    }, env);
  }

  // F4319 · get result
  function make4319(env) {
    return H.capture(function fn4319() {
      "use strict";
      return this._result;
    }, env);
  }

  // F4320 · get onabort
  function make4320(env) {
    return H.capture(function fn4320() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "abort");
    }, env);
  }

  // F4321 · set onabort
  function make4321(env) {
    return H.capture(function fn4321(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "abort", arg1);
      return void 0;
    }, env);
  }

  // F4322 · get onerror
  function make4322(env) {
    return H.capture(function fn4322() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "error");
    }, env);
  }

  // F4323 · set onerror
  function make4323(env) {
    return H.capture(function fn4323(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "error", arg1);
      return void 0;
    }, env);
  }

  // F4324 · get onload
  function make4324(env) {
    return H.capture(function fn4324() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "load");
    }, env);
  }

  // F4325 · set onload
  function make4325(env) {
    return H.capture(function fn4325(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "load", arg1);
      return void 0;
    }, env);
  }

  // F4326 · get onloadstart
  function make4326(env) {
    return H.capture(function fn4326() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadstart");
    }, env);
  }

  // F4327 · set onloadstart
  function make4327(env) {
    return H.capture(function fn4327(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadstart", arg1);
      return void 0;
    }, env);
  }

  // F4328 · get onloadend
  function make4328(env) {
    return H.capture(function fn4328() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "loadend");
    }, env);
  }

  // F4329 · set onloadend
  function make4329(env) {
    return H.capture(function fn4329(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "loadend", arg1);
      return void 0;
    }, env);
  }

  // F4330 · get onprogress
  function make4330(env) {
    return H.capture(function fn4330() {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_getEventHandlerAttribute = value4.getEventHandlerAttribute;
      return get_getEventHandlerAttribute(this, "progress");
    }, env);
  }

  // F4331 · set onprogress
  function make4331(env) {
    return H.capture(function fn4331(arg1) {
      "use strict";
      const value = env[0];
      const value2 = env[1];
      const value3 = value2[6];
      const value4 = value(value3);
      const get_setEventHandlerAttribute = value4.setEventHandlerAttribute;
      get_setEventHandlerAttribute(this, "progress", arg1);
      return void 0;
    }, env);
  }

  // F19497
  function make19497(env) {
    return H.capture(function fn19497(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r2 = env;
      r4 = r2[0];
      r3 = r2[1];
      r2 = r3._readId;
      if (!(!(r4 === r2))) {
        r5 = arg1;
        r0 = null;
        r3._blob = r0;
        r4 = r5.split;
        r2 = ",";
        r2 = Reflect.apply(r4, r5, [r2]);
        r5 = r2[1];
        r4 = env.p;
        r6 = r4[0];
        r2 = r4[1];
        r2 = r2[5];
        r0 = void 0;
        r2 = Reflect.apply(r6, r0, [r2]);
        r2 = r2.toByteArray;
        r2 = Reflect.apply(r2, r0, [r5]);
        r2 = r2.buffer;
        r3._result = r2;
        r2 = r3._setReadyState;
        r1 = r4[7];
        r2 = Reflect.apply(r2, r3, [r1]);
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19498
  function make19498(env) {
    return H.capture(function fn19498(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2._readId;
      if (!(!(r3 === r1))) {
        r3 = arg1;
        r0 = null;
        r2._blob = r0;
        r1 = r2._toDOMException;
        r1 = Reflect.apply(r1, r2, [r3]);
        r2._error = r1;
        r1 = r2._setReadyState;
        r3 = env.p;
        r0 = r3[7];
        r1 = Reflect.apply(r1, r2, [r0]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19499
  function make19499(env) {
    return H.capture(function fn19499(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2._readId;
      if (!(!(r3 === r1))) {
        r1 = arg1;
        r0 = null;
        r2._blob = r0;
        r2._result = r1;
        r1 = r2._setReadyState;
        r3 = env.p;
        r0 = r3[7];
        r1 = Reflect.apply(r1, r2, [r0]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19500
  function make19500(env) {
    return H.capture(function fn19500(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2._readId;
      if (!(!(r3 === r1))) {
        r3 = arg1;
        r0 = null;
        r2._blob = r0;
        r1 = r2._toDOMException;
        r1 = Reflect.apply(r1, r2, [r3]);
        r2._error = r1;
        r1 = r2._setReadyState;
        r3 = env.p;
        r0 = r3[7];
        r1 = Reflect.apply(r1, r2, [r0]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19501
  function make19501(env) {
    return H.capture(function fn19501(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2._readId;
      if (!(!(r3 === r1))) {
        r1 = arg1;
        r0 = null;
        r2._blob = r0;
        r2._result = r1;
        r1 = r2._setReadyState;
        r3 = env.p;
        r0 = r3[7];
        r1 = Reflect.apply(r1, r2, [r0]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  // F19502
  function make19502(env) {
    return H.capture(function fn19502(arg1) {
      "use strict";
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12;
      r1 = env;
      r3 = r1[0];
      r2 = r1[1];
      r1 = r2._readId;
      if (!(!(r3 === r1))) {
        r3 = arg1;
        r0 = null;
        r2._blob = r0;
        r1 = r2._toDOMException;
        r1 = Reflect.apply(r1, r2, [r3]);
        r2._error = r1;
        r1 = r2._setReadyState;
        r3 = env.p;
        r0 = r3[7];
        r1 = Reflect.apply(r1, r2, [r0]);
        r0 = void 0;
        return r0;
      }
      r0 = void 0;
      return r0;
    }, env);
  }

  return make169(void 0);
};
