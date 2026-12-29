.class final Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/renderer/RendererFactory;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "DeferredSpan"
.end annotation


# instance fields
.field private end:I

.field private final span:Landroid/text/style/MetricAffectingSpan;

.field private start:I


# direct methods
.method public constructor <init>(Landroid/text/style/MetricAffectingSpan;II)V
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
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->span:Landroid/text/style/MetricAffectingSpan;

    .line 8
    .line 9
    iput p2, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->start:I

    .line 10
    .line 11
    iput p3, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->end:I

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getEnd()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->end:I

    .line 2
    .line 3
    return p0
.end method

.method public final getSpan()Landroid/text/style/MetricAffectingSpan;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->span:Landroid/text/style/MetricAffectingSpan;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStart()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->start:I

    .line 2
    .line 3
    return p0
.end method

.method public final setEnd(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->end:I

    .line 2
    .line 3
    return-void
.end method

.method public final setStart(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/RendererFactory$DeferredSpan;->start:I

    .line 2
    .line 3
    return-void
.end method
