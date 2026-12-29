.class public final Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator$Companion;

.field private static final REVEAL_DURATION_MS:J = 0xc8L


# instance fields
.field private final durationScale:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final frameCallback:Landroid/view/Choreographer$FrameCallback;

.field private frameTimeNanos:J

.field private final onFrame:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private scheduled:Z

.field private final starts:Ljava/util/HashMap;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/HashMap<",
            "Ljava/lang/String;",
            "Ljava/lang/Long;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->Companion:Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Lsy0;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->durationScale:Lsy0;

    .line 11
    .line 12
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->onFrame:Lsy0;

    .line 13
    .line 14
    new-instance p1, Ljava/util/HashMap;

    .line 15
    .line 16
    invoke-direct {p1}, Ljava/util/HashMap;-><init>()V

    .line 17
    .line 18
    .line 19
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 20
    .line 21
    new-instance p1, Loj;

    .line 22
    .line 23
    const/4 p2, 0x0

    .line 24
    invoke-direct {p1, p0, p2}, Loj;-><init>(Ljava/lang/Object;B)V

    .line 25
    .line 26
    .line 27
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameCallback:Landroid/view/Choreographer$FrameCallback;

    .line 28
    .line 29
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;J)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameCallback$lambda$0(Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private static final frameCallback$lambda$0(Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;J)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->step(J)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final getDurationNanos()J
    .locals 2

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->durationScale:Lsy0;

    .line 2
    .line 3
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Number;

    .line 8
    .line 9
    invoke-virtual {p0}, Ljava/lang/Number;->floatValue()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    const v0, 0x4d3ebc20    # 2.0E8f

    .line 14
    .line 15
    .line 16
    mul-float/2addr p0, v0

    .line 17
    float-to-long v0, p0

    .line 18
    return-wide v0
.end method

.method private final schedule()V
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->scheduled:Z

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
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->scheduled:Z

    .line 8
    .line 9
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameCallback:Landroid/view/Choreographer$FrameCallback;

    .line 14
    .line 15
    invoke-virtual {v0, p0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method private final step(J)V
    .locals 5

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->scheduled:Z

    .line 3
    .line 4
    iput-wide p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameTimeNanos:J

    .line 5
    .line 6
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->onFrame:Lsy0;

    .line 7
    .line 8
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->getDurationNanos()J

    .line 12
    .line 13
    .line 14
    move-result-wide v0

    .line 15
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 16
    .line 17
    invoke-virtual {v2}, Ljava/util/HashMap;->entrySet()Ljava/util/Set;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    :cond_0
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v3

    .line 32
    if-eqz v3, :cond_1

    .line 33
    .line 34
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v3

    .line 38
    check-cast v3, Ljava/util/Map$Entry;

    .line 39
    .line 40
    invoke-static {p1, p2, v0, v1, v3}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->step$lambda$0(JJLjava/util/Map$Entry;)Z

    .line 41
    .line 42
    .line 43
    move-result v3

    .line 44
    const/4 v4, 0x1

    .line 45
    if-ne v3, v4, :cond_0

    .line 46
    .line 47
    invoke-interface {v2}, Ljava/util/Iterator;->remove()V

    .line 48
    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    const-wide/16 p1, 0x0

    .line 52
    .line 53
    iput-wide p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameTimeNanos:J

    .line 54
    .line 55
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 56
    .line 57
    invoke-interface {p1}, Ljava/util/Map;->isEmpty()Z

    .line 58
    .line 59
    .line 60
    move-result p1

    .line 61
    if-nez p1, :cond_2

    .line 62
    .line 63
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->schedule()V

    .line 64
    .line 65
    .line 66
    :cond_2
    return-void
.end method

.method private static final step$lambda$0(JJLjava/util/Map$Entry;)Z
    .locals 2

    .line 1
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p4}, Ljava/util/Map$Entry;->getValue()Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object p4

    .line 8
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p4, Ljava/lang/Number;

    .line 12
    .line 13
    invoke-virtual {p4}, Ljava/lang/Number;->longValue()J

    .line 14
    .line 15
    .line 16
    move-result-wide v0

    .line 17
    sub-long/2addr p0, v0

    .line 18
    cmp-long p0, p0, p2

    .line 19
    .line 20
    if-ltz p0, :cond_0

    .line 21
    .line 22
    const/4 p0, 0x1

    .line 23
    return p0

    .line 24
    :cond_0
    const/4 p0, 0x0

    .line 25
    return p0
.end method


# virtual methods
.method public final cancel()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/util/HashMap;->clear()V

    .line 4
    .line 5
    .line 6
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->scheduled:Z

    .line 7
    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameCallback:Landroid/view/Choreographer$FrameCallback;

    .line 15
    .line 16
    invoke-virtual {v0, v1}, Landroid/view/Choreographer;->removeFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 17
    .line 18
    .line 19
    const/4 v0, 0x0

    .line 20
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->scheduled:Z

    .line 21
    .line 22
    :cond_0
    return-void
.end method

.method public final progress(Ljava/lang/String;)F
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-virtual {v0, p1}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    check-cast p1, Ljava/lang/Long;

    .line 11
    .line 12
    const/high16 v0, 0x3f800000    # 1.0f

    .line 13
    .line 14
    if-eqz p1, :cond_2

    .line 15
    .line 16
    invoke-virtual {p1}, Ljava/lang/Long;->longValue()J

    .line 17
    .line 18
    .line 19
    move-result-wide v1

    .line 20
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->getDurationNanos()J

    .line 21
    .line 22
    .line 23
    move-result-wide v3

    .line 24
    const-wide/16 v5, 0x0

    .line 25
    .line 26
    cmp-long p1, v3, v5

    .line 27
    .line 28
    if-gtz p1, :cond_0

    .line 29
    .line 30
    return v0

    .line 31
    :cond_0
    iget-wide p0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->frameTimeNanos:J

    .line 32
    .line 33
    cmp-long v5, p0, v5

    .line 34
    .line 35
    if-gtz v5, :cond_1

    .line 36
    .line 37
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 38
    .line 39
    .line 40
    move-result-wide p0

    .line 41
    :cond_1
    sub-long/2addr p0, v1

    .line 42
    long-to-float p0, p0

    .line 43
    long-to-float p1, v3

    .line 44
    div-float/2addr p0, p1

    .line 45
    const/4 p1, 0x0

    .line 46
    invoke-static {p0, p1, v0}, Lhw3;->b(FFF)F

    .line 47
    .line 48
    .line 49
    move-result p0

    .line 50
    return p0

    .line 51
    :cond_2
    return v0
.end method

.method public final start(Ljava/lang/String;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->starts:Ljava/util/HashMap;

    .line 5
    .line 6
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 7
    .line 8
    .line 9
    move-result-wide v1

    .line 10
    invoke-static {v1, v2}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-interface {v0, p1, v1}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealAnimator;->schedule()V

    .line 18
    .line 19
    .line 20
    return-void
.end method
