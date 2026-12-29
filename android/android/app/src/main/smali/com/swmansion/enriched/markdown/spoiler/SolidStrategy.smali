.class public final Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategy;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;
    }
.end annotation


# instance fields
.field private borderRadius:F

.field private color:I

.field private final rectF:Landroid/graphics/RectF;

.field private final segments:Ljava/util/Map;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Map<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            "Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;",
            ">;"
        }
    .end annotation
.end field

.field private final solidPaint:Landroid/graphics/Paint;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 5
    .line 6
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 10
    .line 11
    new-instance v0, Landroid/graphics/Paint;

    .line 12
    .line 13
    invoke-direct {v0}, Landroid/graphics/Paint;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->solidPaint:Landroid/graphics/Paint;

    .line 17
    .line 18
    new-instance v0, Landroid/graphics/RectF;

    .line 19
    .line 20
    invoke-direct {v0}, Landroid/graphics/RectF;-><init>()V

    .line 21
    .line 22
    .line 23
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->rectF:Landroid/graphics/RectF;

    .line 24
    .line 25
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->revealSpan$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Ljava/util/List;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Ljava/util/List;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final revealSpan$lambda$0(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Ljava/util/List;)Ln13;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 9
    .line 10
    .line 11
    move-result v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 19
    .line 20
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 21
    .line 22
    invoke-interface {v1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 23
    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 27
    .line 28
    return-object p0
.end method

.method private static final revealSpan$lambda$1(Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lsy0;)Ln13;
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 8
    .line 9
    invoke-interface {p0, p1}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    const/4 p1, 0x1

    .line 18
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setRevealing(Z)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setRevealCallback(Lsy0;)V

    .line 22
    .line 23
    .line 24
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 25
    .line 26
    return-object p0
.end method


# virtual methods
.method public applyStyle(Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getColor()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    iput v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->color:I

    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/SpoilerStyle;->getSolidBorderRadius()F

    .line 11
    .line 12
    .line 13
    move-result p1

    .line 14
    invoke-static {}, Landroid/content/res/Resources;->getSystem()Landroid/content/res/Resources;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    iget v0, v0, Landroid/util/DisplayMetrics;->density:F

    .line 23
    .line 24
    mul-float/2addr p1, v0

    .line 25
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->borderRadius:F

    .line 26
    .line 27
    return-void
.end method

.method public drawSegment(Landroid/graphics/Canvas;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;)V
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 14
    .line 15
    invoke-interface {v0, p3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    if-nez v1, :cond_0

    .line 20
    .line 21
    new-instance v2, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;

    .line 22
    .line 23
    const/16 v9, 0x1f

    .line 24
    .line 25
    const/4 v10, 0x0

    .line 26
    const/4 v3, 0x0

    .line 27
    const/4 v4, 0x0

    .line 28
    const-wide/16 v5, 0x0

    .line 29
    .line 30
    const/4 v7, 0x0

    .line 31
    const/4 v8, 0x0

    .line 32
    invoke-direct/range {v2 .. v10}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;-><init>(FZJZLsy0;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 33
    .line 34
    .line 35
    invoke-interface {v0, p3, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-object v1, v2

    .line 39
    :cond_0
    check-cast v1, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;

    .line 40
    .line 41
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealing()Z

    .line 42
    .line 43
    .line 44
    move-result p3

    .line 45
    if-eqz p3, :cond_3

    .line 46
    .line 47
    invoke-static {}, Landroid/os/SystemClock;->uptimeMillis()J

    .line 48
    .line 49
    .line 50
    move-result-wide v2

    .line 51
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealStartTime()J

    .line 52
    .line 53
    .line 54
    move-result-wide v4

    .line 55
    const-wide/16 v6, 0x0

    .line 56
    .line 57
    cmp-long p3, v4, v6

    .line 58
    .line 59
    if-gez p3, :cond_1

    .line 60
    .line 61
    invoke-virtual {v1, v2, v3}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setRevealStartTime(J)V

    .line 62
    .line 63
    .line 64
    :cond_1
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealStartTime()J

    .line 65
    .line 66
    .line 67
    move-result-wide v4

    .line 68
    sub-long/2addr v2, v4

    .line 69
    long-to-float p3, v2

    .line 70
    const/high16 v0, 0x43e10000    # 450.0f

    .line 71
    .line 72
    div-float/2addr p3, v0

    .line 73
    const/4 v0, 0x0

    .line 74
    const/high16 v2, 0x3f800000    # 1.0f

    .line 75
    .line 76
    invoke-static {p3, v0, v2}, Lhw3;->b(FFF)F

    .line 77
    .line 78
    .line 79
    move-result p3

    .line 80
    sub-float v0, v2, p3

    .line 81
    .line 82
    mul-float/2addr v0, v0

    .line 83
    invoke-virtual {v1, v0}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setAlpha(F)V

    .line 84
    .line 85
    .line 86
    cmpl-float p3, p3, v2

    .line 87
    .line 88
    if-ltz p3, :cond_3

    .line 89
    .line 90
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealFinished()Z

    .line 91
    .line 92
    .line 93
    move-result p3

    .line 94
    if-nez p3, :cond_3

    .line 95
    .line 96
    const/4 p3, 0x1

    .line 97
    invoke-virtual {v1, p3}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setRevealFinished(Z)V

    .line 98
    .line 99
    .line 100
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealCallback()Lsy0;

    .line 101
    .line 102
    .line 103
    move-result-object p3

    .line 104
    if-eqz p3, :cond_2

    .line 105
    .line 106
    invoke-interface {p3}, Lsy0;->invoke()Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    :cond_2
    const/4 p3, 0x0

    .line 110
    invoke-virtual {v1, p3}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->setRevealCallback(Lsy0;)V

    .line 111
    .line 112
    .line 113
    :cond_3
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealFinished()Z

    .line 114
    .line 115
    .line 116
    move-result p3

    .line 117
    if-nez p3, :cond_4

    .line 118
    .line 119
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->solidPaint:Landroid/graphics/Paint;

    .line 120
    .line 121
    iget v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->color:I

    .line 122
    .line 123
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getAlpha()F

    .line 124
    .line 125
    .line 126
    move-result v2

    .line 127
    invoke-static {v0, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawUtilsKt;->colorWithAlpha(IF)I

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    invoke-virtual {p3, v0}, Landroid/graphics/Paint;->setColor(I)V

    .line 132
    .line 133
    .line 134
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->rectF:Landroid/graphics/RectF;

    .line 135
    .line 136
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getLeft()F

    .line 137
    .line 138
    .line 139
    move-result v0

    .line 140
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getTop()F

    .line 141
    .line 142
    .line 143
    move-result v2

    .line 144
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getLeft()F

    .line 145
    .line 146
    .line 147
    move-result v3

    .line 148
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getWidth()F

    .line 149
    .line 150
    .line 151
    move-result v4

    .line 152
    add-float/2addr v4, v3

    .line 153
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getTop()F

    .line 154
    .line 155
    .line 156
    move-result v3

    .line 157
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/spoiler/SegmentRect;->getHeight()F

    .line 158
    .line 159
    .line 160
    move-result p4

    .line 161
    add-float/2addr p4, v3

    .line 162
    invoke-virtual {p3, v0, v2, v4, p4}, Landroid/graphics/RectF;->set(FFFF)V

    .line 163
    .line 164
    .line 165
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->rectF:Landroid/graphics/RectF;

    .line 166
    .line 167
    iget p4, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->borderRadius:F

    .line 168
    .line 169
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->solidPaint:Landroid/graphics/Paint;

    .line 170
    .line 171
    invoke-virtual {p1, p3, p4, p4, p0}, Landroid/graphics/Canvas;->drawRoundRect(Landroid/graphics/RectF;FFLandroid/graphics/Paint;)V

    .line 172
    .line 173
    .line 174
    :cond_4
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealing()Z

    .line 175
    .line 176
    .line 177
    move-result p0

    .line 178
    if-eqz p0, :cond_5

    .line 179
    .line 180
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->getRevealFinished()Z

    .line 181
    .line 182
    .line 183
    move-result p0

    .line 184
    if-nez p0, :cond_5

    .line 185
    .line 186
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getTextView()Landroid/widget/TextView;

    .line 187
    .line 188
    .line 189
    move-result-object p0

    .line 190
    invoke-virtual {p0}, Landroid/view/View;->postInvalidateOnAnimation()V

    .line 191
    .line 192
    .line 193
    :cond_5
    return-void
.end method

.method public pruneStaleSegments(Ljava/util/Set;)V
    .locals 2
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;",
            ">;)V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 5
    .line 6
    invoke-interface {v0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    invoke-static {v0, p1}, Lwk2;->h(Ljava/util/Set;Ljava/lang/Iterable;)Ljava/util/Set;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-interface {p1}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 19
    .line 20
    .line 21
    move-result v0

    .line 22
    if-eqz v0, :cond_0

    .line 23
    .line 24
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 25
    .line 26
    .line 27
    move-result-object v0

    .line 28
    check-cast v0, Lcom/swmansion/enriched/markdown/spoiler/SegmentKey;

    .line 29
    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 31
    .line 32
    invoke-interface {v1, v0}, Ljava/util/Map;->remove(Ljava/lang/Object;)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    goto :goto_0

    .line 36
    :cond_0
    return-void
.end method

.method public revealSpan(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;Lsy0;)V
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;",
            "Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;",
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 11
    .line 12
    invoke-interface {v0}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    new-instance v1, Lk92;

    .line 17
    .line 18
    const/4 v2, 0x7

    .line 19
    invoke-direct {v1, p0, v2}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 20
    .line 21
    .line 22
    new-instance v2, Lzh;

    .line 23
    .line 24
    const/4 v3, 0x5

    .line 25
    invoke-direct {v2, p0, v3}, Lzh;-><init>(Ljava/lang/Object;B)V

    .line 26
    .line 27
    .line 28
    invoke-static {p1, v0, p3, v1, v2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerStrategyKt;->revealSegments(Lcom/swmansion/enriched/markdown/spans/SpoilerSpan;Ljava/util/Set;Lsy0;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function2;)V

    .line 29
    .line 30
    .line 31
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerDrawContext;->getTextView()Landroid/widget/TextView;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p0}, Landroid/view/View;->invalidate()V

    .line 36
    .line 37
    .line 38
    return-void
.end method

.method public stop()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;->segments:Ljava/util/Map;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/Map;->clear()V

    .line 4
    .line 5
    .line 6
    return-void
.end method
