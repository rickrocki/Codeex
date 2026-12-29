.class public final Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint$WhenMappings;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;

.field private static releaseLevel:Lcom/facebook/react/common/ReleaseLevel;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->INSTANCE:Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;

    .line 7
    .line 8
    sget-object v0, Lcom/facebook/react/common/ReleaseLevel;->STABLE:Lcom/facebook/react/common/ReleaseLevel;

    .line 9
    .line 10
    sput-object v0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->releaseLevel:Lcom/facebook/react/common/ReleaseLevel;

    .line 11
    .line 12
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

.method public static final load()V
    .locals 1

    .line 1
    sget-object v0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->INSTANCE:Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->getDefaultFeatureFlagsProvider$ReactAndroid()Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsProvider;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-static {v0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->override(Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsProvider;)V

    .line 8
    .line 9
    .line 10
    invoke-static {}, Lcom/facebook/react/defaults/DefaultSoLoader;->maybeLoadSoLibrary()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public static final loadWithFeatureFlags$ReactAndroid(Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsProvider;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlags;->override(Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsProvider;)V

    .line 5
    .line 6
    .line 7
    invoke-static {}, Lcom/facebook/react/defaults/DefaultSoLoader;->maybeLoadSoLibrary()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final getDefaultFeatureFlagsProvider$ReactAndroid()Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsProvider;
    .locals 1

    .line 1
    sget-object p0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->releaseLevel:Lcom/facebook/react/common/ReleaseLevel;

    .line 2
    .line 3
    sget-object v0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 4
    .line 5
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    aget p0, v0, p0

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    if-eq p0, v0, :cond_2

    .line 13
    .line 14
    const/4 v0, 0x2

    .line 15
    if-eq p0, v0, :cond_1

    .line 16
    .line 17
    const/4 v0, 0x3

    .line 18
    if-ne p0, v0, :cond_0

    .line 19
    .line 20
    new-instance p0, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Stable_Android;

    .line 21
    .line 22
    invoke-direct {p0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Stable_Android;-><init>()V

    .line 23
    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_0
    invoke-static {}, Lw41;->a()V

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    return-object p0

    .line 31
    :cond_1
    new-instance p0, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Canary_Android;

    .line 32
    .line 33
    invoke-direct {p0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Canary_Android;-><init>()V

    .line 34
    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_2
    new-instance p0, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Experimental_Android;

    .line 38
    .line 39
    invoke-direct {p0}, Lcom/facebook/react/internal/featureflags/ReactNativeFeatureFlagsOverrides_RNOSS_Experimental_Android;-><init>()V

    .line 40
    .line 41
    .line 42
    return-object p0
.end method

.method public final getReleaseLevel()Lcom/facebook/react/common/ReleaseLevel;
    .locals 0

    .line 1
    sget-object p0, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->releaseLevel:Lcom/facebook/react/common/ReleaseLevel;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setReleaseLevel(Lcom/facebook/react/common/ReleaseLevel;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sput-object p1, Lcom/facebook/react/defaults/DefaultNewArchitectureEntryPoint;->releaseLevel:Lcom/facebook/react/common/ReleaseLevel;

    .line 5
    .line 6
    return-void
.end method
