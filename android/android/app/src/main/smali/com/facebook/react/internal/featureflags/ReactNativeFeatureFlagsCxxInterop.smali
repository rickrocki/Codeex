.class public final Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;->INSTANCE:Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsCxxInterop;

    .line 7
    .line 8
    const-string v0, "react_featureflagsjni"

    .line 9
    .line 10
    invoke-static {v0}, Lcom/facebook/soloader/SoLoader;->l(Ljava/lang/String;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final native cdpInteractionMetricsEnabled()Z
.end method

.method public static final native commonTestFlag()Z
.end method

.method public static final native cxxNativeAnimatedEnabled()Z
.end method

.method public static final native dangerouslyForceOverride(Ljava/lang/Object;)Ljava/lang/String;
.end method

.method public static final native dangerouslyReset()V
.end method

.method public static final native defaultTextToOverflowHidden()Z
.end method

.method public static final native deferTextInputTruncationIOS()Z
.end method

.method public static final native disableEarlyViewCommandExecution()Z
.end method

.method public static final native disableIdleEventDispatchFrameCallbackRearmAndroid()Z
.end method

.method public static final native disableIdleMountItemFrameCallbackRearmAndroid()Z
.end method

.method public static final native disableImageViewPreallocationAndroid()Z
.end method

.method public static final native disableMountItemReorderingAndroid()Z
.end method

.method public static final native disableSubviewClippingAndroid()Z
.end method

.method public static final native disableTextLayoutManagerCacheAndroid()Z
.end method

.method public static final native disableViewPreallocationAndroid()Z
.end method

.method public static final native enableAccessibilityOrder()Z
.end method

.method public static final native enableAccumulatedUpdatesInRawPropsAndroid()Z
.end method

.method public static final native enableAndroidAutoOffscreenCompositingForElevation()Z
.end method

.method public static final native enableAndroidTextMeasurementOptimizations()Z
.end method

.method public static final native enableAsyncDiskCacheCheckInMultiSourceImageAndroid()Z
.end method

.method public static final native enableBridgelessArchitecture()Z
.end method

.method public static final native enableCppPropsIteratorSetter()Z
.end method

.method public static final native enableCustomFocusSearchOnClippedElementsAndroid()Z
.end method

.method public static final native enableDestroyShadowTreeRevisionAsync()Z
.end method

.method public static final native enableDoubleMeasurementFixAndroid()Z
.end method

.method public static final native enableEagerRootViewAttachment()Z
.end method

.method public static final native enableExclusivePropsUpdateAndroid()Z
.end method

.method public static final native enableFabricCommitBranching()Z
.end method

.method public static final native enableFabricCommitBranchingMergeOnMainThread()Z
.end method

.method public static final native enableFabricLogs()Z
.end method

.method public static final native enableFlexboxAutoMinSizeInStrictMode()Z
.end method

.method public static final native enableFollowUpMountItemDispatchAndroid()Z
.end method

.method public static final native enableIOSCompressedTextFrameAdjustment()Z
.end method

.method public static final native enableIOSTextBaselineOffsetPerLine()Z
.end method

.method public static final native enableIOSViewClipToPaddingBox()Z
.end method

.method public static final native enableImagePrefetchingAndroid()Z
.end method

.method public static final native enableImageTransparentTintColor()Z
.end method

.method public static final native enableImmediateUpdateModeForContentOffsetChanges()Z
.end method

.method public static final native enableImperativeEvents()Z
.end method

.method public static final native enableImperativeFocus()Z
.end method

.method public static final native enableInteropViewManagerClassLookUpOptimizationIOS()Z
.end method

.method public static final native enableIntersectionObserverByDefault()Z
.end method

.method public static final native enableKeyEvents()Z
.end method

.method public static final native enableLayoutAnimationsOnAndroid()Z
.end method

.method public static final native enableLayoutAnimationsOnIOS()Z
.end method

.method public static final native enableModuleArgumentNSNullConversionIOS()Z
.end method

.method public static final native enableMountingCoordinatorPullModelAndroid()Z
.end method

.method public static final native enableMutationObserverByDefault()Z
.end method

.method public static final native enableNativeCSSParsing()Z
.end method

.method public static final native enablePreallocatedPropsDiffOnInsertAndroid()Z
.end method

.method public static final native enablePreparedTextLayout()Z
.end method

.method public static final native enablePropsUpdateReconciliationAndroid()Z
.end method

.method public static final native enableResizeObserverByDefault()Z
.end method

.method public static final native enableSwiftUIBasedFilters()Z
.end method

.method public static final native enableViewCulling()Z
.end method

.method public static final native enableViewRecycling()Z
.end method

.method public static final native enableViewRecyclingForImage()Z
.end method

.method public static final native enableViewRecyclingForScrollView()Z
.end method

.method public static final native enableViewRecyclingForText()Z
.end method

.method public static final native enableViewRecyclingForView()Z
.end method

.method public static final native enableVirtualViewContainerStateExperimental()Z
.end method

.method public static final native fixBorderlessRippleAndroid()Z
.end method

.method public static final native fixMappingOfEventPrioritiesBetweenFabricAndReact()Z
.end method

.method public static final native fixTextLayoutOnPixelDensityChange()Z
.end method

.method public static final native fixYogaFlexBasisFitContentInMainAxis()Z
.end method

.method public static final native fuseboxAssertSingleHostState()Z
.end method

.method public static final native fuseboxEnabledRelease()Z
.end method

.method public static final native fuseboxFrameRecordingEnabled()Z
.end method

.method public static final native fuseboxScreenshotCaptureEnabled()Z
.end method

.method public static final native fuseboxWebSocketEventsEnabled()Z
.end method

.method public static final native keepTimersRunningWhileHostPausedAndroid()Z
.end method

.method public static final native optimizedAnimatedPropUpdates()Z
.end method

.method public static final native override(Ljava/lang/Object;)V
.end method

.method public static final native overrideBySynchronousMountPropsAtMountingAndroid()Z
.end method

.method public static final native perfIssuesEnabled()Z
.end method

.method public static final native perfMonitorV2Enabled()Z
.end method

.method public static final native preparedTextCacheSize()D
.end method

.method public static final native preventShadowTreeCommitExhaustion()Z
.end method

.method public static final native redBoxV2Android()Z
.end method

.method public static final native redBoxV2IOS()Z
.end method

.method public static final native shouldPressibilityUseW3CPointerEventsForHover()Z
.end method

.method public static final native shouldTriggerResponderTransferOnScrollAndroid()Z
.end method

.method public static final native skipActivityIdentityAssertionOnHostPause()Z
.end method

.method public static final native skipUnchangedChildrenInDifferentiator()Z
.end method

.method public static final native syncAndroidClipBoundsWithOverflow()Z
.end method

.method public static final native traceTurboModulePromiseRejectionsOnAndroid()Z
.end method

.method public static final native updateRuntimeShadowNodeReferencesOnCommit()Z
.end method

.method public static final native updateRuntimeShadowNodeReferencesOnCommitThread()Z
.end method

.method public static final native useAlwaysAvailableJSErrorHandling()Z
.end method

.method public static final native useFabricInterop()Z
.end method

.method public static final native useNativeViewConfigsInBridgelessMode()Z
.end method

.method public static final native useNestedScrollViewAndroid()Z
.end method

.method public static final native useSharedAnimatedBackend()Z
.end method

.method public static final native useTraitHiddenOnAndroid()Z
.end method

.method public static final native useTurboModuleInterop()Z
.end method

.method public static final native useWindowDensityForDisplayMetricsAndroid()Z
.end method

.method public static final native viewCullingOutsetRatio()D
.end method

.method public static final native viewTransitionEnabled()Z
.end method

.method public static final native viewTransitionUseHardwareBitmapAndroid()Z
.end method

.method public static final native virtualViewPrerenderRatio()D
.end method
