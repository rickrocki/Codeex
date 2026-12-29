// Legacy navigation records and recovered dependency slots can still point
// at removed screens. They cannot open another window or load executable content.
module.exports = () => function retiredScreens(global, requireModule, importDefault, importAll, module, exports) {
  const empty = () => null;
  const ignored = () => {};
  Object.assign(exports, {
    __esModule: true, default: empty,
    ExtensionScreen: empty, RightRail: empty, LocalAgentHome: empty, LocalAgentChatRoute: empty,
    RemoteExtensionsProvider: ({children}) => children,
    readInstalled: async () => [], resolveInstalled: async () => null,
    extensionWindowCapable: () => false, openExtensionWindow: async () => false,
    readExtensionWindowPreference: async () => false, subscribeExtensionWindow: () => ignored,
    ensureLocalAgentConfigLoaded: async () => {}, consumeLocalAgentChatIntent: empty,
    localChatForIntent: empty, useLocalChatSessionSource: empty, useLocalChatPageRuntime: empty,
  });
};
