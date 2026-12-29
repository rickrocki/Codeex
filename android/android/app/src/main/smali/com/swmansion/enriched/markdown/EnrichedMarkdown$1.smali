.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdown$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Landroid/view/ViewGroup$OnHierarchyChangeListener;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/EnrichedMarkdown;-><init>(Landroid/content/Context;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$1;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public onChildViewAdded(Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$1;->this$0:Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->access$applyBlockSlotReveal(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public onChildViewRemoved(Landroid/view/View;Landroid/view/View;)V
    .locals 0

    .line 1
    return-void
.end method
