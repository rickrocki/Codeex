.class public final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/editing/EditPipelineHost;


# annotations
.annotation system Ldalvik/annotation/EnclosingMethod;
    value = Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;-><init>(Landroid/content/Context;)V
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x19
    name = null
.end annotation


# instance fields
.field final synthetic this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public forceScrollToSelection()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$forceScrollToSelection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public getEditable()Landroid/text/Editable;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0}, Lo8;->getText()Landroid/text/Editable;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public getEmitMarkdown()Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEmitMarkdown()Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getMarkdownShortcuts()Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getMarkdownShortcuts()Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public runAsATransaction(Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->runAsATransaction(Lsy0;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public setViewSelection(I)V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Landroid/widget/EditText;->setSelection(I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public syncCursorSizeWithBlock()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncCursorSizeWithBlock(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public syncEmptyListAnchor(ZLjava/lang/Integer;)Z
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$syncEmptyListAnchor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;ZLjava/lang/Integer;)Z

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public updateActiveMention()V
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView$editPipelineHost$1;->this$0:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->access$dispatchMentionUpdate(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method
