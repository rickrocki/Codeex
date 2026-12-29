.class final Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/dsh/mobile/MediaPlayerActivity;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x12
    name = "PlayToggle"
.end annotation


# instance fields
.field private final circlePaint:Landroid/graphics/Paint;

.field private final glyphPaint:Landroid/graphics/Paint;

.field private playing:Z

.field final synthetic this$0:Lcom/dsh/mobile/MediaPlayerActivity;


# direct methods
.method public constructor <init>(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/content/Context;)V
    .locals 2

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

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
    const/high16 v1, 0x59000000

    .line 16
    .line 17
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 18
    .line 19
    .line 20
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->circlePaint:Landroid/graphics/Paint;

    .line 21
    .line 22
    new-instance p2, Landroid/graphics/Paint;

    .line 23
    .line 24
    invoke-direct {p2, v0}, Landroid/graphics/Paint;-><init>(I)V

    .line 25
    .line 26
    .line 27
    invoke-static {}, Lcom/dsh/mobile/MediaPlayerActivity;->access$getTEXT_PRIMARY$cp()I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    invoke-virtual {p2, v1}, Landroid/graphics/Paint;->setColor(I)V

    .line 32
    .line 33
    .line 34
    iput-object p2, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->glyphPaint:Landroid/graphics/Paint;

    .line 35
    .line 36
    invoke-virtual {p0, v0}, Landroid/view/View;->setClickable(Z)V

    .line 37
    .line 38
    .line 39
    new-instance p2, Lcom/dsh/mobile/i;

    .line 40
    .line 41
    invoke-direct {p2, p1}, Lcom/dsh/mobile/i;-><init>(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0, p2}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 45
    .line 46
    .line 47
    return-void
.end method

.method private static final _init_$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/dsh/mobile/MediaPlayerActivity;->access$togglePlayback(Lcom/dsh/mobile/MediaPlayerActivity;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->_init_$lambda$0(Lcom/dsh/mobile/MediaPlayerActivity;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final getPlaying()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->playing:Z

    .line 2
    .line 3
    return p0
.end method

.method public onDraw(Landroid/graphics/Canvas;)V
    .locals 12

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 5
    .line 6
    .line 7
    move-result v2

    .line 8
    int-to-float v2, v2

    .line 9
    const/high16 v3, 0x40000000    # 2.0f

    .line 10
    .line 11
    div-float v9, v2, v3

    .line 12
    .line 13
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    int-to-float v2, v2

    .line 18
    div-float/2addr v2, v3

    .line 19
    invoke-virtual {p0}, Landroid/view/View;->getWidth()I

    .line 20
    .line 21
    .line 22
    move-result v4

    .line 23
    invoke-virtual {p0}, Landroid/view/View;->getHeight()I

    .line 24
    .line 25
    .line 26
    move-result v5

    .line 27
    invoke-static {v4, v5}, Ljava/lang/Math;->min(II)I

    .line 28
    .line 29
    .line 30
    move-result v4

    .line 31
    int-to-float v4, v4

    .line 32
    div-float/2addr v4, v3

    .line 33
    iget-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->this$0:Lcom/dsh/mobile/MediaPlayerActivity;

    .line 34
    .line 35
    const/4 v6, 0x2

    .line 36
    invoke-static {v5, v6}, Lcom/dsh/mobile/MediaPlayerActivity;->access$dp(Lcom/dsh/mobile/MediaPlayerActivity;I)I

    .line 37
    .line 38
    .line 39
    move-result v5

    .line 40
    int-to-float v5, v5

    .line 41
    sub-float/2addr v4, v5

    .line 42
    iget-object v5, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->circlePaint:Landroid/graphics/Paint;

    .line 43
    .line 44
    invoke-virtual {p1, v9, v2, v4, v5}, Landroid/graphics/Canvas;->drawCircle(FFFLandroid/graphics/Paint;)V

    .line 45
    .line 46
    .line 47
    iget-boolean v5, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->playing:Z

    .line 48
    .line 49
    if-eqz v5, :cond_0

    .line 50
    .line 51
    const v5, 0x3e23d70a    # 0.16f

    .line 52
    .line 53
    .line 54
    mul-float v10, v4, v5

    .line 55
    .line 56
    const v5, 0x3f666666    # 0.9f

    .line 57
    .line 58
    .line 59
    mul-float/2addr v5, v4

    .line 60
    const v6, 0x3e3851ec    # 0.18f

    .line 61
    .line 62
    .line 63
    mul-float/2addr v4, v6

    .line 64
    div-float v6, v5, v3

    .line 65
    .line 66
    sub-float/2addr v2, v6

    .line 67
    div-float v11, v4, v3

    .line 68
    .line 69
    sub-float v4, v9, v11

    .line 70
    .line 71
    move v6, v3

    .line 72
    move v3, v2

    .line 73
    sub-float v2, v4, v10

    .line 74
    .line 75
    add-float/2addr v5, v3

    .line 76
    div-float v6, v10, v6

    .line 77
    .line 78
    iget-object v8, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->glyphPaint:Landroid/graphics/Paint;

    .line 79
    .line 80
    move v7, v6

    .line 81
    move-object v1, p1

    .line 82
    invoke-virtual/range {v1 .. v8}, Landroid/graphics/Canvas;->drawRoundRect(FFFFFFLandroid/graphics/Paint;)V

    .line 83
    .line 84
    .line 85
    move v4, v5

    .line 86
    move v5, v6

    .line 87
    add-float v1, v9, v11

    .line 88
    .line 89
    add-float/2addr v10, v1

    .line 90
    iget-object v7, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->glyphPaint:Landroid/graphics/Paint;

    .line 91
    .line 92
    move-object v0, p1

    .line 93
    move v2, v3

    .line 94
    move v3, v10

    .line 95
    invoke-virtual/range {v0 .. v7}, Landroid/graphics/Canvas;->drawRoundRect(FFFFFFLandroid/graphics/Paint;)V

    .line 96
    .line 97
    .line 98
    return-void

    .line 99
    :cond_0
    new-instance v3, Landroid/graphics/Path;

    .line 100
    .line 101
    invoke-direct {v3}, Landroid/graphics/Path;-><init>()V

    .line 102
    .line 103
    .line 104
    const v5, 0x3e851eb8    # 0.26f

    .line 105
    .line 106
    .line 107
    mul-float/2addr v5, v4

    .line 108
    sub-float v5, v9, v5

    .line 109
    .line 110
    const v6, 0x3ed70a3d    # 0.42f

    .line 111
    .line 112
    .line 113
    mul-float/2addr v6, v4

    .line 114
    sub-float v7, v2, v6

    .line 115
    .line 116
    invoke-virtual {v3, v5, v7}, Landroid/graphics/Path;->moveTo(FF)V

    .line 117
    .line 118
    .line 119
    add-float/2addr v6, v2

    .line 120
    invoke-virtual {v3, v5, v6}, Landroid/graphics/Path;->lineTo(FF)V

    .line 121
    .line 122
    .line 123
    const v5, 0x3ee147ae    # 0.44f

    .line 124
    .line 125
    .line 126
    mul-float/2addr v4, v5

    .line 127
    add-float/2addr v4, v9

    .line 128
    invoke-virtual {v3, v4, v2}, Landroid/graphics/Path;->lineTo(FF)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v3}, Landroid/graphics/Path;->close()V

    .line 132
    .line 133
    .line 134
    iget-object v0, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->glyphPaint:Landroid/graphics/Paint;

    .line 135
    .line 136
    invoke-virtual {p1, v3, v0}, Landroid/graphics/Canvas;->drawPath(Landroid/graphics/Path;Landroid/graphics/Paint;)V

    .line 137
    .line 138
    .line 139
    return-void
.end method

.method public final setPlaying(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/dsh/mobile/MediaPlayerActivity$PlayToggle;->playing:Z

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
