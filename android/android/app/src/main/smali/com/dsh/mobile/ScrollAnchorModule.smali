.class public final Lcom/dsh/mobile/ScrollAnchorModule;
.super Lcom/facebook/react/bridge/ReactContextBaseJavaModule;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private attachListener:Landroid/view/View$OnAttachStateChangeListener;

.field private boundTag:Ljava/lang/Integer;

.field private enabled:Z

.field private lastContentHeight:I

.field private preDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

.field private previousPoints:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/dsh/mobile/ReadingPoint;",
            ">;"
        }
    .end annotation
.end field

.field private final reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private reading:Z

.field private readingAnchoring:Z

.field private readingCoasting:Z

.field private readingDebt:D

.field private readingFollow:Z

.field private readingPaused:Z

.field private scrollViewRef:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation
.end field

.field private skipReadingDeadline:J

.field private skipReadingFrame:Z


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/bridge/ReactContextBaseJavaModule;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;)V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingFollow:Z

    .line 11
    .line 12
    sget-object p1, Lvk0;->W:Lvk0;

    .line 13
    .line 14
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->previousPoints:Ljava/util/List;

    .line 15
    .line 16
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ScrollAnchorModule;->setEnabled$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$detachListener(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->detachListener()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$resetReadingState(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->resetReadingState()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$setEnabled$p(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->enabled:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setReading$p(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reading:Z

    .line 2
    .line 3
    return-void
.end method

.method private static final attach$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    invoke-direct {p0, p1, p2, v0}, Lcom/dsh/mobile/ScrollAnchorModule;->bind(DZ)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method private static final attachReading$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    invoke-direct {p0, p1, p2, v0}, Lcom/dsh/mobile/ScrollAnchorModule;->bind(DZ)V

    .line 3
    .line 4
    .line 5
    return-void
.end method

.method public static synthetic b(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/ScrollAnchorModule;->attach$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final bind(DZ)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    double-to-int p1, p1

    .line 4
    invoke-static {v0, p1}, Lcom/facebook/react/uimanager/UIManagerHelper;->getUIManagerForReactTag(Lcom/facebook/react/bridge/ReactContext;I)Lcom/facebook/react/bridge/UIManager;

    .line 5
    .line 6
    .line 7
    move-result-object p2

    .line 8
    if-eqz p2, :cond_0

    .line 9
    .line 10
    invoke-interface {p2, p1}, Lcom/facebook/react/bridge/UIManager;->resolveView(I)Landroid/view/View;

    .line 11
    .line 12
    .line 13
    move-result-object p2

    .line 14
    if-eqz p2, :cond_0

    .line 15
    .line 16
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->detachListener()V

    .line 17
    .line 18
    .line 19
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 20
    .line 21
    invoke-direct {v0, p2}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 25
    .line 26
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 27
    .line 28
    .line 29
    move-result-object p1

    .line 30
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->boundTag:Ljava/lang/Integer;

    .line 31
    .line 32
    iput-boolean p3, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reading:Z

    .line 33
    .line 34
    const/4 p1, 0x0

    .line 35
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->enabled:Z

    .line 36
    .line 37
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->resetReadingState()V

    .line 38
    .line 39
    .line 40
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->contentHeight()I

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    iput p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 45
    .line 46
    new-instance p1, Lkh0;

    .line 47
    .line 48
    const/4 p3, 0x1

    .line 49
    invoke-direct {p1, p0, p3}, Lkh0;-><init>(Ljava/lang/Object;B)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {p2}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 53
    .line 54
    .line 55
    move-result-object p3

    .line 56
    invoke-virtual {p3, p1}, Landroid/view/ViewTreeObserver;->addOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 57
    .line 58
    .line 59
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->preDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 60
    .line 61
    new-instance p1, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;

    .line 62
    .line 63
    invoke-direct {p1, p0}, Lcom/dsh/mobile/ScrollAnchorModule$bind$attachment$1;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;)V

    .line 64
    .line 65
    .line 66
    iput-object p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->attachListener:Landroid/view/View$OnAttachStateChangeListener;

    .line 67
    .line 68
    invoke-virtual {p2, p1}, Landroid/view/View;->addOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 69
    .line 70
    .line 71
    :cond_0
    return-void
.end method

.method private static final bind$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)Z
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->onBeforeDraw()V

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x1

    .line 5
    return p0
.end method

.method public static synthetic c(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->detach$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final contentHeight()I
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    if-eqz p0, :cond_0

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p0

    .line 10
    check-cast p0, Landroid/view/View;

    .line 11
    .line 12
    goto :goto_0

    .line 13
    :cond_0
    move-object p0, v0

    .line 14
    :goto_0
    instance-of v1, p0, Landroid/view/ViewGroup;

    .line 15
    .line 16
    if-eqz v1, :cond_1

    .line 17
    .line 18
    move-object v0, p0

    .line 19
    check-cast v0, Landroid/view/ViewGroup;

    .line 20
    .line 21
    :cond_1
    const/4 p0, 0x0

    .line 22
    if-eqz v0, :cond_2

    .line 23
    .line 24
    invoke-virtual {v0, p0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    if-eqz v0, :cond_2

    .line 29
    .line 30
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 31
    .line 32
    .line 33
    move-result p0

    .line 34
    :cond_2
    return p0
.end method

.method public static synthetic d(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/ScrollAnchorModule;->attachReading$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final detach$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->releaseBinding()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final detachListener()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Landroid/view/View;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-object v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->preDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 14
    .line 15
    if-eqz v1, :cond_0

    .line 16
    .line 17
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-virtual {v2}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-eqz v2, :cond_0

    .line 26
    .line 27
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-virtual {v2, v1}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 32
    .line 33
    .line 34
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->attachListener:Landroid/view/View$OnAttachStateChangeListener;

    .line 35
    .line 36
    if-eqz v1, :cond_1

    .line 37
    .line 38
    invoke-virtual {v0, v1}, Landroid/view/View;->removeOnAttachStateChangeListener(Landroid/view/View$OnAttachStateChangeListener;)V

    .line 39
    .line 40
    .line 41
    :cond_1
    const/4 v0, 0x0

    .line 42
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->preDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 43
    .line 44
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->attachListener:Landroid/view/View$OnAttachStateChangeListener;

    .line 45
    .line 46
    return-void
.end method

.method private static final detachReading$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->boundTag:Ljava/lang/Integer;

    .line 2
    .line 3
    double-to-int p1, p1

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Ljava/lang/Integer;->intValue()I

    .line 7
    .line 8
    .line 9
    move-result p2

    .line 10
    if-ne p2, p1, :cond_0

    .line 11
    .line 12
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->releaseBinding()V

    .line 13
    .line 14
    .line 15
    :cond_0
    return-void
.end method

.method private static final discardReadingDebt$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 2

    .line 1
    const-wide/16 v0, 0x0

    .line 2
    .line 3
    iput-wide v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 4
    .line 5
    return-void
.end method

.method public static synthetic e(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ScrollAnchorModule;->setReadingCoasting$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic f(Lcom/dsh/mobile/ScrollAnchorModule;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->bind$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic g(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ScrollAnchorModule;->setReadingAnchoring$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic h(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ScrollAnchorModule;->setReadingPaused$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic i(Lcom/dsh/mobile/ScrollAnchorModule;D)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/dsh/mobile/ScrollAnchorModule;->detachReading$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;D)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic j(Lcom/dsh/mobile/ScrollAnchorModule;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->discardReadingDebt$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic k(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/ScrollAnchorModule;->setReadingFollow$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final note(Ljava/lang/String;)V
    .locals 0

    .line 1
    return-void
.end method

.method private final onBeforeDraw()V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 4
    .line 5
    if-eqz v1, :cond_9

    .line 6
    .line 7
    invoke-virtual {v1}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v1

    .line 11
    check-cast v1, Landroid/view/View;

    .line 12
    .line 13
    if-eqz v1, :cond_9

    .line 14
    .line 15
    invoke-direct {v0}, Lcom/dsh/mobile/ScrollAnchorModule;->contentHeight()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    iget-boolean v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->reading:Z

    .line 20
    .line 21
    if-eqz v3, :cond_7

    .line 22
    .line 23
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ScrollAnchorModule;->readingPoints(Landroid/view/View;)Ljava/util/List;

    .line 24
    .line 25
    .line 26
    move-result-object v5

    .line 27
    iget-object v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->reactContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 28
    .line 29
    invoke-virtual {v3}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 30
    .line 31
    .line 32
    move-result-object v3

    .line 33
    invoke-virtual {v3}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 34
    .line 35
    .line 36
    move-result-object v3

    .line 37
    iget v3, v3, Landroid/util/DisplayMetrics;->density:F

    .line 38
    .line 39
    float-to-double v13, v3

    .line 40
    iget v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 41
    .line 42
    const/4 v15, 0x0

    .line 43
    if-ne v2, v3, :cond_0

    .line 44
    .line 45
    iget-object v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->previousPoints:Ljava/util/List;

    .line 46
    .line 47
    invoke-static {v5, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    if-eqz v3, :cond_0

    .line 52
    .line 53
    move v3, v15

    .line 54
    goto :goto_0

    .line 55
    :cond_0
    const/4 v3, 0x1

    .line 56
    :goto_0
    iget-boolean v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingFrame:Z

    .line 57
    .line 58
    if-eqz v4, :cond_2

    .line 59
    .line 60
    if-nez v3, :cond_1

    .line 61
    .line 62
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 63
    .line 64
    .line 65
    move-result-wide v6

    .line 66
    iget-wide v8, v0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingDeadline:J

    .line 67
    .line 68
    cmp-long v4, v6, v8

    .line 69
    .line 70
    if-ltz v4, :cond_2

    .line 71
    .line 72
    :cond_1
    iput-boolean v15, v0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingFrame:Z

    .line 73
    .line 74
    goto :goto_1

    .line 75
    :cond_2
    move v3, v15

    .line 76
    :goto_1
    iget-boolean v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 77
    .line 78
    const-wide/16 v6, 0x0

    .line 79
    .line 80
    if-nez v4, :cond_3

    .line 81
    .line 82
    iget-boolean v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingAnchoring:Z

    .line 83
    .line 84
    if-nez v4, :cond_3

    .line 85
    .line 86
    if-nez v3, :cond_3

    .line 87
    .line 88
    iget-object v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->previousPoints:Ljava/util/List;

    .line 89
    .line 90
    invoke-virtual {v1}, Landroid/view/View;->getScrollY()I

    .line 91
    .line 92
    .line 93
    move-result v3

    .line 94
    int-to-double v8, v3

    .line 95
    invoke-virtual {v1}, Landroid/view/View;->getHeight()I

    .line 96
    .line 97
    .line 98
    move-result v3

    .line 99
    int-to-double v10, v3

    .line 100
    const-wide/high16 v16, 0x4000000000000000L    # 2.0

    .line 101
    .line 102
    mul-double v16, v16, v13

    .line 103
    .line 104
    iget-boolean v12, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingFollow:Z

    .line 105
    .line 106
    move-wide/from16 v18, v13

    .line 107
    .line 108
    move-wide v13, v6

    .line 109
    move-wide v6, v8

    .line 110
    move-wide v8, v10

    .line 111
    move-wide/from16 v10, v16

    .line 112
    .line 113
    invoke-static/range {v4 .. v12}, Lcom/dsh/mobile/ScrollAnchorModuleKt;->readingDelta(Ljava/util/List;Ljava/util/List;DDDZ)D

    .line 114
    .line 115
    .line 116
    move-result-wide v6

    .line 117
    goto :goto_2

    .line 118
    :cond_3
    move-wide/from16 v18, v13

    .line 119
    .line 120
    move-wide v13, v6

    .line 121
    move-wide v6, v13

    .line 122
    :goto_2
    iput-object v5, v0, Lcom/dsh/mobile/ScrollAnchorModule;->previousPoints:Ljava/util/List;

    .line 123
    .line 124
    iput v2, v0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 125
    .line 126
    iget-boolean v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 127
    .line 128
    if-nez v3, :cond_9

    .line 129
    .line 130
    iget-boolean v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingAnchoring:Z

    .line 131
    .line 132
    if-nez v3, :cond_9

    .line 133
    .line 134
    iget-boolean v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingCoasting:Z

    .line 135
    .line 136
    iget-wide v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 137
    .line 138
    if-eqz v3, :cond_4

    .line 139
    .line 140
    add-double/2addr v4, v6

    .line 141
    iput-wide v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 142
    .line 143
    return-void

    .line 144
    :cond_4
    add-double/2addr v4, v6

    .line 145
    invoke-static {v4, v5}, Ljava/lang/Math;->abs(D)D

    .line 146
    .line 147
    .line 148
    move-result-wide v8

    .line 149
    const-wide/high16 v10, 0x3fe0000000000000L    # 0.5

    .line 150
    .line 151
    mul-double v10, v10, v18

    .line 152
    .line 153
    cmpg-double v3, v8, v10

    .line 154
    .line 155
    if-gez v3, :cond_5

    .line 156
    .line 157
    iput-wide v4, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 158
    .line 159
    return-void

    .line 160
    :cond_5
    invoke-virtual {v1}, Landroid/view/View;->getScrollY()I

    .line 161
    .line 162
    .line 163
    move-result v3

    .line 164
    int-to-double v8, v3

    .line 165
    add-double/2addr v8, v4

    .line 166
    iput-wide v13, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 167
    .line 168
    invoke-virtual {v1}, Landroid/view/View;->getHeight()I

    .line 169
    .line 170
    .line 171
    move-result v3

    .line 172
    sub-int/2addr v2, v3

    .line 173
    invoke-static {v15, v2}, Ljava/lang/Math;->max(II)I

    .line 174
    .line 175
    .line 176
    move-result v2

    .line 177
    int-to-double v2, v2

    .line 178
    invoke-static {v8, v9, v2, v3}, Lhw3;->a(DD)D

    .line 179
    .line 180
    .line 181
    move-result-wide v2

    .line 182
    double-to-int v2, v2

    .line 183
    int-to-double v3, v2

    .line 184
    sub-double/2addr v8, v3

    .line 185
    iput-wide v8, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 186
    .line 187
    invoke-virtual {v1}, Landroid/view/View;->getScrollY()I

    .line 188
    .line 189
    .line 190
    move-result v3

    .line 191
    if-eq v2, v3, :cond_9

    .line 192
    .line 193
    instance-of v3, v1, Lcom/facebook/react/views/scroll/ReactScrollView;

    .line 194
    .line 195
    if-eqz v3, :cond_6

    .line 196
    .line 197
    check-cast v1, Lcom/facebook/react/views/scroll/ReactScrollView;

    .line 198
    .line 199
    invoke-virtual {v1}, Landroid/view/View;->getScrollX()I

    .line 200
    .line 201
    .line 202
    move-result v3

    .line 203
    invoke-virtual {v1, v3, v2}, Lcom/facebook/react/views/scroll/ReactScrollView;->scrollToPreservingMomentum(II)V

    .line 204
    .line 205
    .line 206
    goto :goto_3

    .line 207
    :cond_6
    invoke-virtual {v1}, Landroid/view/View;->getScrollX()I

    .line 208
    .line 209
    .line 210
    move-result v3

    .line 211
    invoke-virtual {v1, v3, v2}, Landroid/view/View;->scrollTo(II)V

    .line 212
    .line 213
    .line 214
    :goto_3
    iget-wide v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 215
    .line 216
    new-instance v1, Ljava/lang/StringBuilder;

    .line 217
    .line 218
    const-string v5, "reading delta="

    .line 219
    .line 220
    invoke-direct {v1, v5}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {v1, v6, v7}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 224
    .line 225
    .line 226
    const-string v5, " offset="

    .line 227
    .line 228
    invoke-virtual {v1, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 229
    .line 230
    .line 231
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 232
    .line 233
    .line 234
    const-string v2, " debt="

    .line 235
    .line 236
    invoke-virtual {v1, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 237
    .line 238
    .line 239
    invoke-virtual {v1, v3, v4}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 240
    .line 241
    .line 242
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 243
    .line 244
    .line 245
    move-result-object v1

    .line 246
    invoke-direct {v0, v1}, Lcom/dsh/mobile/ScrollAnchorModule;->note(Ljava/lang/String;)V

    .line 247
    .line 248
    .line 249
    return-void

    .line 250
    :cond_7
    iget-boolean v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->enabled:Z

    .line 251
    .line 252
    if-nez v3, :cond_8

    .line 253
    .line 254
    iput v2, v0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 255
    .line 256
    return-void

    .line 257
    :cond_8
    iget v3, v0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 258
    .line 259
    sub-int v3, v2, v3

    .line 260
    .line 261
    iput v2, v0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 262
    .line 263
    if-lez v3, :cond_9

    .line 264
    .line 265
    invoke-virtual {v1}, Landroid/view/View;->getScrollX()I

    .line 266
    .line 267
    .line 268
    move-result v0

    .line 269
    invoke-virtual {v1}, Landroid/view/View;->getScrollY()I

    .line 270
    .line 271
    .line 272
    move-result v2

    .line 273
    add-int/2addr v2, v3

    .line 274
    invoke-virtual {v1, v0, v2}, Landroid/view/View;->scrollTo(II)V

    .line 275
    .line 276
    .line 277
    :cond_9
    return-void
.end method

.method private final readingPoints(Landroid/view/View;)Ljava/util/List;
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            ")",
            "Ljava/util/List<",
            "Lcom/dsh/mobile/ReadingPoint;",
            ">;"
        }
    .end annotation

    .line 1
    new-instance p0, Ljava/util/ArrayList;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 4
    .line 5
    .line 6
    instance-of v0, p1, Landroid/view/ViewGroup;

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    move-object v0, p1

    .line 11
    check-cast v0, Landroid/view/ViewGroup;

    .line 12
    .line 13
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    const/4 v2, 0x0

    .line 18
    :goto_0
    if-ge v2, v1, :cond_0

    .line 19
    .line 20
    invoke-virtual {v0, v2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 21
    .line 22
    .line 23
    move-result-object v3

    .line 24
    invoke-static {p1, p0, v3}, Lcom/dsh/mobile/ScrollAnchorModule;->readingPoints$visit(Landroid/view/View;Ljava/util/ArrayList;Landroid/view/View;)V

    .line 25
    .line 26
    .line 27
    add-int/lit8 v2, v2, 0x1

    .line 28
    .line 29
    goto :goto_0

    .line 30
    :cond_0
    return-object p0
.end method

.method private static final readingPoints$visit(Landroid/view/View;Ljava/util/ArrayList;Landroid/view/View;)V
    .locals 11
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Ljava/util/ArrayList<",
            "Lcom/dsh/mobile/ReadingPoint;",
            ">;",
            "Landroid/view/View;",
            ")V"
        }
    .end annotation

    .line 1
    if-eqz p2, :cond_6

    .line 2
    .line 3
    invoke-virtual {p2}, Landroid/view/View;->getVisibility()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_6

    .line 8
    .line 9
    invoke-virtual {p2}, Landroid/view/View;->getAlpha()F

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    const/4 v1, 0x0

    .line 14
    cmpg-float v0, v0, v1

    .line 15
    .line 16
    if-lez v0, :cond_6

    .line 17
    .line 18
    invoke-virtual {p2}, Landroid/view/View;->getHeight()I

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-lez v0, :cond_6

    .line 23
    .line 24
    sget v0, Lcom/facebook/react/R$id;->react_test_id:I

    .line 25
    .line 26
    invoke-virtual {p2, v0}, Landroid/view/View;->getTag(I)Ljava/lang/Object;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    instance-of v2, v0, Ljava/lang/String;

    .line 31
    .line 32
    const/4 v3, 0x0

    .line 33
    if-eqz v2, :cond_0

    .line 34
    .line 35
    check-cast v0, Ljava/lang/String;

    .line 36
    .line 37
    move-object v5, v0

    .line 38
    goto :goto_0

    .line 39
    :cond_0
    move-object v5, v3

    .line 40
    :goto_0
    const-string v0, "dsh-reading-footer"

    .line 41
    .line 42
    invoke-static {v5, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result v10

    .line 46
    const/4 v0, 0x0

    .line 47
    if-eqz v5, :cond_5

    .line 48
    .line 49
    if-nez v10, :cond_1

    .line 50
    .line 51
    const-string v2, "dsh-reading:"

    .line 52
    .line 53
    invoke-static {v5, v2, v0}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 54
    .line 55
    .line 56
    move-result v2

    .line 57
    if-eqz v2, :cond_5

    .line 58
    .line 59
    :cond_1
    new-instance v0, Landroid/graphics/RectF;

    .line 60
    .line 61
    invoke-virtual {p2}, Landroid/view/View;->getWidth()I

    .line 62
    .line 63
    .line 64
    move-result v2

    .line 65
    int-to-float v2, v2

    .line 66
    invoke-virtual {p2}, Landroid/view/View;->getHeight()I

    .line 67
    .line 68
    .line 69
    move-result v4

    .line 70
    int-to-float v4, v4

    .line 71
    invoke-direct {v0, v1, v1, v2, v4}, Landroid/graphics/RectF;-><init>(FFFF)V

    .line 72
    .line 73
    .line 74
    :cond_2
    :goto_1
    if-eq p2, p0, :cond_4

    .line 75
    .line 76
    invoke-virtual {p2}, Landroid/view/View;->getMatrix()Landroid/graphics/Matrix;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    invoke-virtual {v1, v0}, Landroid/graphics/Matrix;->mapRect(Landroid/graphics/RectF;)Z

    .line 81
    .line 82
    .line 83
    invoke-virtual {p2}, Landroid/view/View;->getLeft()I

    .line 84
    .line 85
    .line 86
    move-result v1

    .line 87
    int-to-float v1, v1

    .line 88
    invoke-virtual {p2}, Landroid/view/View;->getTop()I

    .line 89
    .line 90
    .line 91
    move-result v2

    .line 92
    int-to-float v2, v2

    .line 93
    invoke-virtual {v0, v1, v2}, Landroid/graphics/RectF;->offset(FF)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {p2}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 97
    .line 98
    .line 99
    move-result-object p2

    .line 100
    instance-of v1, p2, Landroid/view/View;

    .line 101
    .line 102
    if-eqz v1, :cond_3

    .line 103
    .line 104
    check-cast p2, Landroid/view/View;

    .line 105
    .line 106
    goto :goto_2

    .line 107
    :cond_3
    move-object p2, v3

    .line 108
    :goto_2
    if-eqz p2, :cond_6

    .line 109
    .line 110
    if-eq p2, p0, :cond_2

    .line 111
    .line 112
    invoke-virtual {p2}, Landroid/view/View;->getScrollX()I

    .line 113
    .line 114
    .line 115
    move-result v1

    .line 116
    int-to-float v1, v1

    .line 117
    neg-float v1, v1

    .line 118
    invoke-virtual {p2}, Landroid/view/View;->getScrollY()I

    .line 119
    .line 120
    .line 121
    move-result v2

    .line 122
    int-to-float v2, v2

    .line 123
    neg-float v2, v2

    .line 124
    invoke-virtual {v0, v1, v2}, Landroid/graphics/RectF;->offset(FF)V

    .line 125
    .line 126
    .line 127
    goto :goto_1

    .line 128
    :cond_4
    new-instance v4, Lcom/dsh/mobile/ReadingPoint;

    .line 129
    .line 130
    iget p0, v0, Landroid/graphics/RectF;->top:F

    .line 131
    .line 132
    float-to-double v6, p0

    .line 133
    iget p0, v0, Landroid/graphics/RectF;->bottom:F

    .line 134
    .line 135
    float-to-double v8, p0

    .line 136
    invoke-direct/range {v4 .. v10}, Lcom/dsh/mobile/ReadingPoint;-><init>(Ljava/lang/String;DDZ)V

    .line 137
    .line 138
    .line 139
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 140
    .line 141
    .line 142
    return-void

    .line 143
    :cond_5
    instance-of v1, p2, Landroid/view/ViewGroup;

    .line 144
    .line 145
    if-eqz v1, :cond_6

    .line 146
    .line 147
    check-cast p2, Landroid/view/ViewGroup;

    .line 148
    .line 149
    invoke-virtual {p2}, Landroid/view/ViewGroup;->getChildCount()I

    .line 150
    .line 151
    .line 152
    move-result v1

    .line 153
    :goto_3
    if-ge v0, v1, :cond_6

    .line 154
    .line 155
    invoke-virtual {p2, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 156
    .line 157
    .line 158
    move-result-object v2

    .line 159
    invoke-static {p0, p1, v2}, Lcom/dsh/mobile/ScrollAnchorModule;->readingPoints$visit(Landroid/view/View;Ljava/util/ArrayList;Landroid/view/View;)V

    .line 160
    .line 161
    .line 162
    add-int/lit8 v0, v0, 0x1

    .line 163
    .line 164
    goto :goto_3

    .line 165
    :cond_6
    return-void
.end method

.method private final releaseBinding()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->enabled:Z

    .line 3
    .line 4
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reading:Z

    .line 5
    .line 6
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 7
    .line 8
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->resetReadingState()V

    .line 9
    .line 10
    .line 11
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->detachListener()V

    .line 12
    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 16
    .line 17
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->boundTag:Ljava/lang/Integer;

    .line 18
    .line 19
    return-void
.end method

.method private final resetReadingState()V
    .locals 3

    .line 1
    sget-object v0, Lvk0;->W:Lvk0;

    .line 2
    .line 3
    iput-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->previousPoints:Ljava/util/List;

    .line 4
    .line 5
    const-wide/16 v0, 0x0

    .line 6
    .line 7
    iput-wide v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingFrame:Z

    .line 11
    .line 12
    const-wide/16 v1, 0x0

    .line 13
    .line 14
    iput-wide v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingDeadline:J

    .line 15
    .line 16
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingCoasting:Z

    .line 17
    .line 18
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingAnchoring:Z

    .line 19
    .line 20
    return-void
.end method

.method private static final setEnabled$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->enabled:Z

    .line 2
    .line 3
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->contentHeight()I

    .line 4
    .line 5
    .line 6
    move-result p1

    .line 7
    iput p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->lastContentHeight:I

    .line 8
    .line 9
    return-void
.end method

.method private static final setReadingAnchoring$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 2

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingAnchoring:Z

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    const-wide/16 v0, 0x0

    .line 6
    .line 7
    iput-wide v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 8
    .line 9
    :cond_0
    return-void
.end method

.method private static final setReadingCoasting$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingCoasting:Z

    .line 2
    .line 3
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingCoasting:Z

    .line 4
    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    if-nez p1, :cond_0

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->settleReadingDebt()V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method private static final setReadingFollow$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingFollow:Z

    .line 2
    .line 3
    return-void
.end method

.method private static final setReadingPaused$lambda$0(Lcom/dsh/mobile/ScrollAnchorModule;Z)V
    .locals 4

    .line 1
    iget-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    if-nez p1, :cond_0

    .line 6
    .line 7
    const/4 v0, 0x1

    .line 8
    iput-boolean v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingFrame:Z

    .line 9
    .line 10
    invoke-static {}, Ljava/lang/System;->currentTimeMillis()J

    .line 11
    .line 12
    .line 13
    move-result-wide v0

    .line 14
    const-wide/16 v2, 0x258

    .line 15
    .line 16
    add-long/2addr v0, v2

    .line 17
    iput-wide v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->skipReadingDeadline:J

    .line 18
    .line 19
    :cond_0
    iput-boolean p1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 20
    .line 21
    return-void
.end method

.method private final settleReadingDebt()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->scrollViewRef:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    check-cast v0, Landroid/view/View;

    .line 10
    .line 11
    if-eqz v0, :cond_1

    .line 12
    .line 13
    iget-boolean v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->reading:Z

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    iget-boolean v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingPaused:Z

    .line 18
    .line 19
    if-nez v1, :cond_1

    .line 20
    .line 21
    iget-boolean v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingAnchoring:Z

    .line 22
    .line 23
    if-nez v1, :cond_1

    .line 24
    .line 25
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 26
    .line 27
    .line 28
    move-result v1

    .line 29
    int-to-double v1, v1

    .line 30
    iget-wide v3, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 31
    .line 32
    add-double/2addr v1, v3

    .line 33
    const-wide/16 v3, 0x0

    .line 34
    .line 35
    iput-wide v3, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 36
    .line 37
    invoke-direct {p0}, Lcom/dsh/mobile/ScrollAnchorModule;->contentHeight()I

    .line 38
    .line 39
    .line 40
    move-result v3

    .line 41
    invoke-virtual {v0}, Landroid/view/View;->getHeight()I

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    sub-int/2addr v3, v4

    .line 46
    const/4 v4, 0x0

    .line 47
    invoke-static {v4, v3}, Ljava/lang/Math;->max(II)I

    .line 48
    .line 49
    .line 50
    move-result v3

    .line 51
    int-to-double v3, v3

    .line 52
    invoke-static {v1, v2, v3, v4}, Lhw3;->a(DD)D

    .line 53
    .line 54
    .line 55
    move-result-wide v3

    .line 56
    double-to-int v3, v3

    .line 57
    int-to-double v4, v3

    .line 58
    sub-double/2addr v1, v4

    .line 59
    iput-wide v1, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 60
    .line 61
    invoke-virtual {v0}, Landroid/view/View;->getScrollY()I

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eq v3, v1, :cond_1

    .line 66
    .line 67
    instance-of v1, v0, Lcom/facebook/react/views/scroll/ReactScrollView;

    .line 68
    .line 69
    if-eqz v1, :cond_0

    .line 70
    .line 71
    check-cast v0, Lcom/facebook/react/views/scroll/ReactScrollView;

    .line 72
    .line 73
    invoke-virtual {v0}, Landroid/view/View;->getScrollX()I

    .line 74
    .line 75
    .line 76
    move-result v1

    .line 77
    invoke-virtual {v0, v1, v3}, Lcom/facebook/react/views/scroll/ReactScrollView;->scrollToPreservingMomentum(II)V

    .line 78
    .line 79
    .line 80
    goto :goto_0

    .line 81
    :cond_0
    invoke-virtual {v0}, Landroid/view/View;->getScrollX()I

    .line 82
    .line 83
    .line 84
    move-result v1

    .line 85
    invoke-virtual {v0, v1, v3}, Landroid/view/View;->scrollTo(II)V

    .line 86
    .line 87
    .line 88
    :goto_0
    iget-wide v0, p0, Lcom/dsh/mobile/ScrollAnchorModule;->readingDebt:D

    .line 89
    .line 90
    new-instance v2, Ljava/lang/StringBuilder;

    .line 91
    .line 92
    const-string v4, "reading settle offset="

    .line 93
    .line 94
    invoke-direct {v2, v4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 95
    .line 96
    .line 97
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 98
    .line 99
    .line 100
    const-string v3, " debt="

    .line 101
    .line 102
    invoke-virtual {v2, v3}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    invoke-virtual {v2, v0, v1}, Ljava/lang/StringBuilder;->append(D)Ljava/lang/StringBuilder;

    .line 106
    .line 107
    .line 108
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v0

    .line 112
    invoke-direct {p0, v0}, Lcom/dsh/mobile/ScrollAnchorModule;->note(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    :cond_1
    return-void
.end method


# virtual methods
.method public final attach(D)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lti2;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, p1, p2, v1}, Lti2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;DB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final attachReading(D)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lti2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, p1, p2, v1}, Lti2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;DB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final detach()V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lvi2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, v1}, Lvi2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final detachReading(D)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lti2;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    invoke-direct {v0, p0, p1, p2, v1}, Lti2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;DB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final discardReadingDebt()V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lvi2;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, v1}, Lvi2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;B)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "DSHScrollAnchor"

    .line 2
    .line 3
    return-object p0
.end method

.method public final setEnabled(Z)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lui2;

    .line 2
    .line 3
    const/4 v1, 0x3

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lui2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;ZB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setReadingAnchoring(Z)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lui2;

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lui2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;ZB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setReadingCoasting(Z)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lui2;

    .line 2
    .line 3
    const/4 v1, 0x2

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lui2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;ZB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setReadingFollow(Z)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lui2;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lui2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;ZB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setReadingPaused(Z)V
    .locals 2
    .annotation runtime Lcom/facebook/react/bridge/ReactMethod;
    .end annotation

    .line 1
    new-instance v0, Lui2;

    .line 2
    .line 3
    const/4 v1, 0x4

    .line 4
    invoke-direct {v0, p0, p1, v1}, Lui2;-><init>(Lcom/dsh/mobile/ScrollAnchorModule;ZB)V

    .line 5
    .line 6
    .line 7
    invoke-static {v0}, Lcom/facebook/react/bridge/UiThreadUtil;->runOnUiThread(Ljava/lang/Runnable;)Z

    .line 8
    .line 9
    .line 10
    return-void
.end method
