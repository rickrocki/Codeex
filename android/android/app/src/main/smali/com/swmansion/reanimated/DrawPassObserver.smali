.class public final Lcom/swmansion/reanimated/DrawPassObserver;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final mClearRunnable:Ljava/lang/Runnable;

.field private final mContext:Lcom/facebook/react/bridge/ReactApplicationContext;

.field private mDecorObserver:Landroid/view/ViewTreeObserver;

.field private mDecorView:Landroid/view/View;

.field private final mHandler:Landroid/os/Handler;

.field private mIsInDrawPass:Z

.field private final mOnBeforeDrawPass:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final mOnDrawListener:Landroid/view/ViewTreeObserver$OnDrawListener;

.field private final mOnPreDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

.field private final mPreDrawObservers:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Landroid/view/ViewTreeObserver;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lcom/facebook/react/bridge/ReactApplicationContext;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/facebook/react/bridge/ReactApplicationContext;",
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
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnBeforeDrawPass:Lsy0;

    .line 13
    .line 14
    new-instance p1, Landroid/os/Handler;

    .line 15
    .line 16
    invoke-static {}, Landroid/os/Looper;->getMainLooper()Landroid/os/Looper;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    invoke-direct {p1, p2}, Landroid/os/Handler;-><init>(Landroid/os/Looper;)V

    .line 21
    .line 22
    .line 23
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mHandler:Landroid/os/Handler;

    .line 24
    .line 25
    new-instance p1, Ljh0;

    .line 26
    .line 27
    const/4 p2, 0x1

    .line 28
    invoke-direct {p1, p0, p2}, Ljh0;-><init>(Lcom/swmansion/reanimated/DrawPassObserver;B)V

    .line 29
    .line 30
    .line 31
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mClearRunnable:Ljava/lang/Runnable;

    .line 32
    .line 33
    new-instance p1, Ljava/util/WeakHashMap;

    .line 34
    .line 35
    invoke-direct {p1}, Ljava/util/WeakHashMap;-><init>()V

    .line 36
    .line 37
    .line 38
    invoke-static {p1}, Ljava/util/Collections;->newSetFromMap(Ljava/util/Map;)Ljava/util/Set;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 43
    .line 44
    .line 45
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mPreDrawObservers:Ljava/util/Set;

    .line 46
    .line 47
    new-instance p1, Lkh0;

    .line 48
    .line 49
    const/4 p2, 0x0

    .line 50
    invoke-direct {p1, p0, p2}, Lkh0;-><init>(Ljava/lang/Object;B)V

    .line 51
    .line 52
    .line 53
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnPreDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 54
    .line 55
    new-instance p1, Llh0;

    .line 56
    .line 57
    invoke-direct {p1, p0}, Llh0;-><init>(Lcom/swmansion/reanimated/DrawPassObserver;)V

    .line 58
    .line 59
    .line 60
    iput-object p1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnDrawListener:Landroid/view/ViewTreeObserver$OnDrawListener;

    .line 61
    .line 62
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/reanimated/DrawPassObserver;)Z
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->mOnPreDrawListener$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic b(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->mClearRunnable$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic c(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->invalidate$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->mOnDrawListener$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final invalidate$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->invalidateOnUiThread()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final invalidateOnUiThread()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->stopObservingDecorView()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mPreDrawObservers:Ljava/util/Set;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 11
    .line 12
    .line 13
    move-result v1

    .line 14
    if-eqz v1, :cond_1

    .line 15
    .line 16
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v1

    .line 20
    check-cast v1, Landroid/view/ViewTreeObserver;

    .line 21
    .line 22
    invoke-virtual {v1}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 23
    .line 24
    .line 25
    move-result v2

    .line 26
    if-eqz v2, :cond_0

    .line 27
    .line 28
    iget-object v2, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnPreDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 29
    .line 30
    invoke-virtual {v1, v2}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 31
    .line 32
    .line 33
    goto :goto_0

    .line 34
    :cond_1
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mPreDrawObservers:Ljava/util/Set;

    .line 35
    .line 36
    invoke-interface {v0}, Ljava/util/Set;->clear()V

    .line 37
    .line 38
    .line 39
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mHandler:Landroid/os/Handler;

    .line 40
    .line 41
    iget-object v1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mClearRunnable:Ljava/lang/Runnable;

    .line 42
    .line 43
    invoke-virtual {v0, v1}, Landroid/os/Handler;->removeCallbacks(Ljava/lang/Runnable;)V

    .line 44
    .line 45
    .line 46
    const/4 v0, 0x0

    .line 47
    iput-boolean v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mIsInDrawPass:Z

    .line 48
    .line 49
    return-void
.end method

.method private final isDrawnOnUiThread(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Landroid/view/View;->getWindowVisibility()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-nez v0, :cond_1

    .line 6
    .line 7
    invoke-virtual {p1}, Landroid/view/View;->getHandler()Landroid/os/Handler;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    invoke-virtual {p1}, Landroid/os/Handler;->getLooper()Landroid/os/Looper;

    .line 14
    .line 15
    .line 16
    move-result-object p1

    .line 17
    goto :goto_0

    .line 18
    :cond_0
    const/4 p1, 0x0

    .line 19
    :goto_0
    iget-object p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mHandler:Landroid/os/Handler;

    .line 20
    .line 21
    invoke-virtual {p0}, Landroid/os/Handler;->getLooper()Landroid/os/Looper;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-ne p1, p0, :cond_1

    .line 26
    .line 27
    const/4 p0, 0x1

    .line 28
    return p0

    .line 29
    :cond_1
    const/4 p0, 0x0

    .line 30
    return p0
.end method

.method private static final mClearRunnable$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mIsInDrawPass:Z

    .line 3
    .line 4
    return-void
.end method

.method private static final mOnDrawListener$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)V
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mIsInDrawPass:Z

    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mHandler:Landroid/os/Handler;

    .line 5
    .line 6
    iget-object p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mClearRunnable:Ljava/lang/Runnable;

    .line 7
    .line 8
    invoke-virtual {v0, p0}, Landroid/os/Handler;->postAtFrontOfQueue(Ljava/lang/Runnable;)Z

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method private static final mOnPreDrawListener$lambda$0(Lcom/swmansion/reanimated/DrawPassObserver;)Z
    .locals 1

    .line 1
    :try_start_0
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnBeforeDrawPass:Lsy0;

    .line 2
    .line 3
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    .line 6
    goto :goto_0

    .line 7
    :catch_0
    move-exception v0

    .line 8
    iget-object p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 9
    .line 10
    invoke-virtual {p0, v0}, Lcom/facebook/react/bridge/ReactContext;->handleException(Ljava/lang/Exception;)V

    .line 11
    .line 12
    .line 13
    :goto_0
    const/4 p0, 0x1

    .line 14
    return p0
.end method

.method private final observePreDraw(Landroid/view/ViewTreeObserver;)V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mPreDrawObservers:Ljava/util/Set;

    .line 2
    .line 3
    invoke-interface {v0, p1}, Ljava/util/Set;->add(Ljava/lang/Object;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    iget-object p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnPreDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 10
    .line 11
    invoke-virtual {p1, p0}, Landroid/view/ViewTreeObserver;->addOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method private final stopObservingDecorView()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorObserver:Landroid/view/ViewTreeObserver;

    .line 2
    .line 3
    if-eqz v0, :cond_1

    .line 4
    .line 5
    invoke-virtual {v0}, Landroid/view/ViewTreeObserver;->isAlive()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-eqz v1, :cond_0

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnDrawListener:Landroid/view/ViewTreeObserver$OnDrawListener;

    .line 12
    .line 13
    invoke-virtual {v0, v1}, Landroid/view/ViewTreeObserver;->removeOnDrawListener(Landroid/view/ViewTreeObserver$OnDrawListener;)V

    .line 14
    .line 15
    .line 16
    iget-object v1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnPreDrawListener:Landroid/view/ViewTreeObserver$OnPreDrawListener;

    .line 17
    .line 18
    invoke-virtual {v0, v1}, Landroid/view/ViewTreeObserver;->removeOnPreDrawListener(Landroid/view/ViewTreeObserver$OnPreDrawListener;)V

    .line 19
    .line 20
    .line 21
    :cond_0
    iget-object v1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mPreDrawObservers:Ljava/util/Set;

    .line 22
    .line 23
    invoke-interface {v1, v0}, Ljava/util/Set;->remove(Ljava/lang/Object;)Z

    .line 24
    .line 25
    .line 26
    :cond_1
    const/4 v0, 0x0

    .line 27
    iput-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorView:Landroid/view/View;

    .line 28
    .line 29
    iput-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorObserver:Landroid/view/ViewTreeObserver;

    .line 30
    .line 31
    return-void
.end method

.method private final windowRootViews()Ljava/util/List;
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Landroid/view/View;",
            ">;"
        }
    .end annotation

    .line 1
    sget v0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 2
    .line 3
    const/16 v1, 0x1d

    .line 4
    .line 5
    if-lt v0, v1, :cond_0

    .line 6
    .line 7
    invoke-static {}, Lmj;->l()Ljava/util/List;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    return-object p0

    .line 15
    :cond_0
    iget-object p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorView:Landroid/view/View;

    .line 16
    .line 17
    invoke-static {p0}, Lq20;->h(Ljava/lang/Object;)Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method


# virtual methods
.method public final initialize()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mContext:Lcom/facebook/react/bridge/ReactApplicationContext;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/facebook/react/bridge/ReactContext;->getCurrentActivity()Landroid/app/Activity;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v0}, Landroid/app/Activity;->getWindow()Landroid/view/Window;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {v0}, Landroid/view/Window;->getDecorView()Landroid/view/View;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0}, Landroid/view/View;->isAttachedToWindow()Z

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-eqz v1, :cond_0

    .line 25
    .line 26
    invoke-virtual {v0}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    iget-object v2, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorView:Landroid/view/View;

    .line 31
    .line 32
    if-ne v0, v2, :cond_1

    .line 33
    .line 34
    iget-object v2, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorObserver:Landroid/view/ViewTreeObserver;

    .line 35
    .line 36
    if-ne v1, v2, :cond_1

    .line 37
    .line 38
    :cond_0
    return-void

    .line 39
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->stopObservingDecorView()V

    .line 40
    .line 41
    .line 42
    iput-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorView:Landroid/view/View;

    .line 43
    .line 44
    iput-object v1, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mDecorObserver:Landroid/view/ViewTreeObserver;

    .line 45
    .line 46
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mOnDrawListener:Landroid/view/ViewTreeObserver$OnDrawListener;

    .line 47
    .line 48
    invoke-virtual {v1, v0}, Landroid/view/ViewTreeObserver;->addOnDrawListener(Landroid/view/ViewTreeObserver$OnDrawListener;)V

    .line 49
    .line 50
    .line 51
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/DrawPassObserver;->observePreDraw(Landroid/view/ViewTreeObserver;)V

    .line 52
    .line 53
    .line 54
    return-void
.end method

.method public final invalidate()V
    .locals 3

    .line 1
    invoke-static {}, Lcom/facebook/react/bridge/UiThreadUtil;->isOnUiThread()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-eqz v0, :cond_0

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->invalidateOnUiThread()V

    .line 8
    .line 9
    .line 10
    return-void

    .line 11
    :cond_0
    iget-object v0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mHandler:Landroid/os/Handler;

    .line 12
    .line 13
    new-instance v1, Ljh0;

    .line 14
    .line 15
    const/4 v2, 0x0

    .line 16
    invoke-direct {v1, p0, v2}, Ljh0;-><init>(Lcom/swmansion/reanimated/DrawPassObserver;B)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {v0, v1}, Landroid/os/Handler;->post(Ljava/lang/Runnable;)Z

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final isInDrawPass()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/reanimated/DrawPassObserver;->mIsInDrawPass:Z

    .line 2
    .line 3
    return p0
.end method

.method public final requestDrawPass()V
    .locals 3

    .line 1
    invoke-direct {p0}, Lcom/swmansion/reanimated/DrawPassObserver;->windowRootViews()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    :cond_0
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_1

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, Landroid/view/View;

    .line 20
    .line 21
    invoke-direct {p0, v1}, Lcom/swmansion/reanimated/DrawPassObserver;->isDrawnOnUiThread(Landroid/view/View;)Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    if-eqz v2, :cond_0

    .line 26
    .line 27
    invoke-virtual {v1}, Landroid/view/View;->getViewTreeObserver()Landroid/view/ViewTreeObserver;

    .line 28
    .line 29
    .line 30
    move-result-object v2

    .line 31
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-direct {p0, v2}, Lcom/swmansion/reanimated/DrawPassObserver;->observePreDraw(Landroid/view/ViewTreeObserver;)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v1}, Landroid/view/View;->invalidate()V

    .line 38
    .line 39
    .line 40
    goto :goto_0

    .line 41
    :cond_1
    return-void
.end method
