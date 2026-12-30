// Metro 1553 · useChatLocalImage
module.exports = function(H) {
  // F1554
  function make1554(env) {
    return H.capture(function module1553(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      scope[0] = metroRequire;
      scope[1] = dependencies;
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.ChatLocalImageProvider = make11307(scope);
      exports.useChatLocalImage = make11308(scope);
      const value2 = dependencies[0];
      const imported = metroRequire(value2);
      const get_default = imported.default;
      const value3 = dependencies[1];
      const imported2 = metroRequire(value3);
      const value4 = Reflect.apply(get_default, imported, [imported2]);
      scope[2] = value4;
      const value5 = dependencies[2];
      const imported3 = metroRequire(value5);
      scope[3] = imported3;
      const get_createContext = value4.createContext;
      const value6 = get_createContext(void 0);
      scope[4] = value6;
      return void 0;
    }, env);
  }

  // F11307 · ChatLocalImageProvider
  function make11307(env) {
    return H.capture(function ChatLocalImageProvider(arg1) {
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r3 = env;
            r2 = arg1;
            r5 = r3[0];
            r4 = r3[1];
            r4 = r4[3];
            r1 = void 0;
            r4 = Reflect.apply(r5, r1, [r4]);
            r4 = r4.c;
            r0 = 3;
            r4 = Reflect.apply(r4, r1, [r0]);
            r6 = r2.api;
            r5 = r2.children;
            r2 = r4[0];
            if (!(r2 === r6)) { block = 70; continue; }
            r2 = r4[1];
            if (!(r2 === r5)) { block = 70; continue; }
            r2 = r4[2];
            block = 132; continue;
          case 70:
            r7 = r3[3];
            r8 = r7.jsx;
            r3 = r3[4];
            r7 = r3.Provider;
            r3 = {value: null, children: null};
            r3.value = r6;
            r3.children = r5;
            r3 = Reflect.apply(r8, r1, [r7, r3]);
            r0 = 0;
            r4[r0] = r6;
            r0 = 1;
            r4[r0] = r5;
            r0 = 2;
            r4[r0] = r3;
            r2 = r3;
          case 132:
            return r2;
        }
      }
    }, env);
  }

  // F11308 · useChatLocalImage
  function make11308(env) {
    return H.capture(function useChatLocalImage(arg1, arg2, arg3) {
      const thumbnails = require('../../pilotThumbnails');
      let resource;
      var r0, r1, r2, r3, r4, r5, r6, r7, r8, r9, r10, r11, r12, r13;
      var r14, r15, r16, r17, r18, r19, r20, r21, r22, r23, r24, r25, r26;
      var block = 0;
      for (;;) {
        switch (block) {
          case 0:
            r6 = env;
            r12 = arg1;
            r11 = arg2;
            r13 = arg3;
            r10 = r6[0];
            r5 = r6[1];
            r7 = r5[3];
            r1 = void 0;
            r7 = Reflect.apply(r10, r1, [r7]);
            r7 = r7.c;
            r0 = 11;
            r7 = Reflect.apply(r7, r1, [r0]);
            r8 = r6[2];
            r8 = r8.useContext;
            r6 = r6[4];
            r9 = Reflect.apply(r8, r1, [r6]);
            r6 = r7[0];
            if (!(r6 === r13)) { block = 93; continue; }
            r6 = r7[1];
            if (!(r6 === r12)) { block = 93; continue; }
            r6 = r7[2];
            if (!(r6 === r11)) { block = 93; continue; }
            r8 = r7[3];
            block = 153; continue;
          case 93:
            r6 = void 0;
            if (!r12) { block = 123; continue; }
            r14 = {id: null, width: null, height: null};
            r14.id = r12;
            r14.width = r11;
            r14.height = r13;
            r6 = r14;
          case 123:
            r0 = 0;
            r7[r0] = r13;
            r0 = 1;
            r7[r0] = r12;
            r0 = 2;
            r7[r0] = r11;
            r0 = 3;
            r7[r0] = r6;
            r8 = r6;
          case 153:
            r6 = r5[4];
            r6 = Reflect.apply(r10, r1, [r6]);
            r6 = r6.useImageResource;
            r5 = r5[5];
            r5 = Reflect.apply(r10, r1, [r5]);
            r5 = r5.localImageResource;
            r2 = void 0;
            if (!r9) { block = 190; continue; }
            r2 = null;
          case 190:
            r19 = void 0;
            r18 = r5;
            r17 = r2;
            r16 = r8;
            r15 = r9;
            resource = thumbnails.previewFor(r18, r15, r16);
            r5 = Reflect.apply(r6, r19, [resource, r17, r16, r15]);
            r8 = r5.view;
            r11 = r5.retry;
            r10 = r5.retrying;
            r2 = null;
            r3 = r8 == r2;
            r9 = void 0;
            if (r3) { block = 242; continue; }
            r9 = r8.uri;
          case 242:
            r3 = r8 == r2;
            r6 = void 0;
            if (r3) { block = 256; continue; }
            r6 = r8.phase;
          case 256:
            r5 = "missing";
            r3 = r6 === r5;
            if (!r3) { block = 277; continue; }
            r5 = r8.retryAt;
            r3 = r5 === r1;
          case 277:
            r2 = r8 == r2;
            r6 = void 0;
            if (r2) { block = 291; continue; }
            r6 = r8.phase;
          case 291:
            r5 = "tooLarge";
            r2 = r6 === r5;
            r5 = r7[4];
            if (!(r5 === r11)) { block = 353; continue; }
            r5 = r7[5];
            if (!(r5 === r10)) { block = 353; continue; }
            r5 = r7[6];
            if (!(r5 === r9)) { block = 353; continue; }
            r5 = r7[7];
            if (!(r5 === r3)) { block = 353; continue; }
            r5 = r7[8];
            if (!(r5 === r2)) { block = 353; continue; }
            r5 = r7[9];
            if (!(r5 === r8)) { block = 353; continue; }
            r5 = r7[10];
            block = 439; continue;
          case 353:
            r6 = {uri: null, retrying: null, failed: null, tooLarge: null, retry: null, view: null};
            r6.uri = r9;
            r6.retrying = r10;
            r6.failed = r3;
            r6.tooLarge = r2;
            r6.retry = r11;
            r6.view = r8;
            r0 = 4;
            r7[r0] = r11;
            r0 = 5;
            r7[r0] = r10;
            r0 = 6;
            r7[r0] = r9;
            r0 = 7;
            r7[r0] = r3;
            r0 = 8;
            r7[r0] = r2;
            r0 = 9;
            r7[r0] = r8;
            r0 = 10;
            r7[r0] = r6;
            r5 = r6;
          case 439:
            if (r16 && resource !== r18) {
              const full = r18, src = r16, client = r15;
              return {...r5, openOriginal: open => thumbnails.openOriginal(full,null,src,client,open)};
            }
            return r5;
        }
      }
    }, env);
  }

  return make1554(void 0);
};
