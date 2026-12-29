// The Android host installs complete, verified releases. Old onboarding and
// device views still ask whether a separate JS update is pending.
module.exports = () => function bundledClient(global, requireModule, importDefault, importAll, module, exports) {
  const idle = async () => null;
  const update = {info: null, checking: false, msg: '', check: idle, clear() {}};
  Object.assign(exports, {
    __esModule: true, default: () => null, useUpdateCheck: () => update,
    getCurrentOtaAssetUri: idle, checkForUpdates: idle, downloadUpdate: idle,
    requestUpdateCheck() {}, requestUpdateModal() {}, markOtaActivated: idle,
    reportRollbackIfAny: idle, recordInstalledBuild: idle, cleanupStaleUpdateFiles: idle,
    clearUpdateResidues: idle, updateResidueBytes: async () => 0,
  });
};
