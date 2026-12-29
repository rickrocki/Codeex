.class public final Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;
.super Landroid/view/View;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;


# instance fields
.field private kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

.field private revealFraction:F

.field private slotHeight:I

.field private slotId:Ljava/lang/String;

.field private final style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;)V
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 14
    .line 15
    .line 16
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 17
    .line 18
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotId:Ljava/lang/String;

    .line 19
    .line 20
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 21
    .line 22
    const/high16 p1, 0x3f800000    # 1.0f

    .line 23
    .line 24
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->revealFraction:F

    .line 25
    .line 26
    const/4 p1, 0x0

    .line 27
    invoke-virtual {p0, p1}, Landroid/view/View;->setClickable(Z)V

    .line 28
    .line 29
    .line 30
    invoke-virtual {p0, p1}, Landroid/view/View;->setFocusable(Z)V

    .line 31
    .line 32
    .line 33
    const/4 p1, 0x2

    .line 34
    invoke-virtual {p0, p1}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 35
    .line 36
    .line 37
    return-void
.end method


# virtual methods
.method public final getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRevealFraction()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->revealFraction:F

    .line 2
    .line 3
    return p0
.end method

.method public final getRevealedHeight()I
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotHeight:I

    .line 2
    .line 3
    int-to-float v0, v0

    .line 4
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->revealFraction:F

    .line 5
    .line 6
    mul-float/2addr v0, p0

    .line 7
    invoke-static {v0}, Lhj3;->b(F)I

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public getSegmentMarginBottom()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->marginBottom(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public getSegmentMarginTop()I
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 2
    .line 3
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 4
    .line 5
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;->marginTop(Lcom/swmansion/enriched/markdown/styles/StyleConfig;)I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    return p0
.end method

.method public final getSlotHeight()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotHeight:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSlotId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public onMeasure(II)V
    .locals 0

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->getRevealedHeight()I

    .line 6
    .line 7
    .line 8
    move-result p2

    .line 9
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final setKind(Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->kind:Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 5
    .line 6
    return-void
.end method

.method public final setRevealFraction(F)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->revealFraction:F

    .line 2
    .line 3
    cmpg-float v0, v0, p1

    .line 4
    .line 5
    if-nez v0, :cond_0

    .line 6
    .line 7
    return-void

    .line 8
    :cond_0
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->revealFraction:F

    .line 9
    .line 10
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public final setSlotHeight(I)V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotHeight:I

    .line 2
    .line 3
    if-ne v0, p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotHeight:I

    .line 7
    .line 8
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public final setSlotId(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->slotId:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method
