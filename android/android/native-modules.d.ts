/**
 * Native bridge facades recovered from the 603 DEX declarations.
 * Parameter names and nullability are not retained. Async result types are unknown.
 * Optional modules can depend on the running device or channel.
 */
export interface PilotNativeModules {
  /** AppMetaModule via AppMetaPackage */
  readonly "DSHAppMeta"?: {
    "getBuildMetadata"(): string;
    "getDeviceProfile"(): string;
    "getLastExitReason"(): string;
  };

  /** BrowserLauncherModule via BrowserLauncherPackage */
  readonly "DSHBrowser"?: {
    "close"(): void;
    "getInitialUrl"(): string;
    "isWindowFocused"(): boolean;
    "minimize"(): void;
    "open"(a1: string): Promise<unknown>;
  };

  /** CadenceModule via CadencePackage */
  readonly "DSHCadence"?: {
    "addListener"(a1: string): void;
    "cancelRecovery"(): void;
    "finishRecovery"(a1: string, a2: number): void;
    "recover"(a1: string): void;
    "removeListeners"(a1: number): void;
    "setJobs"(a1: string): void;
    "stop"(): void;
  };

  /** CipherModule via CipherPackage */
  readonly "DSHCipher"?: {
    "encodeText"(a1: Record<string, unknown>): Promise<unknown>;
    "openDown"(a1: Record<string, unknown>): Promise<unknown>;
    "openFile"(a1: Record<string, unknown>): Promise<unknown>;
    "randomBytes"(a1: number): ArrayBuffer;
    "sealUp"(a1: Record<string, unknown>): Promise<unknown>;
  };

  /** CompositionModule via CompositionPackage */
  readonly "DSHComposition"?: {
    "isComposing"(): Promise<unknown>;
  };

  /** DevMetroModule via DevMetroPackage */
  readonly "DSHDevMetro"?: {
    "save"(a1: Record<string, unknown>): Promise<unknown>;
    "status"(): Promise<unknown>;
  };

  /** DevSupportModule via DevSupportPackage */
  readonly "DSHDevSupport"?: {
    "setSkipDevSupport"(a1: boolean): Promise<unknown>;
  };

  /** DownloaderModule via DownloaderPackage */
  readonly "DSHDownloader"?: {
    "addListener"(a1: string): void;
    "cancel"(a1: string): void;
    "concatParts"(a1: readonly unknown[], a2: string): Promise<unknown>;
    "copyFile"(a1: string, a2: string): Promise<unknown>;
    "listPending"(): Promise<unknown>;
    "readSliceBytes"(a1: string, a2: number, a3: number): ArrayBuffer;
    "removeListeners"(a1: number): void;
    "start"(a1: string): Promise<unknown>;
    "writeBytes"(a1: ArrayBuffer, a2: string): Promise<unknown>;
  };

  /** EntryModule via EntryPackage */
  readonly "DSHEntryLinks"?: {
    "addListener"(a1: string): void;
    "removeListeners"(a1: number): void;
    "setEntryState"(a1: string): void;
    "takePendingProcessText"(): Promise<unknown>;
    "takePendingTarget"(): Promise<unknown>;
  };

  /** ExtensionLauncherModule via ExtensionLauncherPackage */
  readonly "DSHExtension"?: {
    "close"(): void;
    "minimize"(): void;
    "open"(a1: string): Promise<unknown>;
  };

  /** FilePickerModule via FilePickerPackage */
  readonly "DSHFilePicker"?: {
    "pickFiles"(): Promise<unknown>;
    "saveFile"(a1: string, a2: string): Promise<unknown>;
    "saveFileFromPath"(a1: string, a2: string): Promise<unknown>;
  };

  /** FoldModule via FoldPackage */
  readonly "DSHFold"?: {
    "addListener"(a1: string): void;
    "getFolds"(): Promise<unknown>;
    "removeListeners"(a1: number): void;
  };

  /** DSHFontsModule via DSHFontsPackage */
  readonly "DSHFonts"?: {
    "list"(): Promise<unknown>;
  };

  /** FrameTraceModule via FrameTracePackage */
  readonly "DSHFrameTrace"?: {
    "drainAction"(a1: number): Promise<unknown>;
    "finishAction"(a1: number): Promise<unknown>;
    "pauseAction"(a1: boolean): void;
    "startAction"(a1: number, a2: boolean): void;
    "watchMediaPicker"(a1: number): void;
  };

  /** DSHGoogleAuthModule via DSHGoogleAuthPackage */
  readonly "DSHGoogleAuth"?: {
    "getCurrentUser"(): Promise<unknown>;
    "signIn"(): Promise<unknown>;
    "signOut"(): Promise<unknown>;
  };

  /** HapticModule via HapticPackage */
  readonly "DSHHaptic"?: {
    "isSupported"(): boolean;
    "play"(a1: string): void;
  };

  /** ImageSaveModule via ImageSavePackage */
  readonly "DSHImageSave"?: {
    "saveImageBytes"(a1: ArrayBuffer, a2: string, a3: string): Promise<unknown>;
  };

  /** InstallerModule via InstallerPackage */
  readonly "DSHInstaller"?: {
    "canInstallPackages"(): boolean;
    "installApk"(a1: string): void;
    "openInstallPermissionSettings"(): void;
  };

  /** KeepAliveModule via KeepAlivePackage */
  readonly "DSHKeepAlive"?: {
    "cleanStaleNotificationChannels"(): Promise<unknown>;
    "clearNotificationDebugLog"(): void;
    "clearTaskNotifications"(a1: string, a2: string): void;
    "getInitialNotificationDeviceId"(): Promise<unknown>;
    "getInitialNotificationSession"(): Promise<unknown>;
    "getLivePreview"(): Promise<unknown>;
    "getLiveUpdateStatus"(): Promise<unknown>;
    "getNotificationDebugInfo"(): Promise<unknown>;
    "getNotificationDebugLog"(): Promise<unknown>;
    "getNotificationSnapshot"(): Promise<unknown>;
    "getPendingCards"(): Promise<unknown>;
    "getPermissionSnapshot"(): Promise<unknown>;
    "notifyDone"(a1: string, a2: string, a3: string): void;
    "notifyFeedbackReply"(a1: string, a2: string): void;
    "notifyTaskEventAfter"(a1: string, a2: number, a3: string, a4: string, a5: string, a6: string): void;
    "openPermissionSettings"(a1: string, a2: string): Promise<unknown>;
    "prepareLiveCard"(a1: string): void;
    "probePromotion"(): Promise<unknown>;
    "setActiveSession"(a1: string, a2: string): void;
    "setAppForeground"(a1: boolean): void;
    "setDebugIslandCycle"(a1: boolean): void;
    "setLanguage"(a1: string): void;
    "setLiveUpdateEnabled"(a1: boolean): void;
    "startTaskMonitor"(a1: string): Promise<unknown>;
    "stopTaskMonitor"(): void;
  };

  /** KeepScreenOnModule via KeepScreenOnPackage */
  readonly "DSHKeepScreen"?: {
    "acquire"(): void;
    "release"(): void;
  };

  /** KeyboardModule via KeyboardPackage */
  readonly "DSHKeyboard"?: {
    "addListener"(a1: string): void;
    "removeListener"(a1: string): void;
    "setCapture"(a1: boolean): void;
  };

  /** KeyboardDockModule via KeyboardDockPackage */
  readonly "DSHKeyboardDock"?: {
    "addListener"(a1: string): void;
    "attach"(a1: number, a2: Record<string, unknown>): void;
    "detach"(a1: number): void;
    "removeListeners"(a1: number): void;
    "update"(a1: number, a2: Record<string, unknown>): void;
  };

  /** LanDiscoveryModule via LanDiscoveryPackage */
  readonly "DSHLanDiscovery"?: {
    "discover"(a1: number): Promise<unknown>;
  };

  /** MqttBridgeModule via MqttBridgePackage */
  readonly "DSHMQTT"?: {
    "startAsync"(a1: string, a2: string): Promise<unknown>;
    "stop"(a1: number): number;
  };

  /** MediaPlayerModule via MediaPlayerPackage */
  readonly "DSHMediaPlayer"?: {
    "addListener"(a1: string): void;
    "failSource"(a1: Record<string, unknown>): Promise<unknown>;
    "open"(a1: Record<string, unknown>): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "supplyRange"(a1: Record<string, unknown>): Promise<unknown>;
  };

  /** NetProbeModule via NetProbePackage */
  readonly "DSHNetProbe"?: {
    "probe"(a1: readonly unknown[], a2: number, a3: number): Promise<unknown>;
  };

  /** NetSchedulerModule via NetSchedulerPackage */
  readonly "DSHNetScheduler"?: {
    "acquire"(a1: string): Promise<unknown>;
    "cancel"(a1: string): void;
    "configure"(a1: string): void;
    "release"(a1: string): void;
    "request"(a1: string, a2: number): Promise<unknown>;
    "setPolicy"(a1: string): void;
    "stats"(): Promise<unknown>;
  };

  /** OpenFileModule via OpenFilePackage */
  readonly "DSHOpenFile"?: {
    "openFile"(a1: string, a2: string, a3: string): Promise<unknown>;
  };

  /** OrientationModule via OrientationPackage */
  readonly "DSHOrientation"?: {
    "isLargeScreen"(): boolean;
    "isLocked"(): boolean;
    "isPortraitLocked"(): boolean;
    "setLocked"(a1: boolean): void;
    "setPortraitLocked"(a1: boolean): void;
  };

  /** DSHOutboxModule via OutboxPackage */
  readonly "DSHOutbox"?: {
    "addListener"(a1: string): void;
    "appendEntry"(a1: string): void;
    "clear"(): void;
    "getState"(): Promise<unknown>;
    "readEntries"(): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "retryNow"(a1: string): void;
    "settleLease"(a1: string): void;
    "sync"(a1: string): void;
  };

  /** P2PModule via P2PPackage */
  readonly "DSHP2P"?: {
    "candidates"(a1: number): string;
    "diagnose"(a1: number): Promise<unknown>;
    "newKeyPair"(): string;
    "path"(a1: number): string;
    "publicKey"(a1: string): string;
    "start"(a1: string, a2: string, a3: string, a4: string, a5: number): string;
    "startAsync"(a1: string, a2: string, a3: string, a4: string, a5: number): Promise<unknown>;
    "stop"(a1: number): number;
    "updateCandidates"(a1: number, a2: string, a3: string): Promise<unknown>;
  };

  /** PhotoPrepModule via PhotoPrepPackage */
  readonly "DSHPhotoPrep"?: {
    "decodeRegion"(a1: string, a2: Record<string, unknown>): Promise<unknown>;
    "prepare"(a1: string, a2: string, a3: Record<string, unknown>): Promise<unknown>;
  };

  /** PreviewModule via PreviewPackage */
  readonly "DSHPreview"?: {
    "clearAssetCache"(): Promise<unknown>;
    "start"(a1: Record<string, unknown>): Promise<unknown>;
    "status"(): Promise<unknown>;
    "stop"(): Promise<unknown>;
  };

  /** QRCodeModule via QRCodePackage */
  readonly "DSHQRCode"?: {
    "decodeQrImage"(a1: string): Promise<unknown>;
  };

  /** QrEncodeModule via QrEncodePackage */
  readonly "DSHQrEncode"?: {
    "encodeQr"(a1: string, a2: number): Promise<unknown>;
  };

  /** QrScanModule via QrScanPackage */
  readonly "DSHQrScan"?: {
    "scan"(a1: Record<string, unknown>): Promise<unknown>;
  };

  /** RecentPhotoModule via RecentPhotoPackage */
  readonly "DSHRecentPhoto"?: {
    "addListener"(a1: string): void;
    "latestAlbumPhoto"(a1: number): Promise<unknown>;
    "removeListeners"(a1: number): void;
  };

  /** AudioRecorderModule via AudioRecorderPackage */
  readonly "DSHRecorder"?: {
    "addListener"(a1: string): void;
    "cancel"(): Promise<unknown>;
    "cancelStream"(): Promise<unknown>;
    "closeSocket"(): Promise<unknown>;
    "openSocket"(a1: string, a2: Record<string, unknown>): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "requestPermission"(): Promise<unknown>;
    "sendBinary"(a1: string): Promise<unknown>;
    "sendText"(a1: string): Promise<unknown>;
    "start"(a1: string): Promise<unknown>;
    "startStream"(): Promise<unknown>;
    "stop"(): Promise<unknown>;
    "stopStream"(): Promise<unknown>;
  };

  /** RestartModule via RestartPackage */
  readonly "DSHRestart"?: {
    "restartApp"(): void;
  };

  /** ScrollAnchorModule via ScrollAnchorPackage */
  readonly "DSHScrollAnchor"?: {
    "attach"(a1: number): void;
    "attachReading"(a1: number): void;
    "detach"(): void;
    "detachReading"(a1: number): void;
    "discardReadingDebt"(): void;
    "setEnabled"(a1: boolean): void;
    "setReadingAnchoring"(a1: boolean): void;
    "setReadingCoasting"(a1: boolean): void;
    "setReadingFollow"(a1: boolean): void;
    "setReadingPaused"(a1: boolean): void;
  };

  /** SettledLogModule via SettledLogPackage */
  readonly "DSHSettledLog"?: {
    "append"(a1: string, a2: string, a3: string, a4: number, a5: boolean): void;
    "clear"(a1: string, a2: string): void;
    "drain"(a1: string, a2: string): Promise<unknown>;
  };

  /** ShareOutModule via ShareOutPackage */
  readonly "DSHShareOut"?: {
    "listTargets"(a1: string): Promise<unknown>;
    "shareFile"(a1: string, a2: string): Promise<unknown>;
    "shareFileTo"(a1: string, a2: string, a3: string): Promise<unknown>;
  };

  /** ShareReceiverModule via ShareReceiverPackage */
  readonly "DSHShareReceiver"?: {
    "ackPendingShares"(a1: readonly unknown[]): void;
    "addListener"(a1: string): void;
    "getPendingShares"(): Promise<unknown>;
    "removeListeners"(a1: number): void;
  };

  /** SpeakModule via SpeakPackage */
  readonly "DSHSpeak"?: {
    "beginSession"(): void;
    "endSession"(): void;
    "isAvailable"(): boolean;
    "playWav"(a1: string): Promise<unknown>;
    "stop"(): void;
  };

  /** StartupModule via StartupPackage */
  readonly "DSHStartup"?: {
    "hide"(): void;
    "setTheme"(a1: string): void;
    "setThemePreference"(a1: string): void;
  };

  /** StreamModule via StreamPackage */
  readonly "DSHStream"?: {
    "acknowledge"(a1: number): void;
    "addListener"(a1: string): void;
    "removeListeners"(a1: number): void;
    "setActive"(a1: string, a2: boolean): void;
    "start"(a1: string, a2: string, a3: Record<string, unknown>): void;
    "startDecoded"(a1: string, a2: string, a3: Record<string, unknown>, a4: string): void;
    "startRequest"(a1: string, a2: string): void;
    "stop"(a1: string): void;
  };

  /** SystemBackModule via SystemBackPackage */
  readonly "DSHSystemBack"?: {
    "addListener"(a1: string): void;
    "removeListeners"(a1: number): void;
    "setIntercepting"(a1: boolean): void;
  };

  /** TailcatModule via TailcatPackage */
  readonly "DSHTailcat"?: {
    "diagnose"(a1: number): Promise<unknown>;
    "newClientKey"(): string;
    "path"(a1: number): Promise<unknown>;
    "publicKey"(a1: string): string;
    "start"(a1: string, a2: string, a3: number): string;
    "stop"(a1: number): number;
  };

  /** DSHTelegramLoginModule via DSHTelegramLoginPackage */
  readonly "DSHTelegramLogin"?: {
    "signIn"(): Promise<unknown>;
  };

  /** TextSelectionClearModule via TextSelectionClearPackage */
  readonly "DSHTextSelectionClear"?: {
    "clearSelection"(): void;
  };

  /** ThemeRevealModule via ThemeRevealPackage */
  readonly "DSHThemeReveal"?: {
    "cancel"(): void;
    "prepare"(a1: number, a2: number): Promise<unknown>;
    "reveal"(a1: number): Promise<unknown>;
  };

  /** DSHUploadModule via DSHUploadPackage */
  readonly "DSHUpload"?: {
    "acknowledge"(a1: string): Promise<unknown>;
    "addListener"(a1: string): void;
    "cancel"(a1: string): void;
    "query"(a1: string): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "start"(a1: string): Promise<unknown>;
  };

  /** DSHVoiceNoteModule via DSHVoiceNotePackage */
  readonly "DSHVoiceNote"?: {
    "addListener"(a1: string): void;
    "pause"(): void;
    "play"(a1: Record<string, unknown>): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "stop"(): void;
  };

  /** VoiceOnDeviceModule via VoiceOnDevicePackage */
  readonly "DSHVoiceOnDevice"?: {
    "addListener"(a1: string): void;
    "cancelStream"(): Promise<unknown>;
    "detectLanguage"(a1: string): Promise<unknown>;
    "enrollSpeaker"(a1: string, a2: string): Promise<unknown>;
    "feedPcm"(a1: string): Promise<unknown>;
    "feedVad"(a1: string): Promise<unknown>;
    "getStatus"(): Promise<unknown>;
    "identifySpeaker"(a1: string, a2: number): Promise<unknown>;
    "loadModel"(a1: string): Promise<unknown>;
    "punctuate"(a1: string): Promise<unknown>;
    "removeListeners"(a1: number): void;
    "startStream"(a1: string): Promise<unknown>;
    "startVad"(a1: string): Promise<unknown>;
    "stopStream"(): Promise<unknown>;
    "stopVad"(): Promise<unknown>;
    "transcribeFile"(a1: string): Promise<unknown>;
    "unloadModel"(a1: string): Promise<unknown>;
    "verifySpeaker"(a1: string, a2: string, a3: number): Promise<unknown>;
  };

  /** DebugProfilerModule via DebugProfilerPackage */
  readonly "DshDebugProfiler"?: {
    "dump"(): void;
    "start"(): void;
  };

}
