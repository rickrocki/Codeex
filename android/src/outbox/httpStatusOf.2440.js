// Metro 2440 · httpStatusOf
module.exports = function(H) {
  // F2441
  function make2441(env) {
    return H.capture(function module2440(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const fn_httpStatusOf = make16882(void 0);
      scope[2] = fn_httpStatusOf;
      const fn_parksInOutbox = make16885(scope);
      scope[4] = fn_parksInOutbox;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.blocksOutboxRetry = make16886(scope);
      exports.createRetrySubmission = make16878(void 0);
      exports.errorCode = make16881(void 0);
      exports.httpStatusOf = fn_httpStatusOf;
      exports.inflightOutboxInput = make16887(scope);
      exports.isDefinitiveSendFailure = make16884(void 0);
      exports.parksInOutbox = fn_parksInOutbox;
      exports.resolveSubmission = make16877(void 0);
      exports.retryMatchesDraft = make16880(void 0);
      exports.retryableHttpStatus = make16883(void 0);
      exports.sameAttachmentDraft = make16879(void 0);
      exports.subagentCanChooseDelivery = make16874(void 0);
      exports.subagentDeliveryAllowed = make16875(void 0);
      exports.subagentSendBlock = make16876(void 0);
      exports.subagentSendCapabilities = make16873(void 0);
      const global_Set = H.globalValue("Set");
      const value2 = ["err.net.connectFailed", "err.net.httpFailed", "err.relay.hostOffline", "err.relay.unavailable", "err.relay.upstreamTimeout", "err.net.internalUnknown"];
      const value3 = Reflect.construct(global_Set, [value2]);
      const value4 = H.isObject(value3) ? value3 : void 0;
      scope[3] = value4;
      return void 0;
    }, env);
  }

  // F16873 · subagentSendCapabilities
  function make16873(env) {
    return H.capture(function subagentSendCapabilities(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9;
      r5 = arg1;
      r1 = null;
      r0 = r5 == r1;
      r7 = void 0;
      if (!(r0)) {
        r7 = r5.capabilities;
      }
      r0 = r7 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r7.delivery;
      }
      r0 = r7 == r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r7.images;
      }
      r3 = true;
      r0 = r5 === r3;
      r5 = {images: null, queue: null, steer: null};
      r2 = r8 === r3;
      r5.images = r2;
      r2 = r0;
      if (r0) {
        r4 = r7 == r1;
        r8 = void 0;
        if (!(r4)) {
          r8 = r7.queue;
        }
        r2 = r8 === r3;
      }
      r5.queue = r2;
      if (r0) {
        r1 = r7 == r1;
        r6 = void 0;
        if (!(r1)) {
          r6 = r7.steer;
        }
        r0 = r6 === r3;
      }
      r5.steer = r0;
      return r5;
    }, env);
  }

  // F16874 · subagentCanChooseDelivery
  function make16874(env) {
    return H.capture(function subagentCanChooseDelivery(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8;
      r7 = arg1;
      r2 = null;
      r0 = r7 == r2;
      r6 = void 0;
      if (!(r0)) {
        r6 = r7.capabilities;
      }
      r0 = r6 == r2;
      r7 = void 0;
      if (!(r0)) {
        r7 = r6.delivery;
      }
      if (!(r6 == r2)) {
        r8 = r6.images;
      }
      r3 = true;
      r1 = r7 === r3;
      r0 = r1;
      if (r1) {
        r4 = r6 == r2;
        r7 = void 0;
        if (!(r4)) {
          r7 = r6.queue;
        }
        r0 = r7 === r3;
      }
      if (r1) {
        r2 = r6 == r2;
        r5 = void 0;
        if (!(r2)) {
          r5 = r6.steer;
        }
        r1 = r5 === r3;
      }
      if (!(r0)) {
        r0 = r1;
      }
      return r0;
    }, env);
  }

  // F16875 · subagentDeliveryAllowed
  function make16875(env) {
    return H.capture(function subagentDeliveryAllowed(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10;
      r6 = arg2;
      if (!(r6)) {
        r0 = true;
        return r0;
      }
      r5 = arg1;
      r1 = null;
      r0 = r5 == r1;
      r8 = void 0;
      if (!(r0)) {
        r8 = r5.capabilities;
      }
      r0 = r8 == r1;
      r5 = void 0;
      if (!(r0)) {
        r5 = r8.delivery;
      }
      r0 = r8 == r1;
      r9 = void 0;
      if (!(r0)) {
        r9 = r8.images;
      }
      r3 = true;
      r0 = r5 === r3;
      r5 = {images: null, queue: null, steer: null};
      r2 = r9 === r3;
      r5.images = r2;
      r2 = r0;
      if (r0) {
        r4 = r8 == r1;
        r9 = void 0;
        if (!(r4)) {
          r9 = r8.queue;
        }
        r2 = r9 === r3;
      }
      r5.queue = r2;
      if (r0) {
        r1 = r8 == r1;
        r7 = void 0;
        if (!(r1)) {
          r7 = r8.steer;
        }
        r0 = r7 === r3;
      }
      r5.steer = r0;
      r5 = r5[r6];
      return r5;
    }, env);
  }

  // F16876 · subagentSendBlock
  function make16876(env) {
    return H.capture(function subagentSendBlock(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11;
      r6 = arg1;
      if (!(r6)) {
        r0 = null;
        return r0;
      }
      r5 = arg2;
      if (r5) {
        r1 = null;
        r0 = r6 == r1;
        r7 = void 0;
        if (!(r0)) {
          r7 = r6.capabilities;
        }
        r0 = r7 == r1;
        r8 = void 0;
        if (!(r0)) {
          r8 = r7.delivery;
        }
        r0 = r7 == r1;
        r5 = void 0;
        if (!(r0)) {
          r5 = r7.images;
        }
        r0 = true;
        r2 = r8 === r0;
        if (r2) {
          if (!(r7 == r1)) {
            r8 = r7.queue;
          }
        }
        if (r2) {
          if (!(r7 == r1)) {
            r7 = r7.steer;
          }
        }
        if (!(r5 === r0)) {
          r5 = "image";
          return r5;
        }
      }
      r7 = arg3;
      r1 = true;
      r5 = true;
      if (r7) {
        r2 = null;
        r0 = r6 == r2;
        r9 = void 0;
        if (!(r0)) {
          r9 = r6.capabilities;
        }
        r0 = r9 == r2;
        r6 = void 0;
        if (!(r0)) {
          r6 = r9.delivery;
        }
        r0 = r9 == r2;
        r10 = void 0;
        if (!(r0)) {
          r10 = r9.images;
        }
        r0 = r6 === r1;
        r6 = {images: null, queue: null, steer: null};
        r3 = r10 === r1;
        r6.images = r3;
        r3 = r0;
        if (r0) {
          r4 = r9 == r2;
          r10 = void 0;
          if (!(r4)) {
            r10 = r9.queue;
          }
          r3 = r10 === r1;
        }
        r6.queue = r3;
        if (r0) {
          r2 = r9 == r2;
          r8 = void 0;
          if (!(r2)) {
            r8 = r9.steer;
          }
          r0 = r8 === r1;
        }
        r6.steer = r0;
        r5 = r6[r7];
      }
      if (!(r5)) {
        r5 = "delivery";
        return r5;
      }
      r0 = null;
      return r0;
    }, env);
  }

  // F16877 · resolveSubmission
  function make16877(env) {
    return H.capture(function resolveSubmission(arg1, arg2, arg3, arg4, arg5, arg6) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24;
      r2 = arg1;
      r0 = null;
      r1 = r2 == r0;
      r9 = void 0;
      if (!(r1)) {
        r9 = r2.input;
      }
      if (!(!(r9 == r0))) {
        r9 = arg2;
      }
      r1 = r2 == r0;
      r8 = void 0;
      if (!(r1)) {
        r8 = r2.attachments;
      }
      if (!(!(r8 == r0))) {
        r8 = arg3;
      }
      r1 = r2 == r0;
      r7 = void 0;
      if (!(r1)) {
        r7 = r2.prefix;
      }
      if (!(!(r7 == r0))) {
        r7 = arg5;
      }
      r1 = r2 == r0;
      r6 = void 0;
      if (!(r1)) {
        r6 = r2.exactText;
      }
      if (!(!(r6 == r0))) {
        r6 = arg6;
      }
      r1 = r7 == r0;
      r13 = void 0;
      if (!(r1)) {
        r4 = r7.trim;
        r13 = Reflect.apply(r4, r7, []);
      }
      if (!(!(r13 == r0))) {
        r13 = "";
      }
      r5 = r6;
      if (!(!(r5 == r0))) {
        r4 = r9;
        if (r13) {
          r12 = "";
          r11 = r12;
          if (r9) {
            r11 = " ";
          }
          r10 = globalThis;
          r10 = H.globalValue("HermesInternal");
          r10 = r10.concat;
          r4 = Reflect.apply(r10, r12, [r13, r11, r9]);
        }
        r5 = r4;
      }
      r4 = arg4;
      if (r2) {
        r4 = r2.mode;
      }
      r0 = r2 == r0;
      r3 = void 0;
      if (!(r0)) {
        r3 = r2.modelSelection;
      }
      r2 = {input: null, attachments: null, prefix: null, exactText: null, text: null, mode: null, modelSelection: null};
      r2.input = r9;
      r2.attachments = r8;
      r2.prefix = r7;
      r2.exactText = r6;
      r2.text = r5;
      r2.mode = r4;
      r2.modelSelection = r3;
      return r2;
    }, env);
  }

  // F16878 · createRetrySubmission
  function make16878(env) {
    return H.capture(function createRetrySubmission(arg1, arg2, arg3, arg4, arg5, arg6, arg7) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14;
      r4 = arg5;
      r1 = {clientMessageId: null, input: null, attachments: null, mode: null};
      r2 = arg1;
      r1.clientMessageId = r2;
      r2 = arg2;
      r1.input = r2;
      r2 = arg3;
      r1.attachments = r2;
      r2 = arg4;
      r1.mode = r2;
      r0 = void 0;
      if (!(!(r4 === r0))) {
        r2 = {};
      } else {
        r3 = {prefix: null};
        r3.prefix = r4;
        r2 = r3;
      }
      r4 = arg6;
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      if (!(!(r4 === r0))) {
        r2 = {};
      } else {
        r3 = {exactText: null};
        r3.exactText = r4;
        r2 = r3;
      }
      r4 = arg7;
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      if (!(r4)) {
        r2 = {};
      } else {
        r3 = {modelSelection: null};
        r3.modelSelection = r4;
        r2 = r3;
      }
      r6 = r1;
      r5 = r2;
      r2 = H.spread(r6, r5);
      return r1;
    }, env);
  }

  // F16879 · sameAttachmentDraft
  function make16879(env) {
    return H.capture(function sameAttachmentDraft(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      r1 = H.scope(env);
      r3 = arg1;
      r2 = arg2;
      r1[0] = r2;
      r4 = r3.length;
      r2 = r2.length;
      if (!(!(r4 === r2))) {
        r2 = r3.every;
        r1 = make27314(r1);
        r1 = Reflect.apply(r2, r3, [r1]);
        return r1;
      }
      r0 = false;
      return r0;
    }, env);
  }

  // F16880 · retryMatchesDraft
  function make16880(env) {
    return H.capture(function retryMatchesDraft(arg1, arg2, arg3) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15;
      r3 = arg1;
      r0 = !r3;
      r1 = !r0;
      if (r1) {
        r4 = arg2;
        r2 = r3.input;
        r1 = r2 === r4;
      }
      if (r1) {
        r2 = arg3;
        r5 = r3.attachments;
        r3 = H.scope(env);
        r3[0] = r2;
        r6 = r5.length;
        r4 = r2.length;
        r2 = false;
        if (!(!(r6 === r4))) {
          r4 = r5.every;
          r3 = make27314(r3);
          r2 = Reflect.apply(r4, r5, [r3]);
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F16881 · errorCode
  function make16881(env) {
    return H.capture(function errorCode(arg1) {
      var r0, r1, r2, r3, r4;
      r3 = arg1;
      r2 = void 0;
      if (r3) {
        r2 = void 0;
        if (!(!(typeof r3 === "object"))) {
          r4 = "code";
          r1 = r4 in r3;
          r2 = void 0;
          if (r1) {
            r4 = r3.code;
            r2 = void 0;
            if (!(!(typeof r4 === "string"))) {
              r2 = r3.code;
            }
          }
        }
      }
      return r2;
    }, env);
  }

  // F16882 · httpStatusOf
  function make16882(env) {
    return H.capture(function httpStatusOf(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19;
      r6 = arg1;
      if (r6) {
        if (!(!(typeof r6 === "object"))) {
          r5 = r6.status;
          r1 = null;
          r4 = null;
          if (!(!(typeof r5 === "number"))) {
            r7 = globalThis;
            r8 = H.globalValue("Number");
            r7 = r8.isInteger;
            r7 = Reflect.apply(r7, r8, [r5]);
            r4 = null;
            if (r7) {
              r0 = 100;
              r2 = r5 >= r0;
              r4 = null;
              if (r2) {
                r0 = 599;
                r2 = r5 <= r0;
                r4 = null;
                if (r2) {
                  r4 = r5;
                }
              }
            }
          }
          if (!(!(r4 === r1))) {
            r5 = r6.i18nParams;
            r3 = r5 == r1;
            r2 = void 0;
            r7 = void 0;
            if (!(r3)) {
              r7 = r5.status;
            }
            r5 = null;
            if (!(!(typeof r7 === "number"))) {
              r8 = globalThis;
              r9 = H.globalValue("Number");
              r8 = r9.isInteger;
              r8 = Reflect.apply(r8, r9, [r7]);
              r5 = null;
              if (r8) {
                r0 = 100;
                r3 = r7 >= r0;
                r5 = null;
                if (r3) {
                  r0 = 599;
                  r3 = r7 <= r0;
                  r5 = null;
                  if (r3) {
                    r5 = r7;
                  }
                }
              }
            }
            if (!(!(r5 === r1))) {
              r7 = r6.code;
              if (!(!(typeof r7 === "string"))) {
                r8 = new RegExp("^http-(\\d{3})$", "");
                r7 = r8.exec;
                r6 = r6.code;
                r7 = Reflect.apply(r7, r8, [r6]);
                r6 = null;
                if (r7) {
                  r9 = globalThis;
                  r8 = H.globalValue("Number");
                  r7 = r7[1];
                  r8 = Reflect.apply(r8, r2, [r7]);
                  r7 = null;
                  if (!(!(typeof r8 === "number"))) {
                    r10 = H.globalValue("Number");
                    r9 = r10.isInteger;
                    r9 = Reflect.apply(r9, r10, [r8]);
                    r7 = null;
                    if (r9) {
                      r0 = 100;
                      r2 = r8 >= r0;
                      r7 = null;
                      if (r2) {
                        r0 = 599;
                        r2 = r8 <= r0;
                        r7 = null;
                        if (r2) {
                          r7 = r8;
                        }
                      }
                    }
                  }
                  r6 = r7;
                }
                return r6;
              }
              return r1;
            }
            return r5;
          }
          return r4;
        }
      }
      r1 = null;
      return r1;
    }, env);
  }

  // F16883 · retryableHttpStatus
  function make16883(env) {
    return H.capture(function retryableHttpStatus(arg1) {
      var r0, r1, r2, r3, r4;
      r4 = arg1;
      r0 = 408;
      r1 = r4 === r0;
      if (!(r1)) {
        r0 = 429;
        r1 = r4 === r0;
      }
      if (!(r1)) {
        r0 = 500;
        r2 = r4 >= r0;
        if (r2) {
          r0 = 599;
          r2 = r4 <= r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F16884 · isDefinitiveSendFailure
  function make16884(env) {
    return H.capture(function isDefinitiveSendFailure(arg1, arg2) {
      var r0, r1, r2, r3, r4;
      r2 = arg2;
      if (!(r2)) {
        r0 = true;
        return r0;
      }
      r2 = arg1;
      r0 = void 0;
      r3 = void 0;
      if (r2) {
        r3 = void 0;
        if (!(!(typeof r2 === "object"))) {
          r4 = "code";
          r1 = r4 in r2;
          r3 = void 0;
          if (r1) {
            r4 = r2.code;
            r3 = void 0;
            if (!(!(typeof r4 === "string"))) {
              r3 = r2.code;
            }
          }
        }
      }
      r0 = r3 !== r0;
      if (r0) {
        r2 = "timeout";
        r0 = r3 !== r2;
      }
      if (r0) {
        r2 = "response-unknown";
        r0 = r3 !== r2;
      }
      return r0;
    }, env);
  }

  // F16885 · parksInOutbox
  function make16885(env) {
    return H.capture(function parksInOutbox(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r6 = env;
      r5 = arg1;
      r4 = r6[2];
      r2 = void 0;
      r4 = Reflect.apply(r4, r2, [r5]);
      r1 = null;
      if (!(!(r4 === r1))) {
        r8 = void 0;
        if (r5) {
          r8 = void 0;
          if (!(!(typeof r5 === "object"))) {
            r7 = "code";
            r3 = r7 in r5;
            r8 = void 0;
            if (r3) {
              r7 = r5.code;
              r8 = void 0;
              if (!(!(typeof r7 === "string"))) {
                r8 = r5.code;
              }
            }
          }
        }
        r7 = "timeout";
        if (!(r8 === r7)) {
          r8 = void 0;
          if (r5) {
            r8 = void 0;
            if (!(!(typeof r5 === "object"))) {
              r7 = "code";
              r3 = r7 in r5;
              r8 = void 0;
              if (r3) {
                r7 = r5.code;
                r8 = void 0;
                if (!(!(typeof r7 === "string"))) {
                  r8 = r5.code;
                }
              }
            }
          }
          r7 = "network";
          if (!(r8 === r7)) {
            r1 = r5 == r1;
            r8 = void 0;
            if (!(r1)) {
              r8 = r5.i18nKey;
            }
            r5 = typeof r8 === "string";
            if (!(!(typeof r8 === "string"))) {
              r7 = r6[3];
              r6 = r7.has;
              r5 = Reflect.apply(r6, r7, [r8]);
            }
            return r5;
          }
          r1 = true;
          return r1;
        }
        r1 = true;
        return r1;
      }
      r0 = 408;
      r1 = r4 === r0;
      if (!(r1)) {
        r0 = 429;
        r1 = r4 === r0;
      }
      if (!(r1)) {
        r0 = 500;
        r2 = r4 >= r0;
        if (r2) {
          r0 = 599;
          r2 = r4 <= r0;
        }
        r1 = r2;
      }
      return r1;
    }, env);
  }

  // F16886 · blocksOutboxRetry
  function make16886(env) {
    return H.capture(function blocksOutboxRetry(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17;
      r7 = env;
      r6 = arg1;
      r8 = r7[2];
      r2 = void 0;
      r8 = Reflect.apply(r8, r2, [r6]);
      r1 = null;
      r1 = r8 !== r1;
      if (r1) {
        r0 = 400;
        r1 = r8 >= r0;
      }
      if (r1) {
        r0 = 500;
        r1 = r8 < r0;
      }
      if (r1) {
        r0 = 408;
        r3 = r8 === r0;
        if (!(r3)) {
          r0 = 429;
          r3 = r8 === r0;
        }
        if (!(r3)) {
          r0 = 500;
          r4 = r8 >= r0;
          if (r4) {
            r0 = 599;
            r4 = r8 <= r0;
          }
          r3 = r4;
        }
        r1 = !r3;
      }
      if (!(r1)) {
        r7 = r7[4];
        r7 = Reflect.apply(r7, r2, [r6]);
        if (!(r7)) {
          r7 = void 0;
          if (r6) {
            r7 = void 0;
            if (!(!(typeof r6 === "object"))) {
              r8 = "code";
              r1 = r8 in r6;
              r7 = void 0;
              if (r1) {
                r8 = r6.code;
                r7 = void 0;
                if (!(!(typeof r8 === "string"))) {
                  r7 = r6.code;
                }
              }
            }
          }
          r2 = r7 !== r2;
          if (r2) {
            r6 = "timeout";
            r2 = r7 !== r6;
          }
          if (r2) {
            r6 = "response-unknown";
            r2 = r7 !== r6;
          }
          return r2;
        }
        r2 = false;
        return r2;
      }
      r2 = true;
      return r2;
    }, env);
  }

  // F16887 · inflightOutboxInput
  function make16887(env) {
    return H.capture(function inflightOutboxInput(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r5 = arg1;
            r2 = r5.command;
            if (r2) { block = 283; continue; }
            r3 = env;
            r2 = {clientMessageId: null, deviceId: null, sessionId: null, text: null, attachments: null};
            r4 = r5.clientMessageId;
            r2.clientMessageId = r4;
            r4 = r5.deviceId;
            r2.deviceId = r4;
            r4 = r5.sessionId;
            r2.sessionId = r4;
            r4 = r5.text;
            r2.text = r4;
            r4 = r3[0];
            r3 = r3[1];
            r3 = r3[0];
            r1 = void 0;
            r3 = Reflect.apply(r4, r1, [r3]);
            r4 = r3.outboxAttachmentsOf;
            r3 = r5.attachments;
            r3 = Reflect.apply(r4, r1, [r3]);
            r2.attachments = r3;
            r3 = r5.mode;
            if (r3) { block = 117; continue; }
            r3 = {};
            block = 135; continue;
          case 117:
            r4 = {mode: null};
            r6 = r5.mode;
            r4.mode = r6;
            r3 = r4;
          case 135:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.seq;
            if (r3 === r1) { block = 165; continue; }
            r3 = r5.seq;
            r0 = 0;
            if (r3 > r0) { block = 169; continue; }
          case 165:
            r3 = {};
            block = 187; continue;
          case 169:
            r4 = {seq: null};
            r6 = r5.seq;
            r4.seq = r6;
            r3 = r4;
          case 187:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.subagentParentId;
            if (r3) { block = 210; continue; }
            r3 = {};
            block = 229; continue;
          case 210:
            r4 = {subagentParentId: null};
            r6 = r5.subagentParentId;
            r4.subagentParentId = r6;
            r3 = r4;
          case 229:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            r3 = r5.modelSelection;
            if (r3) { block = 252; continue; }
            r3 = {};
            block = 271; continue;
          case 252:
            r4 = {modelSelection: null};
            r5 = r5.modelSelection;
            r4.modelSelection = r5;
            r3 = r4;
          case 271:
            r8 = r2;
            r7 = r3;
            r3 = H.spread(r8, r7);
            return r2;
          case 283:
            r1 = null;
            return r1;
        }
      }
    }, env);
  }

  // F27314
  function make27314(env) {
    return H.capture(function fn27314(arg1, arg2) {
      var r0, r1, r2, r3, r4, r5;
      r3 = arg1;
      r2 = env;
      r4 = r2[0];
      r2 = arg2;
      r2 = r4[r2];
      r5 = r3.mediaType;
      r4 = r2.mediaType;
      r0 = r5 === r4;
      if (r0) {
        r5 = r3.name;
        r4 = r2.name;
        r0 = r5 === r4;
      }
      if (r0) {
        r5 = r3.uri;
        r4 = r2.uri;
        r0 = r5 === r4;
      }
      if (r0) {
        r3 = r3.data;
        r2 = r2.data;
        r0 = r3 === r2;
      }
      return r0;
    }, env);
  }

  return make2441(void 0);
};
