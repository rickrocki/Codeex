.class public final Lcom/swmansion/reanimated/ReanimatedPackage;
.super Lcom/facebook/react/BaseReactPackage;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/BaseReactPackage;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)Ljava/util/Map;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/reanimated/ReanimatedPackage;->getReactModuleInfoProvider$lambda$0(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final getReactModuleInfoProvider$lambda$0(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)Ljava/util/Map;
    .locals 0

    .line 1
    invoke-interface {p0}, Lcom/facebook/react/module/annotations/ReactModule;->name()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-static {p0, p1}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    return-object p0
.end method


# virtual methods
.method public createViewManagers(Lcom/facebook/react/bridge/ReactApplicationContext;)Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
            ")",
            "Ljava/util/List<",
            "Lcom/facebook/react/uimanager/ViewManager<",
            "**>;>;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/reanimated/view/REASharedTransitionBoundaryManager;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/reanimated/view/REASharedTransitionBoundaryManager;-><init>()V

    .line 7
    .line 8
    .line 9
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    return-object p0
.end method

.method public getModule(Ljava/lang/String;Lcom/facebook/react/bridge/ReactApplicationContext;)Lcom/facebook/react/bridge/NativeModule;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    const-string p0, "ReanimatedModule"

    .line 8
    .line 9
    invoke-virtual {p1, p0}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    if-eqz p0, :cond_0

    .line 14
    .line 15
    new-instance p0, Lcom/swmansion/reanimated/ReanimatedModule;

    .line 16
    .line 17
    invoke-direct {p0, p2}, Lcom/swmansion/reanimated/ReanimatedModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 18
    .line 19
    .line 20
    return-object p0

    .line 21
    :cond_0
    const/4 p0, 0x0

    .line 22
    return-object p0
.end method

.method public getReactModuleInfoProvider()Lcom/facebook/react/module/model/ReactModuleInfoProvider;
    .locals 8

    .line 1
    const-class p0, Lcom/facebook/react/module/annotations/ReactModule;

    .line 2
    .line 3
    const-class v0, Lcom/swmansion/reanimated/ReanimatedModule;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Ljava/lang/Class;->getAnnotation(Ljava/lang/Class;)Ljava/lang/annotation/Annotation;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    check-cast p0, Lcom/facebook/react/module/annotations/ReactModule;

    .line 13
    .line 14
    new-instance v1, Lcom/facebook/react/module/model/ReactModuleInfo;

    .line 15
    .line 16
    invoke-interface {p0}, Lcom/facebook/react/module/annotations/ReactModule;->name()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    invoke-virtual {v0}, Ljava/lang/Class;->getName()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-interface {p0}, Lcom/facebook/react/module/annotations/ReactModule;->canOverrideExistingModule()Z

    .line 25
    .line 26
    .line 27
    move-result v4

    .line 28
    invoke-interface {p0}, Lcom/facebook/react/module/annotations/ReactModule;->needsEagerInit()Z

    .line 29
    .line 30
    .line 31
    move-result v5

    .line 32
    invoke-interface {p0}, Lcom/facebook/react/module/annotations/ReactModule;->isCxxModule()Z

    .line 33
    .line 34
    .line 35
    move-result v6

    .line 36
    const/4 v7, 0x1

    .line 37
    invoke-direct/range {v1 .. v7}, Lcom/facebook/react/module/model/ReactModuleInfo;-><init>(Ljava/lang/String;Ljava/lang/String;ZZZZ)V

    .line 38
    .line 39
    .line 40
    new-instance v0, Lub2;

    .line 41
    .line 42
    invoke-direct {v0, p0, v1}, Lub2;-><init>(Lcom/facebook/react/module/annotations/ReactModule;Lcom/facebook/react/module/model/ReactModuleInfo;)V

    .line 43
    .line 44
    .line 45
    return-object v0
.end method
