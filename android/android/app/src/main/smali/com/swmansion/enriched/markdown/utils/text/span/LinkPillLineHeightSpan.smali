.class final Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/text/style/LineHeightSpan;


# instance fields
.field private final synthetic $$delegate_0:Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;


# direct methods
.method public constructor <init>(F)V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;

    .line 5
    .line 6
    invoke-direct {v0, p1}, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;-><init>(F)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;->$$delegate_0:Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/span/LinkPillLineHeightSpan;->$$delegate_0:Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;

    .line 2
    .line 3
    invoke-virtual/range {p0 .. p6}, Lcom/swmansion/enriched/markdown/spans/LineHeightSpan;->chooseHeight(Ljava/lang/CharSequence;IIIILandroid/graphics/Paint$FontMetricsInt;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
