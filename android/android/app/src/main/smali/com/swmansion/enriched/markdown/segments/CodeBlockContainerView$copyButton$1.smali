.class public final Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;
.super Lr8;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 0

    .line 1
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lr8;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public getContentDescription()Ljava/lang/CharSequence;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView$copyButton$1;->this$0:Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyLabel()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
