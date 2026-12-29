.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final drawables:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;",
            ">;"
        }
    .end annotation
.end field

.field private final frameCallback:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;

.field private isIterating:Z

.field private lastFrameTime:J

.field private final pendingRemovals:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;",
            ">;"
        }
    .end annotation
.end field

.field private running:Z

.field private final textViewReference:Ljava/lang/ref/WeakReference;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/lang/ref/WeakReference<",
            "Landroid/widget/TextView;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Landroid/widget/TextView;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/lang/ref/WeakReference;

    .line 8
    .line 9
    invoke-direct {v0, p1}, Ljava/lang/ref/WeakReference;-><init>(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 13
    .line 14
    new-instance p1, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 20
    .line 21
    new-instance p1, Ljava/util/ArrayList;

    .line 22
    .line 23
    invoke-direct {p1}, Ljava/util/ArrayList;-><init>()V

    .line 24
    .line 25
    .line 26
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 27
    .line 28
    new-instance p1, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;

    .line 29
    .line 30
    invoke-direct {p1, p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;-><init>(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V

    .line 31
    .line 32
    .line 33
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->frameCallback:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;

    .line 34
    .line 35
    return-void
.end method

.method public static final synthetic access$drainPendingRemovals(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drainPendingRemovals()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getDrawables$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Ljava/util/List;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$getLastFrameTime$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->lastFrameTime:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public static final synthetic access$getRunning$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->running:Z

    .line 2
    .line 3
    return p0
.end method

.method public static final synthetic access$getTextViewReference$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Ljava/lang/ref/WeakReference;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->textViewReference:Ljava/lang/ref/WeakReference;

    .line 2
    .line 3
    return-object p0
.end method

.method public static final synthetic access$setIterating$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->isIterating:Z

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setLastFrameTime$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->lastFrameTime:J

    .line 2
    .line 3
    return-void
.end method

.method public static final synthetic access$setRunning$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->running:Z

    .line 2
    .line 3
    return-void
.end method

.method private final drainPendingRemovals()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 11
    .line 12
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 13
    .line 14
    invoke-static {v1}, Lp20;->a0(Ljava/lang/Iterable;)Ljava/util/Set;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    invoke-interface {v0, v1}, Ljava/util/List;->removeAll(Ljava/util/Collection;)Z

    .line 19
    .line 20
    .line 21
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 22
    .line 23
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 24
    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final ensureRunning()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->running:Z

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 6
    .line 7
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    if-nez v0, :cond_0

    .line 12
    .line 13
    const/4 v0, 0x1

    .line 14
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->running:Z

    .line 15
    .line 16
    const-wide/16 v0, 0x0

    .line 17
    .line 18
    iput-wide v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->lastFrameTime:J

    .line 19
    .line 20
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->frameCallback:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;

    .line 25
    .line 26
    invoke-virtual {v0, p0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 27
    .line 28
    .line 29
    :cond_0
    return-void
.end method

.method public final register(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 5
    .line 6
    invoke-interface {v0, p1}, Ljava/util/List;->contains(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 13
    .line 14
    invoke-interface {v0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->ensureRunning()V

    .line 18
    .line 19
    .line 20
    return-void
.end method

.method public final stop()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->running:Z

    .line 3
    .line 4
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->frameCallback:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 14
    .line 15
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 16
    .line 17
    .line 18
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 19
    .line 20
    invoke-interface {p0}, Ljava/util/List;->clear()V

    .line 21
    .line 22
    .line 23
    return-void
.end method

.method public final unregister(Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->isIterating:Z

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->pendingRemovals:Ljava/util/List;

    .line 9
    .line 10
    invoke-interface {p0, p1}, Ljava/util/List;->add(Ljava/lang/Object;)Z

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 15
    .line 16
    invoke-interface {v0, p1}, Ljava/util/List;->remove(Ljava/lang/Object;)Z

    .line 17
    .line 18
    .line 19
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->drawables:Ljava/util/List;

    .line 20
    .line 21
    invoke-interface {p1}, Ljava/util/List;->isEmpty()Z

    .line 22
    .line 23
    .line 24
    move-result p1

    .line 25
    if-eqz p1, :cond_1

    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->stop()V

    .line 28
    .line 29
    .line 30
    :cond_1
    return-void
.end method
