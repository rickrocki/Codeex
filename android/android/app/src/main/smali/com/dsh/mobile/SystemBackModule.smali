.class public final Lcom/dsh/mobile/SystemBackModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/dsh/mobile/SystemBackModule$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/dsh/mobile/SystemBackModule$Companion;

.field public static final EVENT_BACK:Ljava/lang/String; = "dsh.system.back"


# instance fields
.field private attached:Lh40;

.field private callback:Luy1;

.field private gestureActive:Z

.field private interceptingNow:Z

.field private final lifecycle:Lcom/dsh/mobile/SystemBackModule$lifecycle$1;

.field private final main:Landroid/os/Handler;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/dsh/mobile/SystemBackModule$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/dsh/mobile/SystemBackModule$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/dsh/mobile/SystemBackModule;->Companion:Lcom/dsh/mobile/SystemBackModule$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    new-instance p1, Landroid/os/Handler;

    .line 8
    .line 9
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-direct {p1, v0}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 14
    .line 15
    .line 16
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule;->main:Landroid/os/Handler;

    .line 17
    .line 18
    new-instance p1, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;

    .line 19
    .line 20
    invoke-direct {p1, p0}, Lcom/dsh/mobile/SystemBackModule$lifecycle$1;-><init>(Lcom/dsh/mobile/SystemBackModule;)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule;->lifecycle:Lcom/dsh/mobile/SystemBackModule$lifecycle$1;

    .line 24
    .line 25
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SystemBackModule;->initialize$lambda$0(Lcom/dsh/mobile/SystemBackModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$attachTo(Lcom/dsh/mobile/SystemBackModule;Lh40;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->attachTo(Lh40;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$bridged(Lcom/dsh/mobile/SystemBackModule;Landroid/app/Activity;)Z
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->bridged(Landroid/app/Activity;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static final synthetic access$emit(Lcom/dsh/mobile/SystemBackModule;Ljava/lang/String;FI)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3}, Lcom/dsh/mobile/SystemBackModule;->emit(Ljava/lang/String;FI)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getAttached$p(Lcom/dsh/mobile/SystemBackModule;)Lh40;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule;->attached:Lh40;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getCallback$p(Lcom/dsh/mobile/SystemBackModule;)Luy1;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getGestureActive$p(Lcom/dsh/mobile/SystemBackModule;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/SystemBackModule;->gestureActive:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$setAttached$p(Lcom/dsh/mobile/SystemBackModule;Lh40;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule;->attached:Lh40;

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setGestureActive$p(Lcom/dsh/mobile/SystemBackModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/SystemBackModule;->gestureActive:Z

    .line 2
    .line 3
    return-void
.end method

.method private final attachTo(Lh40;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->attached:Lh40;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 4
    .line 5
    if-ne v0, p1, :cond_1

    .line 6
    .line 7
    if-eqz v1, :cond_0

    .line 8
    .line 9
    iget-boolean p0, p0, Lcom/dsh/mobile/SystemBackModule;->interceptingNow:Z

    .line 10
    .line 11
    invoke-virtual {v1, p0}, Luy1;->setEnabled(Z)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void

    .line 15
    :cond_1
    if-eqz v1, :cond_2

    .line 16
    .line 17
    invoke-virtual {v1}, Luy1;->remove()V

    .line 18
    .line 19
    .line 20
    :cond_2
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 21
    .line 22
    if-nez v0, :cond_3

    .line 23
    .line 24
    invoke-direct {p0}, Lcom/dsh/mobile/SystemBackModule;->buildCallback()Luy1;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    iput-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 29
    .line 30
    :cond_3
    invoke-virtual {v0}, Luy1;->remove()V

    .line 31
    .line 32
    .line 33
    iget-boolean v1, p0, Lcom/dsh/mobile/SystemBackModule;->interceptingNow:Z

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Luy1;->setEnabled(Z)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {p1}, Lh40;->getOnBackPressedDispatcher()Landroidx/activity/a;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    invoke-virtual {v1, v0}, Landroidx/activity/a;->b(Luy1;)Lyy1;

    .line 46
    .line 47
    .line 48
    iput-object p1, p0, Lcom/dsh/mobile/SystemBackModule;->attached:Lh40;

    .line 49
    .line 50
    const/4 p1, 0x0

    .line 51
    iput-boolean p1, p0, Lcom/dsh/mobile/SystemBackModule;->gestureActive:Z

    .line 52
    .line 53
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->emit$lambda$1(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final bridged(Landroid/app/Activity;)Z
    .locals 0

    .line 1
    instance-of p0, p1, Lcom/dsh/mobile/MainActivity;

    .line 2
    .line 3
    if-nez p0, :cond_0

    .line 4
    .line 5
    instance-of p0, p1, Lcom/dsh/mobile/BrowserActivity;

    .line 6
    .line 7
    if-nez p0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_0
    const/4 p0, 0x1

    .line 12
    return p0
.end method

.method private final buildCallback()Luy1;
    .locals 1

    .line 1
    new-instance v0, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;

    .line 2
    .line 3
    invoke-direct {v0, p0}, Lcom/dsh/mobile/SystemBackModule$buildCallback$1;-><init>(Lcom/dsh/mobile/SystemBackModule;)V

    .line 4
    .line 5
    .line 6
    return-object v0
.end method

.method public static synthetic c(Lcom/dsh/mobile/SystemBackModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/SystemBackModule;->setIntercepting$lambda$0(Lcom/dsh/mobile/SystemBackModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/SystemBackModule;->invalidate$lambda$0(Lcom/dsh/mobile/SystemBackModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final detach()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0}, Luy1;->remove()V

    .line 6
    .line 7
    .line 8
    :cond_0
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 10
    .line 11
    iput-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->attached:Lh40;

    .line 12
    .line 13
    const/4 v0, 0x0

    .line 14
    iput-boolean v0, p0, Lcom/dsh/mobile/SystemBackModule;->gestureActive:Z

    .line 15
    .line 16
    return-void
.end method

.method private final emit(Ljava/lang/String;FI)V
    .locals 4

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    if-nez v1, :cond_0

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    invoke-static {}, Lcom/facebook/react/bridge/Arguments;->createMap()Lcom/facebook/react/bridge/WritableMap;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    const-string v2, "phase"

    .line 20
    .line 21
    invoke-interface {v1, v2, p1}, Lcom/facebook/react/bridge/WritableMap;->putString(Ljava/lang/String;Ljava/lang/String;)V

    .line 22
    .line 23
    .line 24
    const-string p1, "progress"

    .line 25
    .line 26
    float-to-double v2, p2

    .line 27
    invoke-interface {v1, p1, v2, v3}, Lcom/facebook/react/bridge/WritableMap;->putDouble(Ljava/lang/String;D)V

    .line 28
    .line 29
    .line 30
    const-string p1, "swipeEdge"

    .line 31
    .line 32
    invoke-interface {v1, p1, p3}, Lcom/facebook/react/bridge/WritableMap;->putInt(Ljava/lang/String;I)V

    .line 33
    .line 34
    .line 35
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule;->main:Landroid/os/Handler;

    .line 36
    .line 37
    new-instance p1, Lz80;

    .line 38
    .line 39
    const/4 p2, 0x1

    .line 40
    invoke-direct {p1, v0, v1, p2}, Lz80;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;B)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, p1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 44
    .line 45
    .line 46
    return-void
.end method

.method private static final emit$lambda$1(Lcom/facebook/react/bridge/ReactApplicationContext;Lcom/facebook/react/bridge/WritableMap;)V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/ReactContext;->hasActiveReactInstance()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    const-class v0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->getJSModule(Ljava/lang/Class;)Lcom/facebook/react/bridge/JavaScriptModule;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;

    .line 15
    .line 16
    const-string v0, "dsh.system.back"

    .line 17
    .line 18
    invoke-interface {p0, v0, p1}, Lcom/facebook/react/modules/core/DeviceEventManagerModule$RCTDeviceEventEmitter;->emit(Ljava/lang/String;Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method private static final initialize$lambda$0(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    instance-of v1, v0, Landroid/app/Application;

    .line 10
    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    check-cast v0, Landroid/app/Application;

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 v0, 0x0

    .line 17
    :goto_0
    if-eqz v0, :cond_1

    .line 18
    .line 19
    iget-object v1, p0, Lcom/dsh/mobile/SystemBackModule;->lifecycle:Lcom/dsh/mobile/SystemBackModule$lifecycle$1;

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Landroid/app/Application;->registerActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 22
    .line 23
    .line 24
    :cond_1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 29
    .line 30
    .line 31
    move-result-object v0

    .line 32
    instance-of v1, v0, Lh40;

    .line 33
    .line 34
    if-eqz v1, :cond_2

    .line 35
    .line 36
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SystemBackModule;->bridged(Landroid/app/Activity;)Z

    .line 37
    .line 38
    .line 39
    move-result v1

    .line 40
    if-eqz v1, :cond_2

    .line 41
    .line 42
    check-cast v0, Lh40;

    .line 43
    .line 44
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SystemBackModule;->attachTo(Lh40;)V

    .line 45
    .line 46
    .line 47
    :cond_2
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/dsh/mobile/SystemBackModule;)V
    .locals 2

    .line 1
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {v0}, Landroid/content/Context;->getApplicationContext()Landroid/content/Context;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    instance-of v1, v0, Landroid/app/Application;

    .line 10
    .line 11
    if-eqz v1, :cond_0

    .line 12
    .line 13
    check-cast v0, Landroid/app/Application;

    .line 14
    .line 15
    goto :goto_0

    .line 16
    :cond_0
    const/4 v0, 0x0

    .line 17
    :goto_0
    if-eqz v0, :cond_1

    .line 18
    .line 19
    iget-object v1, p0, Lcom/dsh/mobile/SystemBackModule;->lifecycle:Lcom/dsh/mobile/SystemBackModule$lifecycle$1;

    .line 20
    .line 21
    invoke-virtual {v0, v1}, Landroid/app/Application;->unregisterActivityLifecycleCallbacks(Landroid/app/Application$ActivityLifecycleCallbacks;)V

    .line 22
    .line 23
    .line 24
    :cond_1
    invoke-direct {p0}, Lcom/dsh/mobile/SystemBackModule;->detach()V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method private static final setIntercepting$lambda$0(Lcom/dsh/mobile/SystemBackModule;Z)V
    .locals 2

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/SystemBackModule;->interceptingNow:Z

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->getReactApplicationContext()Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    instance-of v1, v0, Lh40;

    .line 12
    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SystemBackModule;->bridged(Landroid/app/Activity;)Z

    .line 16
    .line 17
    .line 18
    move-result v1

    .line 19
    if-eqz v1, :cond_0

    .line 20
    .line 21
    check-cast v0, Lh40;

    .line 22
    .line 23
    invoke-direct {p0, v0}, Lcom/dsh/mobile/SystemBackModule;->attachTo(Lh40;)V

    .line 24
    .line 25
    .line 26
    :cond_0
    iget-object p0, p0, Lcom/dsh/mobile/SystemBackModule;->callback:Luy1;

    .line 27
    .line 28
    if-eqz p0, :cond_1

    .line 29
    .line 30
    invoke-virtual {p0, p1}, Luy1;->setEnabled(Z)V

    .line 31
    .line 32
    .line 33
    :cond_1
    return-void
.end method


# virtual methods
.method public final addListener(Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public getConstants()Ljava/util/Map;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v0, 0x21

    .line 4
    .line 5
    if-lt p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    :goto_0
    invoke-static {p0}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    const-string v0, "supported"

    .line 15
    .line 16
    invoke-static {v0, p0}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 21
    .line 22
    .line 23
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHSystemBack"

    .line 2
    .line 3
    return-object p0
.end method

.method public initialize()V
    .locals 3

    .line 1
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->initialize()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->main:Landroid/os/Handler;

    .line 5
    .line 6
    new-instance v1, Lau2;

    .line 7
    .line 8
    const/4 v2, 0x0

    .line 9
    invoke-direct {v1, p0, v2}, Lau2;-><init>(Lcom/dsh/mobile/SystemBackModule;B)V

    .line 10
    .line 11
    .line 12
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public invalidate()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Lau2;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    invoke-direct {v1, p0, v2}, Lau2;-><init>(Lcom/dsh/mobile/SystemBackModule;B)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    invoke-super {p0}, Lcom/facebook/react/bridge/BaseJavaModule;->invalidate()V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public final removeListeners(I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    return-void
.end method

.method public final setIntercepting(Z)V
    .locals 3
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/SystemBackModule;->main:Landroid/os/Handler;

    .line 2
    .line 3
    new-instance v1, Loc;

    .line 4
    .line 5
    const/4 v2, 0x7

    .line 6
    invoke-direct {v1, p0, p1, v2}, Loc;-><init>(Ljava/lang/Object;ZB)V

    .line 7
    .line 8
    .line 9
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 10
    .line 11
    .line 12
    return-void
.end method
