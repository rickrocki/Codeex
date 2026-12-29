.class public interface abstract Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost$DefaultImpls;
    }
.end annotation


# direct methods
.method public static synthetic syncEmptyListAnchor$default(Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;ZLjava/lang/Integer;ILjava/lang/Object;)Z
    .locals 0

    .line 1
    if-nez p4, :cond_1

    .line 2
    .line 3
    and-int/lit8 p3, p3, 0x2

    .line 4
    .line 5
    if-eqz p3, :cond_0

    .line 6
    .line 7
    const/4 p2, 0x0

    .line 8
    :cond_0
    invoke-interface {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;->syncEmptyListAnchor(ZLjava/lang/Integer;)Z

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0

    .line 13
    :cond_1
    const-string p0, "Super calls with default arguments not supported in this target, function: syncEmptyListAnchor"

    .line 14
    .line 15
    invoke-static {p0}, Lyt2;->e(Ljava/lang/String;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    return p0
.end method


# virtual methods
.method public abstract forceScrollToSelection()V
.end method

.method public abstract getEditable()Landroid/text/Editable;
.end method

.method public abstract getEmitMarkdown()Z
.end method

.method public abstract getMarkdownShortcuts()Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
.end method

.method public abstract runAsATransaction(Lsy0;)V
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation
.end method

.method public abstract setViewSelection(I)V
.end method

.method public abstract syncCursorSizeWithBlock()V
.end method

.method public abstract syncEmptyListAnchor(ZLjava/lang/Integer;)Z
.end method

.method public abstract updateActiveMention()V
.end method
