.class public final Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;
.super Lcom/facebook/react/views/view/ReactViewGroup;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealTarget;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView$Companion;

.field private static final REVEAL_OVERHANG_DP:F = 64.0f


# instance fields
.field private growing:Z

.field private final revealOverhang:I

.field private slotId:Ljava/lang/String;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->Companion:Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;-><init>(Landroid/content/Context;)V

    .line 5
    .line 6
    .line 7
    const-string p1, ""

    .line 8
    .line 9
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->slotId:Ljava/lang/String;

    .line 10
    .line 11
    const/high16 p1, 0x42800000    # 64.0f

    .line 12
    .line 13
    invoke-static {p1}, Lcom/facebook/react/uimanager/PixelUtil;->toPixelFromDIP(F)F

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    float-to-int p1, p1

    .line 18
    iput p1, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->revealOverhang:I

    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;
    .locals 1

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->growing:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object p0, Lcom/facebook/react/uimanager/PointerEvents;->NONE:Lcom/facebook/react/uimanager/PointerEvents;

    .line 6
    .line 7
    return-object p0

    .line 8
    :cond_0
    invoke-super {p0}, Lcom/facebook/react/views/view/ReactViewGroup;->getPointerEvents()Lcom/facebook/react/uimanager/PointerEvents;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public getSlotId()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->slotId:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public setPointerEvents(Lcom/facebook/react/uimanager/PointerEvents;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/facebook/react/views/view/ReactViewGroup;->setPointerEvents(Lcom/facebook/react/uimanager/PointerEvents;)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public setReveal(ILjava/lang/Integer;)V
    .locals 1

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    const/4 v0, 0x1

    .line 4
    goto :goto_0

    .line 5
    :cond_0
    const/4 v0, 0x0

    .line 6
    :goto_0
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->growing:Z

    .line 7
    .line 8
    iget v0, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->revealOverhang:I

    .line 9
    .line 10
    invoke-static {p0, p1, p2, v0}, Lcom/swmansion/enriched/markdown/slots/BlockSlotRevealKt;->applyBlockSlotReveal(Landroid/view/View;ILjava/lang/Integer;I)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public setSlotId(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/slots/EnrichedMarkdownBlockSlotView;->slotId:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method
