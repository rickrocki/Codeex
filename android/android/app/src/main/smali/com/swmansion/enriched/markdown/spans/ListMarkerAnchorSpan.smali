.class public final Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LeadingMarginSpan;


# instance fields
.field private final marker:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/spans/BaseListSpan;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;->marker:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public drawLeadingMargin(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILjava/lang/CharSequence;IIZLandroid/text/Layout;)V
    .locals 10

    .line 1
    move-object/from16 p3, p8

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    if-eqz p11, :cond_0

    .line 10
    .line 11
    instance-of v0, p3, Landroid/text/Spanned;

    .line 12
    .line 13
    if-eqz v0, :cond_1

    .line 14
    .line 15
    check-cast p3, Landroid/text/Spanned;

    .line 16
    .line 17
    invoke-interface {p3, p0}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 18
    .line 19
    .line 20
    move-result p3

    .line 21
    move/from16 v9, p9

    .line 22
    .line 23
    if-eq p3, v9, :cond_2

    .line 24
    .line 25
    :cond_0
    return-void

    .line 26
    :cond_1
    move/from16 v9, p9

    .line 27
    .line 28
    :cond_2
    const/4 p3, 0x0

    .line 29
    if-gtz p4, :cond_3

    .line 30
    .line 31
    if-eqz p12, :cond_3

    .line 32
    .line 33
    invoke-virtual/range {p12 .. p12}, Landroid/text/Layout;->getWidth()I

    .line 34
    .line 35
    .line 36
    move-result p3

    .line 37
    :cond_3
    move v3, p3

    .line 38
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;->marker:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 39
    .line 40
    move-object v1, p1

    .line 41
    move-object v2, p2

    .line 42
    move v4, p4

    .line 43
    move v5, p5

    .line 44
    move/from16 v6, p6

    .line 45
    .line 46
    move/from16 v7, p7

    .line 47
    .line 48
    move-object/from16 v8, p12

    .line 49
    .line 50
    invoke-virtual/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/spans/BaseListSpan;->drawMarkerAt(Landroid/graphics/Canvas;Landroid/graphics/Paint;IIIIILandroid/text/Layout;I)V

    .line 51
    .line 52
    .line 53
    return-void
.end method

.method public getLeadingMargin(Z)I
    .locals 0

    .line 1
    const/4 p0, 0x0

    .line 2
    return p0
.end method

.method public final getMarker$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/spans/BaseListSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/spans/ListMarkerAnchorSpan;->marker:Lcom/swmansion/enriched/markdown/spans/BaseListSpan;

    .line 2
    .line 3
    return-object p0
.end method
