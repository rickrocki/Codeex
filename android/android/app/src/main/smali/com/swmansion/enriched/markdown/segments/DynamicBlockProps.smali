.class public final Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private copyAsMarkdownLabel:Ljava/lang/String;

.field private copyLabel:Ljava/lang/String;

.field private enableBlockContextMenu:Z

.field private enableCodeBlockPress:Z

.field private onCodeBlockPress:Lkotlin/jvm/functions/Function2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation
.end field

.field private onCopyPress:Lkotlin/jvm/functions/Function2;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->enableBlockContextMenu:Z

    .line 6
    .line 7
    const-string v0, ""

    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyLabel:Ljava/lang/String;

    .line 10
    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final getCopyAsMarkdownLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCopyLabel()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyLabel:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getEnableBlockContextMenu()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->enableBlockContextMenu:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getEnableCodeBlockPress()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->enableCodeBlockPress:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getOnCodeBlockPress()Lkotlin/jvm/functions/Function2;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->onCodeBlockPress:Lkotlin/jvm/functions/Function2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnCopyPress()Lkotlin/jvm/functions/Function2;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function2;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->onCopyPress:Lkotlin/jvm/functions/Function2;

    .line 2
    .line 3
    return-object p0
.end method

.method public final setCopyAsMarkdownLabel(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyAsMarkdownLabel:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method public final setCopyLabel(Ljava/lang/String;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->copyLabel:Ljava/lang/String;

    .line 5
    .line 6
    return-void
.end method

.method public final setEnableBlockContextMenu(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->enableBlockContextMenu:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setEnableCodeBlockPress(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->enableCodeBlockPress:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setOnCodeBlockPress(Lkotlin/jvm/functions/Function2;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->onCodeBlockPress:Lkotlin/jvm/functions/Function2;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnCopyPress(Lkotlin/jvm/functions/Function2;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function2;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->onCopyPress:Lkotlin/jvm/functions/Function2;

    .line 2
    .line 3
    return-void
.end method
