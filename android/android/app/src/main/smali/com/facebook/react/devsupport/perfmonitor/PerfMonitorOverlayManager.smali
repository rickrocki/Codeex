.class public final Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorUpdateListener;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$Companion;,
        Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$Companion;

.field private static final PERF_ISSUE_EXPIRY_MS:J = 0x4e20L


# instance fields
.field private final devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

.field private enabled:Z

.field private final handler:Landroid/os/Handler;

.field private final onRequestOpenDevTools:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private perfIssueCount:I

.field private tracingState:Lcom/facebook/react/devsupport/inspector/TracingState;

.field private view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->Companion:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onRequestOpenDevTools:Lsy0;

    .line 13
    .line 14
    sget-object p1, Lcom/facebook/react/devsupport/inspector/TracingState;->ENABLED_IN_CDP_MODE:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 15
    .line 16
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->tracingState:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 17
    .line 18
    new-instance p1, Landroid/os/Handler;

    .line 19
    .line 20
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 21
    .line 22
    .line 23
    move-result-object p2

    .line 24
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->handler:Landroid/os/Handler;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic a(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onPerfIssueAdded$lambda$1$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$handleRecordingButtonPress(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->handleRecordingButtonPress()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->disable$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enable$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onPerfIssueAdded$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final disable$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->hide()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public static synthetic e(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;Lcom/facebook/react/devsupport/inspector/TracingState;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onRecordingStateChanged$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;Lcom/facebook/react/devsupport/inspector/TracingState;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final enable$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 2
    .line 3
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_1

    .line 8
    .line 9
    iget-object v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 10
    .line 11
    if-nez v1, :cond_0

    .line 12
    .line 13
    new-instance v1, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 14
    .line 15
    new-instance v2, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$enable$1$1;

    .line 16
    .line 17
    invoke-direct {v2, p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$enable$1$1;-><init>(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    invoke-direct {v1, v0, v2}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;-><init>(Landroid/content/Context;Lsy0;)V

    .line 21
    .line 22
    .line 23
    iput-object v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 24
    .line 25
    :cond_0
    if-eqz v1, :cond_1

    .line 26
    .line 27
    invoke-virtual {v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->show()V

    .line 28
    .line 29
    .line 30
    :cond_1
    return-void
.end method

.method public static synthetic f(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onPerfIssueAdded$lambda$1(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final handleRecordingButtonPress()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->tracingState:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 2
    .line 3
    sget-object v1, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/Enum;->ordinal()I

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    aget v0, v1, v0

    .line 10
    .line 11
    const/4 v1, 0x1

    .line 12
    if-eq v0, v1, :cond_1

    .line 13
    .line 14
    const/4 v1, 0x2

    .line 15
    if-eq v0, v1, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x3

    .line 18
    if-eq v0, p0, :cond_2

    .line 19
    .line 20
    invoke-static {}, Lw41;->a()V

    .line 21
    .line 22
    .line 23
    return-void

    .line 24
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 25
    .line 26
    invoke-interface {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    if-eqz p0, :cond_2

    .line 31
    .line 32
    invoke-interface {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->resumeBackgroundTrace()V

    .line 33
    .line 34
    .line 35
    return-void

    .line 36
    :cond_1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 37
    .line 38
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 39
    .line 40
    .line 41
    move-result-object v0

    .line 42
    if-eqz v0, :cond_2

    .line 43
    .line 44
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->pauseAndAnalyzeBackgroundTrace()Z

    .line 45
    .line 46
    .line 47
    move-result v0

    .line 48
    if-nez v0, :cond_2

    .line 49
    .line 50
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onRequestOpenDevTools:Lsy0;

    .line 51
    .line 52
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    :cond_2
    return-void
.end method

.method private static final onPerfIssueAdded$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->updatePerfIssueCount(I)V

    .line 8
    .line 9
    .line 10
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->show()V

    .line 15
    .line 16
    .line 17
    :cond_1
    return-void
.end method

.method private static final onPerfIssueAdded$lambda$1(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 2

    .line 1
    iget v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, -0x1

    .line 4
    .line 5
    iput v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 6
    .line 7
    new-instance v0, Lz12;

    .line 8
    .line 9
    const/4 v1, 0x2

    .line 10
    invoke-direct {v0, p0, v1}, Lz12;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;B)V

    .line 11
    .line 12
    .line 13
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 14
    .line 15
    .line 16
    return-void
.end method

.method private static final onPerfIssueAdded$lambda$1$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 6
    .line 7
    invoke-virtual {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->updatePerfIssueCount(I)V

    .line 8
    .line 9
    .line 10
    :cond_0
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 11
    .line 12
    if-eqz p0, :cond_1

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->show()V

    .line 15
    .line 16
    .line 17
    :cond_1
    return-void
.end method

.method private static final onRecordingStateChanged$lambda$0(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;Lcom/facebook/react/devsupport/inspector/TracingState;)V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    invoke-virtual {v0, p1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->updateRecordingState(Lcom/facebook/react/devsupport/inspector/TracingState;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 9
    .line 10
    if-eqz v0, :cond_1

    .line 11
    .line 12
    iget v1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 13
    .line 14
    invoke-virtual {v0, v1}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->updatePerfIssueCount(I)V

    .line 15
    .line 16
    .line 17
    :cond_1
    sget-object v0, Lcom/facebook/react/devsupport/inspector/TracingState;->ENABLED_IN_CDP_MODE:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 18
    .line 19
    iget-object p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->view:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;

    .line 20
    .line 21
    if-ne p1, v0, :cond_2

    .line 22
    .line 23
    if-eqz p0, :cond_3

    .line 24
    .line 25
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->hide()V

    .line 26
    .line 27
    .line 28
    return-void

    .line 29
    :cond_2
    if-eqz p0, :cond_3

    .line 30
    .line 31
    invoke-virtual {p0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayView;->show()V

    .line 32
    .line 33
    .line 34
    :cond_3
    return-void
.end method


# virtual methods
.method public final disable()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 3
    .line 4
    new-instance v0, Lz12;

    .line 5
    .line 6
    const/4 v1, 0x3

    .line 7
    invoke-direct {v0, p0, v1}, Lz12;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;B)V

    .line 8
    .line 9
    .line 10
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final enable()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 8
    .line 9
    new-instance v0, Lz12;

    .line 10
    .line 11
    const/4 v1, 0x4

    .line 12
    invoke-direct {v0, p0, v1}, Lz12;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;B)V

    .line 13
    .line 14
    .line 15
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final isEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public onPerfIssueAdded(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 5
    .line 6
    add-int/lit8 p1, p1, 0x1

    .line 7
    .line 8
    iput p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 9
    .line 10
    new-instance p1, Lz12;

    .line 11
    .line 12
    const/4 v0, 0x0

    .line 13
    invoke-direct {p1, p0, v0}, Lz12;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;B)V

    .line 14
    .line 15
    .line 16
    invoke-static {p1}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->handler:Landroid/os/Handler;

    .line 20
    .line 21
    new-instance v0, Lz12;

    .line 22
    .line 23
    const/4 v1, 0x1

    .line 24
    invoke-direct {v0, p0, v1}, Lz12;-><init>(Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;B)V

    .line 25
    .line 26
    .line 27
    const-wide/16 v1, 0x4e20

    .line 28
    .line 29
    invoke-virtual {p1, v0, v1, v2}, Landroid/os/Handler;->postDelayed(Ljava/lang/Runnable;J)Z

    .line 30
    .line 31
    .line 32
    return-void
.end method

.method public onRecordingStateChanged(Lcom/facebook/react/devsupport/inspector/TracingState;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->tracingState:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 5
    .line 6
    sget-object v0, Lcom/facebook/react/devsupport/inspector/TracingState;->DISABLED:Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 7
    .line 8
    if-eq p1, v0, :cond_0

    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->perfIssueCount:I

    .line 12
    .line 13
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->handler:Landroid/os/Handler;

    .line 14
    .line 15
    const/4 v1, 0x0

    .line 16
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacksAndMessages(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    :cond_0
    new-instance v0, Lpl0;

    .line 20
    .line 21
    const/16 v1, 0x1a

    .line 22
    .line 23
    invoke-direct {v0, p0, p1, v1}, Lpl0;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 24
    .line 25
    .line 26
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 27
    .line 28
    .line 29
    return-void
.end method

.method public final startBackgroundTrace()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 6
    .line 7
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->resumeBackgroundTrace()V

    .line 14
    .line 15
    .line 16
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->getTracingState()Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onRecordingStateChanged(Lcom/facebook/react/devsupport/inspector/TracingState;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final stopBackgroundTrace()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->enabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->devHelper:Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;

    .line 6
    .line 7
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorDevHelper;->getInspectorTarget()Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTarget;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    if-eqz v0, :cond_0

    .line 12
    .line 13
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->stopBackgroundTrace()V

    .line 14
    .line 15
    .line 16
    invoke-interface {v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorInspectorTargetBinding;->getTracingState()Lcom/facebook/react/devsupport/inspector/TracingState;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {p0, v0}, Lcom/facebook/react/devsupport/perfmonitor/PerfMonitorOverlayManager;->onRecordingStateChanged(Lcom/facebook/react/devsupport/inspector/TracingState;)V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method
