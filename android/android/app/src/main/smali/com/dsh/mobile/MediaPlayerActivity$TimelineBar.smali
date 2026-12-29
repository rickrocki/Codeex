.class final Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/MediaPlayerActivity;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "TimelineBar"
.end annotation


# instance fields
.field private final disabledPlayedPaint:Landroid/graphics/Paint;

.field private final disabledThumbPaint:Landroid/graphics/Paint;

.field private final disabledTrackPaint:Landroid/graphics/Paint;

.field private dragging:Z

.field private fraction:F

.field private onScrub:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private onScrubEnd:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private onScrubStart:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final playedPaint:Landroid/graphics/Paint;

.field private scrubbable:Z

.field final synthetic this$0:Lcom/dsh/mobile/MediaPlayerActivity;

.field private final thumbPaint:Landroid/graphics/Paint;

.field private final thumbRadius:I

.field private final trackHeight:I

.field private final trackPaint:Landroid/graphics/Paint;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/content/Context;)V
    .locals 3

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 5
    .line 6
    invoke-direct {p0, p2}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    new-instance p2, Landroid/graphics/Paint;

    .line 10
    .line 11
    const/4 v0, 0x1

    .line 12
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 13
    .line 14
    .line 15
    const v1, 0x33ffffff

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 19
    .line 20
    .line 21
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->trackPaint:Landroid/graphics/Paint;

    .line 22
    .line 23
    new-instance p2, Landroid/graphics/Paint;

    .line 24
    .line 25
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 26
    .line 27
    .line 28
    invoke-static {p1}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getAccent$p(Lcom/dsh/mobile/MediaPlayerActivity;)I

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 33
    .line 34
    .line 35
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->playedPaint:Landroid/graphics/Paint;

    .line 36
    .line 37
    new-instance p2, Landroid/graphics/Paint;

    .line 38
    .line 39
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 40
    .line 41
    .line 42
    const v1, 0x1affffff

    .line 43
    .line 44
    .line 45
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 46
    .line 47
    .line 48
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledTrackPaint:Landroid/graphics/Paint;

    .line 49
    .line 50
    new-instance p2, Landroid/graphics/Paint;

    .line 51
    .line 52
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 53
    .line 54
    .line 55
    const v1, 0x40ffffff    # 7.9999995f

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 59
    .line 60
    .line 61
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledPlayedPaint:Landroid/graphics/Paint;

    .line 62
    .line 63
    new-instance p2, Landroid/graphics/Paint;

    .line 64
    .line 65
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 66
    .line 67
    .line 68
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getTEXT_PRIMARY$cp()I

    .line 69
    .line 70
    .line 71
    move-result v2

    .line 72
    invoke-virtual {p2, v2}, Landroid/graphics/Paint;->setColor(I)V

    .line 73
    .line 74
    .line 75
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbPaint:Landroid/graphics/Paint;

    .line 76
    .line 77
    new-instance p2, Landroid/graphics/Paint;

    .line 78
    .line 79
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 80
    .line 81
    .line 82
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 83
    .line 84
    .line 85
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledThumbPaint:Landroid/graphics/Paint;

    .line 86
    .line 87
    const/4 p2, 0x4

    .line 88
    invoke-static {p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->access$dp(Lcom/dsh/mobile/MediaPlayerActivity;I)I

    .line 89
    .line 90
    .line 91
    move-result p2

    .line 92
    iput p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->trackHeight:I

    .line 93
    .line 94
    const/4 p2, 0x7

    .line 95
    invoke-static {p1, p2}, Lcom/dsh/mobile/MediaPlayerActivity;->access$dp(Lcom/dsh/mobile/MediaPlayerActivity;I)I

    .line 96
    .line 97
    .line 98
    move-result p1

    .line 99
    iput p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbRadius:I

    .line 100
    .line 101
    return-void
.end method

.method private final emitFraction(F)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbRadius:I

    .line 6
    .line 7
    shl-int/lit8 v2, v1, 0x1

    .line 8
    .line 9
    sub-int/2addr v0, v2

    .line 10
    const/4 v2, 0x1

    .line 11
    if-ge v0, v2, :cond_0

    .line 12
    .line 13
    move v0, v2

    .line 14
    :cond_0
    int-to-float v0, v0

    .line 15
    int-to-float v1, v1

    .line 16
    sub-float/2addr p1, v1

    .line 17
    div-float/2addr p1, v0

    .line 18
    invoke-virtual {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->setFraction(F)V

    .line 19
    .line 20
    .line 21
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrub:Lkotlin/jvm/functions/Function1;

    .line 22
    .line 23
    if-eqz p1, :cond_1

    .line 24
    .line 25
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 26
    .line 27
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    :cond_1
    return-void
.end method


# virtual methods
.method public final getFraction()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 2
    .line 3
    return p0
.end method

.method public final getOnScrub()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrub:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnScrubEnd()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubEnd:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnScrubStart()Lsy0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubStart:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getScrubbable()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 2
    .line 3
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    int-to-float v0, v0

    .line 9
    const/high16 v1, 0x40000000    # 2.0f

    .line 10
    .line 11
    div-float/2addr v0, v1

    .line 12
    iget v2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbRadius:I

    .line 13
    .line 14
    int-to-float v4, v2

    .line 15
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 16
    .line 17
    .line 18
    move-result v2

    .line 19
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbRadius:I

    .line 20
    .line 21
    sub-int/2addr v2, v3

    .line 22
    int-to-float v6, v2

    .line 23
    sub-float v2, v6, v4

    .line 24
    .line 25
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 26
    .line 27
    mul-float/2addr v2, v3

    .line 28
    add-float/2addr v2, v4

    .line 29
    iget v3, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->trackHeight:I

    .line 30
    .line 31
    int-to-float v3, v3

    .line 32
    div-float v8, v3, v1

    .line 33
    .line 34
    sub-float v5, v0, v8

    .line 35
    .line 36
    add-float v7, v0, v8

    .line 37
    .line 38
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 39
    .line 40
    if-eqz v1, :cond_0

    .line 41
    .line 42
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->trackPaint:Landroid/graphics/Paint;

    .line 43
    .line 44
    :goto_0
    move-object v10, v1

    .line 45
    goto :goto_1

    .line 46
    :cond_0
    iget-object v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledTrackPaint:Landroid/graphics/Paint;

    .line 47
    .line 48
    goto :goto_0

    .line 49
    :goto_1
    move v9, v8

    .line 50
    move-object v3, p1

    .line 51
    invoke-virtual/range {v3 .. v10}, Landroid/graphics/Canvas;->drawRoundRect(FFFFFFLandroid/graphics/Paint;)V

    .line 52
    .line 53
    .line 54
    iget p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 55
    .line 56
    const/4 v1, 0x0

    .line 57
    cmpl-float p1, p1, v1

    .line 58
    .line 59
    if-lez p1, :cond_2

    .line 60
    .line 61
    iget-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 62
    .line 63
    if-eqz p1, :cond_1

    .line 64
    .line 65
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->playedPaint:Landroid/graphics/Paint;

    .line 66
    .line 67
    :goto_2
    move-object v10, p1

    .line 68
    goto :goto_3

    .line 69
    :cond_1
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledPlayedPaint:Landroid/graphics/Paint;

    .line 70
    .line 71
    goto :goto_2

    .line 72
    :goto_3
    move v9, v8

    .line 73
    move v6, v2

    .line 74
    invoke-virtual/range {v3 .. v10}, Landroid/graphics/Canvas;->drawRoundRect(FFFFFFLandroid/graphics/Paint;)V

    .line 75
    .line 76
    .line 77
    goto :goto_4

    .line 78
    :cond_2
    move v6, v2

    .line 79
    :goto_4
    iget p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbRadius:I

    .line 80
    .line 81
    int-to-float p1, p1

    .line 82
    iget-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 83
    .line 84
    if-eqz v1, :cond_3

    .line 85
    .line 86
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->thumbPaint:Landroid/graphics/Paint;

    .line 87
    .line 88
    goto :goto_5

    .line 89
    :cond_3
    iget-object p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->disabledThumbPaint:Landroid/graphics/Paint;

    .line 90
    .line 91
    :goto_5
    invoke-virtual {v3, v6, v0, p1, p0}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 92
    .line 93
    .line 94
    return-void
.end method

.method public onTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 5
    .line 6
    const/4 v1, 0x0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    return v1

    .line 10
    :cond_0
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v2, 0x1

    .line 15
    if-eqz v0, :cond_5

    .line 16
    .line 17
    if-eq v0, v2, :cond_3

    .line 18
    .line 19
    const/4 v3, 0x2

    .line 20
    if-eq v0, v3, :cond_1

    .line 21
    .line 22
    const/4 v3, 0x3

    .line 23
    if-eq v0, v3, :cond_3

    .line 24
    .line 25
    invoke-super {p0, p1}, Landroid/view/View;->onTouchEvent(Landroid/view/MotionEvent;)Z

    .line 26
    .line 27
    .line 28
    move-result p0

    .line 29
    return p0

    .line 30
    :cond_1
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->dragging:Z

    .line 31
    .line 32
    if-eqz v0, :cond_2

    .line 33
    .line 34
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 35
    .line 36
    .line 37
    move-result p1

    .line 38
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->emitFraction(F)V

    .line 39
    .line 40
    .line 41
    :cond_2
    return v2

    .line 42
    :cond_3
    iget-boolean v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->dragging:Z

    .line 43
    .line 44
    if-eqz v0, :cond_4

    .line 45
    .line 46
    iput-boolean v1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->dragging:Z

    .line 47
    .line 48
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 49
    .line 50
    .line 51
    move-result p1

    .line 52
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->emitFraction(F)V

    .line 53
    .line 54
    .line 55
    iget-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubEnd:Lkotlin/jvm/functions/Function1;

    .line 56
    .line 57
    if-eqz p1, :cond_4

    .line 58
    .line 59
    iget p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 60
    .line 61
    invoke-static {p0}, Ljava/lang/Float;->valueOf(F)Ljava/lang/Float;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-interface {p1, p0}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 66
    .line 67
    .line 68
    :cond_4
    return v2

    .line 69
    :cond_5
    iput-boolean v2, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->dragging:Z

    .line 70
    .line 71
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 72
    .line 73
    .line 74
    move-result-object v0

    .line 75
    if-eqz v0, :cond_6

    .line 76
    .line 77
    invoke-interface {v0, v2}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 78
    .line 79
    .line 80
    :cond_6
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubStart:Lsy0;

    .line 81
    .line 82
    if-eqz v0, :cond_7

    .line 83
    .line 84
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 85
    .line 86
    .line 87
    :cond_7
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 88
    .line 89
    .line 90
    move-result p1

    .line 91
    invoke-direct {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->emitFraction(F)V

    .line 92
    .line 93
    .line 94
    return v2
.end method

.method public final setFraction(F)V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    const/high16 v1, 0x3f800000    # 1.0f

    .line 3
    .line 4
    invoke-static {p1, v0, v1}, Lhw3;->b(FFF)F

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    iput p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->fraction:F

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final setOnScrub(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrub:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnScrubEnd(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubEnd:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnScrubStart(Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->onScrubStart:Lsy0;

    .line 2
    .line 3
    return-void
.end method

.method public final setScrubbable(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$TimelineBar;->scrubbable:Z

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
