.class final Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "SegmentState"
.end annotation


# instance fields
.field private alpha:F

.field private revealCallback:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private revealFinished:Z

.field private revealStartTime:J

.field private revealing:Z


# direct methods
.method public constructor <init>()V
    .locals 9

    .line 45
    const/16 v7, 0x1f

    const/4 v8, 0x0

    const/4 v1, 0x0

    const/4 v2, 0x0

    const-wide/16 v3, 0x0

    const/4 v5, 0x0

    const/4 v6, 0x0

    move-object v0, p0

    invoke-direct/range {v0 .. v8}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;-><init>(FZJZLsy0;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    return-void
.end method

.method public constructor <init>(FZJZLsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(FZJZ",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 39
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 40
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->alpha:F

    .line 41
    iput-boolean p2, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealing:Z

    .line 42
    iput-wide p3, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealStartTime:J

    .line 43
    iput-boolean p5, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealFinished:Z

    .line 44
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealCallback:Lsy0;

    return-void
.end method

.method public synthetic constructor <init>(FZJZLsy0;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 1

    .line 1
    and-int/lit8 p8, p7, 0x1

    .line 2
    .line 3
    if-eqz p8, :cond_0

    .line 4
    .line 5
    const/high16 p1, 0x3f800000    # 1.0f

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p8, p7, 0x2

    .line 8
    .line 9
    const/4 v0, 0x0

    .line 10
    if-eqz p8, :cond_1

    .line 11
    .line 12
    move p2, v0

    .line 13
    :cond_1
    and-int/lit8 p8, p7, 0x4

    .line 14
    .line 15
    if-eqz p8, :cond_2

    .line 16
    .line 17
    const-wide/16 p3, -0x1

    .line 18
    .line 19
    :cond_2
    and-int/lit8 p8, p7, 0x8

    .line 20
    .line 21
    if-eqz p8, :cond_3

    .line 22
    .line 23
    move p5, v0

    .line 24
    :cond_3
    and-int/lit8 p7, p7, 0x10

    .line 25
    .line 26
    if-eqz p7, :cond_4

    .line 27
    .line 28
    const/4 p6, 0x0

    .line 29
    :cond_4
    move p7, p5

    .line 30
    move-object p8, p6

    .line 31
    move-wide p5, p3

    .line 32
    move p3, p1

    .line 33
    move p4, p2

    .line 34
    move-object p2, p0

    .line 35
    invoke-direct/range {p2 .. p8}, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;-><init>(FZJZLsy0;)V

    .line 36
    .line 37
    .line 38
    return-void
.end method


# virtual methods
.method public final getAlpha()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->alpha:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRevealCallback()Lsy0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lsy0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealCallback:Lsy0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRevealFinished()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealFinished:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getRevealStartTime()J
    .locals 2

    .line 1
    iget-wide v0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealStartTime:J

    .line 2
    .line 3
    return-wide v0
.end method

.method public final getRevealing()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealing:Z

    .line 2
    .line 3
    return p0
.end method

.method public final setAlpha(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->alpha:F

    .line 2
    .line 3
    return-void
.end method

.method public final setRevealCallback(Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealCallback:Lsy0;

    .line 2
    .line 3
    return-void
.end method

.method public final setRevealFinished(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealFinished:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setRevealStartTime(J)V
    .locals 0

    .line 1
    iput-wide p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealStartTime:J

    .line 2
    .line 3
    return-void
.end method

.method public final setRevealing(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/spoiler/SolidStrategy$SegmentState;->revealing:Z

    .line 2
    .line 3
    return-void
.end method
