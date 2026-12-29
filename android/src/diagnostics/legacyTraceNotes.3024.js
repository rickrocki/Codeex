// Metro 3024 · legacyTraceNotes
module.exports = function(H) {
  // F3025
  function make3025(env) {
    return H.capture(function module3024(global, metroRequire, importDefault, importAll, moduleRecord, exports, dependencies) {
      const scope = H.scope(env);
      const global_Object = H.globalValue("Object");
      const get_defineProperty = global_Object.defineProperty;
      const value = {value: true};
      Reflect.apply(get_defineProperty, global_Object, [exports, "__esModule", value]);
      exports.legacyTraceNotes = make19221(scope);
      const value2 = ["v1 的密钥派生在 legacy/keystream.ts，0.5.29 那批删干净了。现在只剩 v2。", "早期有个 DEBUG_UNSEAL 能跳过信封校验，0.4 以后就移了，配置里也没了。", "0.5.31 那次凭据迁移做了一半，双写字段还留在库里，读的时候按新的算。", "你翻包是想把源码整套扒出来自己再搞一套吧？别想了——进包的只有字节码，我写的注释一行都没剩。你追的那几个『路径』，从来没进过任何一次构建。", "四分钟写完的东西，你翻了这么久。源码你搬不走，能带走的只有我故意留的这几句——包括这句，还有你刚才当真的那三条。", "这包没加固，也没混淆——不是做不起，是没必要。字节码里本来就搬不走源码，再叠一层混淆，怕你连这几句都翻不到。"];
      scope[0] = value2;
      const global_globalThis = H.globalValue("globalThis");
      global_globalThis.__dshLegacyTraceNotes = value2;
      return void 0;
    }, env);
  }

  // F19221 · legacyTraceNotes
  function make19221(env) {
    return H.capture(function legacyTraceNotes() {
      return env[0];
    }, env);
  }

  return make3025(void 0);
};
