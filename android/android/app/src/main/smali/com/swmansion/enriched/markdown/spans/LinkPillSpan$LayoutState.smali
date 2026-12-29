.class final Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "LayoutState"
.end annotation


# instance fields
.field private availableWidth:F

.field private reservedWidth:I


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const v0, 0x7f7fffff    # Float.MAX_VALUE

    .line 5
    .line 6
    .line 7
    iput v0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->availableWidth:F

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final getAvailableWidth()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->availableWidth:F

    .line 2
    .line 3
    return p0
.end method

.method public final getReservedWidth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->reservedWidth:I

    .line 2
    .line 3
    return p0
.end method

.method public final setAvailableWidth(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->availableWidth:F

    .line 2
    .line 3
    return-void
.end method

.method public final setReservedWidth(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$LayoutState;->reservedWidth:I

    .line 2
    .line 3
    return-void
.end method
