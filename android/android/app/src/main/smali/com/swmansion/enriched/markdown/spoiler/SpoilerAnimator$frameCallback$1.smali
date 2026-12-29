.class public final Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/Choreographer$FrameCallback;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;-><init>(Landroid/widget/TextView;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public doFrame(J)V
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 2
    .line 3
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getRunning$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return-void

    .line 10
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 11
    .line 12
    invoke-static {v0}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getTextViewReference$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Ljava/lang/ref/WeakReference;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/ref/Reference;->get()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Landroid/widget/TextView;

    .line 21
    .line 22
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 23
    .line 24
    if-nez v0, :cond_1

    .line 25
    .line 26
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->stop()V

    .line 27
    .line 28
    .line 29
    return-void

    .line 30
    :cond_1
    const-wide/32 v2, 0xf4240

    .line 31
    .line 32
    .line 33
    div-long/2addr p1, v2

    .line 34
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getLastFrameTime$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)J

    .line 35
    .line 36
    .line 37
    move-result-wide v1

    .line 38
    const-wide/16 v3, 0x0

    .line 39
    .line 40
    cmp-long v1, v1, v3

    .line 41
    .line 42
    if-nez v1, :cond_2

    .line 43
    .line 44
    const v1, 0x3c83126f    # 0.016f

    .line 45
    .line 46
    .line 47
    goto :goto_0

    .line 48
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 49
    .line 50
    invoke-static {v1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getLastFrameTime$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)J

    .line 51
    .line 52
    .line 53
    move-result-wide v1

    .line 54
    sub-long v3, p1, v1

    .line 55
    .line 56
    const-wide/16 v5, 0x1

    .line 57
    .line 58
    const-wide/16 v7, 0x40

    .line 59
    .line 60
    invoke-static/range {v3 .. v8}, Lhw3;->d(JJJ)J

    .line 61
    .line 62
    .line 63
    move-result-wide v1

    .line 64
    long-to-float v1, v1

    .line 65
    const/high16 v2, 0x447a0000    # 1000.0f

    .line 66
    .line 67
    div-float/2addr v1, v2

    .line 68
    :goto_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 69
    .line 70
    invoke-static {v2, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$setLastFrameTime$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;J)V

    .line 71
    .line 72
    .line 73
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 74
    .line 75
    const/4 v3, 0x1

    .line 76
    invoke-static {v2, v3}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$setIterating$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;Z)V

    .line 77
    .line 78
    .line 79
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 80
    .line 81
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getDrawables$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Ljava/util/List;

    .line 82
    .line 83
    .line 84
    move-result-object v2

    .line 85
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 86
    .line 87
    .line 88
    move-result-object v2

    .line 89
    :goto_1
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 90
    .line 91
    .line 92
    move-result v3

    .line 93
    if-eqz v3, :cond_3

    .line 94
    .line 95
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v3

    .line 99
    check-cast v3, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;

    .line 100
    .line 101
    invoke-virtual {v3, v1, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerParticleDrawable;->update(FJ)V

    .line 102
    .line 103
    .line 104
    goto :goto_1

    .line 105
    :cond_3
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 106
    .line 107
    const/4 p2, 0x0

    .line 108
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$setIterating$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;Z)V

    .line 109
    .line 110
    .line 111
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 112
    .line 113
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$drainPendingRemovals(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0}, Landroid/view/View;->invalidate()V

    .line 117
    .line 118
    .line 119
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 120
    .line 121
    invoke-static {p1}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$getDrawables$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;)Ljava/util/List;

    .line 122
    .line 123
    .line 124
    move-result-object p1

    .line 125
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 126
    .line 127
    .line 128
    move-result p1

    .line 129
    if-nez p1, :cond_4

    .line 130
    .line 131
    invoke-static {}, Landroid/view/Choreographer;->getInstance()Landroid/view/Choreographer;

    .line 132
    .line 133
    .line 134
    move-result-object p1

    .line 135
    invoke-virtual {p1, p0}, Landroid/view/Choreographer;->postFrameCallback(Landroid/view/Choreographer$FrameCallback;)V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :cond_4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator$frameCallback$1;->this$0:Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;

    .line 140
    .line 141
    invoke-static {p0, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;->access$setRunning$p(Lcom/swmansion/enriched/markdown/spoiler/SpoilerAnimator;Z)V

    .line 142
    .line 143
    .line 144
    return-void
.end method
