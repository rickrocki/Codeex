.class public final Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;
.super Lcom/facebook/react/uimanager/SimpleViewManager;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface;


# annotations
.annotation runtime Lcom/facebook/react/module/annotations/ReactModule;
    name = "EnrichedMarkdownTextInput"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/SimpleViewManager<",
        "Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;",
        ">;",
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerInterface<",
        "Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager$Companion;

.field public static final NAME:Ljava/lang/String; = "EnrichedMarkdownTextInput"


# instance fields
.field private final delegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->Companion:Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lcom/facebook/react/uimanager/SimpleViewManager;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerDelegate;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextInputManagerDelegate;-><init>(Lcom/facebook/react/uimanager/BaseViewManager;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->delegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public bridge synthetic blur(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->blur(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public blur(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->clearFocus()V

    :cond_0
    return-void
.end method

.method public bridge synthetic copyToClipboard(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->copyToClipboard(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public copyToClipboard(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->copyToClipboard()V

    :cond_0
    return-void
.end method

.method public bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 10
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    move-result-object p0

    return-object p0
.end method

.method public createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    return-object p0
.end method

.method public bridge synthetic focus(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->focus(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public focus(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->requestFocusProgrammatically()Z

    :cond_0
    return-void
.end method

.method public getDelegate()Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->delegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

    .line 2
    .line 3
    return-object p0
.end method

.method public getExportedCustomDirectEventTypeConstants()Ljava/util/Map;
    .locals 15
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Map<",
            "Ljava/lang/String;",
            "Ljava/lang/Object;",
            ">;"
        }
    .end annotation

    .line 1
    const-string v13, "onChangeMention"

    .line 2
    .line 3
    const-string v14, "onEndMention"

    .line 4
    .line 5
    const-string v0, "onChangeText"

    .line 6
    .line 7
    const-string v1, "onChangeMarkdown"

    .line 8
    .line 9
    const-string v2, "onChangeSelection"

    .line 10
    .line 11
    const-string v3, "onChangeState"

    .line 12
    .line 13
    const-string v4, "onInputKeyPress"

    .line 14
    .line 15
    const-string v5, "onRequestMarkdownResult"

    .line 16
    .line 17
    const-string v6, "onRequestCaretRectResult"

    .line 18
    .line 19
    const-string v7, "onCaretRectChange"

    .line 20
    .line 21
    const-string v8, "onInputFocus"

    .line 22
    .line 23
    const-string v9, "onInputBlur"

    .line 24
    .line 25
    const-string v10, "onContextMenuItemPress"

    .line 26
    .line 27
    const-string v11, "onLinkDetected"

    .line 28
    .line 29
    const-string v12, "onStartMention"

    .line 30
    .line 31
    filled-new-array/range {v0 .. v14}, [Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-static {p0}, Lq20;->g([Ljava/lang/Object;)Ljava/util/List;

    .line 36
    .line 37
    .line 38
    move-result-object p0

    .line 39
    new-instance v0, Ljava/util/LinkedHashMap;

    .line 40
    .line 41
    invoke-direct {v0}, Ljava/util/LinkedHashMap;-><init>()V

    .line 42
    .line 43
    .line 44
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 49
    .line 50
    .line 51
    move-result v1

    .line 52
    if-eqz v1, :cond_0

    .line 53
    .line 54
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v1

    .line 58
    move-object v2, v1

    .line 59
    check-cast v2, Ljava/lang/String;

    .line 60
    .line 61
    const-string v3, "registrationName"

    .line 62
    .line 63
    invoke-static {v3, v2}, Ljava/util/Collections;->singletonMap(Ljava/lang/Object;Ljava/lang/Object;)Ljava/util/Map;

    .line 64
    .line 65
    .line 66
    move-result-object v2

    .line 67
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 68
    .line 69
    .line 70
    invoke-interface {v0, v1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 71
    .line 72
    .line 73
    goto :goto_0

    .line 74
    :cond_0
    return-object v0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "EnrichedMarkdownTextInput"

    .line 2
    .line 3
    return-object p0
.end method

.method public bridge synthetic indentList(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->indentList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public indentList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->indentList()V

    :cond_0
    return-void
.end method

.method public bridge synthetic insertLink(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->insertLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method public insertLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p3, :cond_1

    .line 2
    .line 3
    if-eqz p1, :cond_1

    .line 4
    .line 5
    if-nez p2, :cond_0

    .line 6
    .line 7
    move-object p2, p3

    .line 8
    :cond_0
    invoke-virtual {p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertLinkAtCursor(Ljava/lang/String;Ljava/lang/String;)V

    .line 9
    .line 10
    .line 11
    :cond_1
    return-void
.end method

.method public bridge synthetic insertMention(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->insertMention(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;)V

    return-void
.end method

.method public insertMention(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p3, :cond_0

    .line 4
    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertMention(Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public bridge synthetic insertText(Landroid/view/View;Ljava/lang/String;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->insertText(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    return-void
.end method

.method public insertText(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->insertTextAtCursor(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public measure(Landroid/content/Context;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;FLuc3;FLuc3;[F)J
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    if-eqz p2, :cond_0

    .line 5
    .line 6
    const-string p0, "viewTag"

    .line 7
    .line 8
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    :goto_0
    move-object p2, p1

    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    goto :goto_0

    .line 20
    :goto_1
    sget-object p1, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;

    .line 21
    .line 22
    move p4, p5

    .line 23
    move p5, p7

    .line 24
    move-object p6, p8

    .line 25
    move-object p7, p3

    .line 26
    move-object p3, p0

    .line 27
    invoke-virtual/range {p1 .. p7}, Lcom/swmansion/enriched/markdown/input/layout/InputMeasurementStore;->getMeasureById(Landroid/content/Context;Ljava/lang/Integer;FFLuc3;Lcom/facebook/react/bridge/ReadableMap;)J

    .line 28
    .line 29
    .line 30
    move-result-wide p0

    .line 31
    return-wide p0
.end method

.method public bridge synthetic onAfterUpdateTransaction(Landroid/view/View;)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManager;->onAfterUpdateTransaction(Landroid/view/View;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->afterUpdateTransaction()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public bridge synthetic onDropViewInstance(Landroid/view/View;)V
    .locals 0

    .line 18
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->onDropViewInstance(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public onDropViewInstance(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->dismissActiveMention()V

    .line 5
    .line 6
    .line 7
    invoke-super {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManager;->onDropViewInstance(Landroid/view/View;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getLayoutManager()Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/input/layout/InputLayoutManager;->release()V

    .line 15
    .line 16
    .line 17
    return-void
.end method

.method public bridge synthetic outdentList(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->outdentList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public outdentList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->outdentList()V

    :cond_0
    return-void
.end method

.method public bridge synthetic redo(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->redo(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public redo(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 7
    return-void
.end method

.method public bridge synthetic removeLink(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->removeLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public removeLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->removeLinkAtCursor()V

    :cond_0
    return-void
.end method

.method public bridge synthetic requestCaretRect(Landroid/view/View;I)V
    .locals 0

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->requestCaretRect(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V

    return-void
.end method

.method public requestCaretRect(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitRequestCaretRectResult(I)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public bridge synthetic requestMarkdown(Landroid/view/View;I)V
    .locals 0

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->requestMarkdown(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V

    return-void
.end method

.method public requestMarkdown(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getEventEmitter()Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    if-eqz p0, :cond_0

    .line 8
    .line 9
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/input/layout/InputEventEmitter;->emitRequestMarkdownResult(I)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public bridge synthetic setAutoCapitalize(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "autoCapitalize"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setAutoCapitalize(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAutoCapitalize(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "autoCapitalize"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setAutoCapitalize(Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setAutoFocus(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "autoFocus"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setAutoFocus(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAutoFocus(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "autoFocus"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setAutoFocusRequested(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "color"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "color"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setColorFromProps(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "contextMenuItems"
    .end annotation

    .line 65
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setContextMenuItems(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setContextMenuItems(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 3
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "contextMenuItems"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    const/4 p0, 0x0

    .line 5
    if-eqz p2, :cond_1

    .line 6
    .line 7
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    goto :goto_0

    .line 12
    :cond_1
    move v0, p0

    .line 13
    :goto_0
    invoke-static {p0, v0}, Lhw3;->i(II)Lof1;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    new-instance v0, Ljava/util/ArrayList;

    .line 18
    .line 19
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 20
    .line 21
    .line 22
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    :cond_2
    :goto_1
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result v1

    .line 30
    if-eqz v1, :cond_4

    .line 31
    .line 32
    move-object v1, p0

    .line 33
    check-cast v1, Lnf1;

    .line 34
    .line 35
    invoke-virtual {v1}, Lnf1;->nextInt()I

    .line 36
    .line 37
    .line 38
    move-result v1

    .line 39
    if-eqz p2, :cond_3

    .line 40
    .line 41
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableArray;->getMap(I)Lcom/facebook/react/bridge/ReadableMap;

    .line 42
    .line 43
    .line 44
    move-result-object v1

    .line 45
    if-eqz v1, :cond_3

    .line 46
    .line 47
    const-string v2, "text"

    .line 48
    .line 49
    invoke-interface {v1, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v1

    .line 53
    goto :goto_2

    .line 54
    :cond_3
    const/4 v1, 0x0

    .line 55
    :goto_2
    if-eqz v1, :cond_2

    .line 56
    .line 57
    invoke-interface {v0, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    goto :goto_1

    .line 61
    :cond_4
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setContextMenuItems(Ljava/util/List;)V

    .line 62
    .line 63
    .line 64
    return-void
.end method

.method public bridge synthetic setCursorColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "cursorColor"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setCursorColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setCursorColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "cursorColor"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setCursorColorFromProps(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setDefaultValue(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "defaultValue"
    .end annotation

    .line 21
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setDefaultValue(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    return-void
.end method

.method public setDefaultValue(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "defaultValue"
    .end annotation

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1}, Lo8;->getText()Landroid/text/Editable;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-interface {p0}, Ljava/lang/CharSequence;->length()I

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    if-nez p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setValueFromJS(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    return-void
.end method

.method public bridge synthetic setEditable(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "editable"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setEditable(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEditable(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "editable"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Landroid/view/View;->setEnabled(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setFontFamily(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "fontFamily"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setFontFamily(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setFontFamily(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "fontFamily"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setFontFamily(Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setFontSize(Landroid/view/View;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 16.0f
        name = "fontSize"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setFontSize(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;F)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setFontSize(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 16.0f
        name = "fontSize"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setFontSizeFromProps(F)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setFontWeight(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "fontWeight"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setFontWeight(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setFontWeight(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "fontWeight"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setFontWeight(Ljava/lang/String;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setFormatMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "formatMenuConfig"
    .end annotation

    .line 141
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setFormatMenuConfig(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setFormatMenuConfig(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 17
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "formatMenuConfig"
    .end annotation

    .line 1
    move-object/from16 v0, p2

    .line 2
    .line 3
    if-nez p1, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getContextMenu()Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    if-nez v0, :cond_1

    .line 11
    .line 12
    new-instance v2, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 13
    .line 14
    const/16 v15, 0xfff

    .line 15
    .line 16
    const/16 v16, 0x0

    .line 17
    .line 18
    const/4 v3, 0x0

    .line 19
    const/4 v4, 0x0

    .line 20
    const/4 v5, 0x0

    .line 21
    const/4 v6, 0x0

    .line 22
    const/4 v7, 0x0

    .line 23
    const/4 v8, 0x0

    .line 24
    const/4 v9, 0x0

    .line 25
    const/4 v10, 0x0

    .line 26
    const/4 v11, 0x0

    .line 27
    const/4 v12, 0x0

    .line 28
    const/4 v13, 0x0

    .line 29
    const/4 v14, 0x0

    .line 30
    invoke-direct/range {v2 .. v16}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 31
    .line 32
    .line 33
    goto/16 :goto_2

    .line 34
    .line 35
    :cond_1
    new-instance v3, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;

    .line 36
    .line 37
    const-string v2, "bold"

    .line 38
    .line 39
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 40
    .line 41
    .line 42
    move-result v4

    .line 43
    const-string v2, "boldLabel"

    .line 44
    .line 45
    invoke-interface {v0, v2}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object v2

    .line 49
    const-string v5, ""

    .line 50
    .line 51
    if-nez v2, :cond_2

    .line 52
    .line 53
    move-object v2, v5

    .line 54
    :cond_2
    const-string v6, "italic"

    .line 55
    .line 56
    invoke-interface {v0, v6}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 57
    .line 58
    .line 59
    move-result v6

    .line 60
    const-string v7, "italicLabel"

    .line 61
    .line 62
    invoke-interface {v0, v7}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object v7

    .line 66
    if-nez v7, :cond_3

    .line 67
    .line 68
    move-object v7, v5

    .line 69
    :cond_3
    const-string v8, "underline"

    .line 70
    .line 71
    invoke-interface {v0, v8}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 72
    .line 73
    .line 74
    move-result v8

    .line 75
    const-string v9, "underlineLabel"

    .line 76
    .line 77
    invoke-interface {v0, v9}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 78
    .line 79
    .line 80
    move-result-object v9

    .line 81
    if-nez v9, :cond_4

    .line 82
    .line 83
    move-object v9, v5

    .line 84
    :cond_4
    const-string v10, "strikethrough"

    .line 85
    .line 86
    invoke-interface {v0, v10}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 87
    .line 88
    .line 89
    move-result v10

    .line 90
    const-string v11, "strikethroughLabel"

    .line 91
    .line 92
    invoke-interface {v0, v11}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 93
    .line 94
    .line 95
    move-result-object v11

    .line 96
    if-nez v11, :cond_5

    .line 97
    .line 98
    move-object v11, v5

    .line 99
    :cond_5
    const-string v12, "spoiler"

    .line 100
    .line 101
    invoke-interface {v0, v12}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 102
    .line 103
    .line 104
    move-result v12

    .line 105
    const-string v13, "spoilerLabel"

    .line 106
    .line 107
    invoke-interface {v0, v13}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 108
    .line 109
    .line 110
    move-result-object v13

    .line 111
    if-nez v13, :cond_6

    .line 112
    .line 113
    move-object v13, v5

    .line 114
    :cond_6
    const-string v14, "link"

    .line 115
    .line 116
    invoke-interface {v0, v14}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 117
    .line 118
    .line 119
    move-result v14

    .line 120
    const-string v15, "linkLabel"

    .line 121
    .line 122
    invoke-interface {v0, v15}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 123
    .line 124
    .line 125
    move-result-object v0

    .line 126
    if-nez v0, :cond_7

    .line 127
    .line 128
    move-object v15, v5

    .line 129
    :goto_0
    move-object v5, v2

    .line 130
    goto :goto_1

    .line 131
    :cond_7
    move-object v15, v0

    .line 132
    goto :goto_0

    .line 133
    :goto_1
    invoke-direct/range {v3 .. v15}, Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;ZLjava/lang/String;)V

    .line 134
    .line 135
    .line 136
    move-object v2, v3

    .line 137
    :goto_2
    invoke-virtual {v1, v2}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->setFormatMenuConfig(Lcom/swmansion/enriched/markdown/input/toolbar/FormatMenuConfig;)V

    .line 138
    .line 139
    .line 140
    return-void
.end method

.method public bridge synthetic setIsOnChangeMarkdownSet(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "isOnChangeMarkdownSet"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setIsOnChangeMarkdownSet(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setIsOnChangeMarkdownSet(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "isOnChangeMarkdownSet"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setEmitMarkdown(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setLineHeight(Landroid/view/View;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 0.0f
        name = "lineHeight"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setLineHeight(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;F)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setLineHeight(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 0.0f
        name = "lineHeight"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setLineHeightFromProps(F)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setLink(Landroid/view/View;Ljava/lang/String;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    return-void
.end method

.method public setLink(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setLinkForSelection(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic setLinkRegex(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkRegex"
    .end annotation

    .line 63
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setLinkRegex(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setLinkRegex(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 7
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkRegex"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    if-eqz p2, :cond_2

    .line 5
    .line 6
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 7
    .line 8
    const-string p0, "pattern"

    .line 9
    .line 10
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    if-nez p0, :cond_1

    .line 15
    .line 16
    const-string p0, ""

    .line 17
    .line 18
    :cond_1
    move-object v1, p0

    .line 19
    const-string p0, "caseInsensitive"

    .line 20
    .line 21
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result v2

    .line 25
    const-string p0, "dotAll"

    .line 26
    .line 27
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result v3

    .line 31
    const-string p0, "isDisabled"

    .line 32
    .line 33
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    const-string p0, "isDefault"

    .line 38
    .line 39
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 40
    .line 41
    .line 42
    move-result v5

    .line 43
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;-><init>(Ljava/lang/String;ZZZZ)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_2
    new-instance v1, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 48
    .line 49
    const/4 v5, 0x0

    .line 50
    const/4 v6, 0x1

    .line 51
    const-string v2, ""

    .line 52
    .line 53
    const/4 v3, 0x0

    .line 54
    const/4 v4, 0x0

    .line 55
    invoke-direct/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;-><init>(Ljava/lang/String;ZZZZ)V

    .line 56
    .line 57
    .line 58
    move-object v0, v1

    .line 59
    :goto_0
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 60
    .line 61
    .line 62
    return-void
.end method

.method public bridge synthetic setMarkdownShortcuts(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownShortcuts"
    .end annotation

    .line 44
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setMarkdownShortcuts(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setMarkdownShortcuts(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 6
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownShortcuts"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    if-nez p2, :cond_1

    .line 5
    .line 6
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 7
    .line 8
    const/4 v4, 0x7

    .line 9
    const/4 v5, 0x0

    .line 10
    const/4 v1, 0x0

    .line 11
    const/4 v2, 0x0

    .line 12
    const/4 v3, 0x0

    .line 13
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 14
    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;

    .line 18
    .line 19
    const-string p0, "heading"

    .line 20
    .line 21
    invoke-interface {p2, p0}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 22
    .line 23
    .line 24
    move-result p0

    .line 25
    const-string v1, "unorderedList"

    .line 26
    .line 27
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    const-string v2, "orderedList"

    .line 32
    .line 33
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 34
    .line 35
    .line 36
    move-result p2

    .line 37
    invoke-direct {v0, p0, v1, p2}, Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;-><init>(ZZZ)V

    .line 38
    .line 39
    .line 40
    :goto_0
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setMarkdownShortcuts(Lcom/swmansion/enriched/markdown/input/editing/MarkdownShortcutsConfig;)V

    .line 41
    .line 42
    .line 43
    return-void
.end method

.method public bridge synthetic setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    .line 15
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setMarkdownStyle(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setMarkdownStyle(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;

    .line 6
    .line 7
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/utils/input/MarkdownStyleParser;->parse(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setMarkdownStyleFromProps(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V

    .line 12
    .line 13
    .line 14
    :cond_0
    return-void
.end method

.method public bridge synthetic setMentionIndicators(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "mentionIndicators"
    .end annotation

    .line 86
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setMentionIndicators(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setMentionIndicators(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 4
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "mentionIndicators"
    .end annotation

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p2, :cond_0

    .line 3
    .line 4
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 5
    .line 6
    .line 7
    move-result v0

    .line 8
    goto :goto_0

    .line 9
    :cond_0
    move v0, p0

    .line 10
    :goto_0
    invoke-static {p0, v0}, Lhw3;->i(II)Lof1;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    new-instance v1, Ljava/util/ArrayList;

    .line 15
    .line 16
    invoke-direct {v1}, Ljava/util/ArrayList;-><init>()V

    .line 17
    .line 18
    .line 19
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    :cond_1
    :goto_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    if-eqz v2, :cond_3

    .line 28
    .line 29
    move-object v2, v0

    .line 30
    check-cast v2, Lnf1;

    .line 31
    .line 32
    invoke-virtual {v2}, Lnf1;->nextInt()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    if-eqz p2, :cond_2

    .line 37
    .line 38
    invoke-interface {p2, v2}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object v2

    .line 42
    goto :goto_2

    .line 43
    :cond_2
    const/4 v2, 0x0

    .line 44
    :goto_2
    if-eqz v2, :cond_1

    .line 45
    .line 46
    invoke-interface {v1, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 47
    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_3
    new-instance p2, Ljava/util/ArrayList;

    .line 51
    .line 52
    invoke-direct {p2}, Ljava/util/ArrayList;-><init>()V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v1}, Ljava/util/ArrayList;->size()I

    .line 56
    .line 57
    .line 58
    move-result v0

    .line 59
    :cond_4
    :goto_3
    if-ge p0, v0, :cond_5

    .line 60
    .line 61
    invoke-virtual {v1, p0}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v2

    .line 65
    add-int/lit8 p0, p0, 0x1

    .line 66
    .line 67
    move-object v3, v2

    .line 68
    check-cast v3, Ljava/lang/String;

    .line 69
    .line 70
    invoke-interface {v3}, Ljava/lang/CharSequence;->length()I

    .line 71
    .line 72
    .line 73
    move-result v3

    .line 74
    if-lez v3, :cond_4

    .line 75
    .line 76
    invoke-interface {p2, v2}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    goto :goto_3

    .line 80
    :cond_5
    if-eqz p1, :cond_6

    .line 81
    .line 82
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setMentionIndicators(Ljava/util/List;)V

    .line 83
    .line 84
    .line 85
    :cond_6
    return-void
.end method

.method public bridge synthetic setMultiline(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "multiline"
    .end annotation

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setMultiline(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V

    return-void
.end method

.method public setMultiline(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "multiline"
    .end annotation

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    xor-int/lit8 p2, p2, 0x1

    .line 4
    .line 5
    invoke-virtual {p1, p2}, Landroid/widget/TextView;->setSingleLine(Z)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic setPadding(Landroid/view/View;IIII)V
    .locals 0

    .line 10
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setPadding(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;IIII)V

    return-void
.end method

.method public setPadding(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;IIII)V
    .locals 0

    .line 1
    invoke-super/range {p0 .. p5}, Lcom/facebook/react/uimanager/ViewManager;->setPadding(Landroid/view/View;IIII)V

    .line 2
    .line 3
    .line 4
    if-eqz p1, :cond_0

    .line 5
    .line 6
    invoke-virtual {p1, p2, p3, p4, p5}, Landroid/view/View;->setPadding(IIII)V

    .line 7
    .line 8
    .line 9
    :cond_0
    return-void
.end method

.method public bridge synthetic setPlaceholder(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "placeholder"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setPlaceholder(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setPlaceholder(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "placeholder"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setUserHint(Ljava/lang/CharSequence;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setPlaceholderTextColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "placeholderTextColor"
    .end annotation

    .line 17
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setPlaceholderTextColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V

    return-void
.end method

.method public setPlaceholderTextColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "placeholderTextColor"
    .end annotation

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    goto :goto_0

    .line 10
    :cond_0
    const p0, -0x777778

    .line 11
    .line 12
    .line 13
    :goto_0
    invoke-virtual {p1, p0}, Landroid/widget/TextView;->setHintTextColor(I)V

    .line 14
    .line 15
    .line 16
    :cond_1
    return-void
.end method

.method public bridge synthetic setScrollEnabled(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "scrollEnabled"
    .end annotation

    .line 10
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setScrollEnabled(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V

    return-void
.end method

.method public setScrollEnabled(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "scrollEnabled"
    .end annotation

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setScrollEnabled(Z)V

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1, p2}, Landroid/view/View;->setVerticalScrollBarEnabled(Z)V

    .line 7
    .line 8
    .line 9
    :cond_0
    return-void
.end method

.method public bridge synthetic setSelection(Landroid/view/View;II)V
    .locals 0

    .line 30
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setSelection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;II)V

    return-void
.end method

.method public setSelection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;II)V
    .locals 1

    .line 1
    const/4 p0, 0x0

    .line 2
    if-eqz p1, :cond_0

    .line 3
    .line 4
    invoke-virtual {p1}, Lo8;->getText()Landroid/text/Editable;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    if-eqz v0, :cond_0

    .line 9
    .line 10
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    move v0, p0

    .line 16
    :goto_0
    invoke-static {p2, p0, v0}, Lhw3;->c(III)I

    .line 17
    .line 18
    .line 19
    move-result p2

    .line 20
    invoke-static {p3, p0, v0}, Lhw3;->c(III)I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p1, :cond_1

    .line 25
    .line 26
    invoke-virtual {p1, p2, p0}, Landroid/widget/EditText;->setSelection(II)V

    .line 27
    .line 28
    .line 29
    :cond_1
    return-void
.end method

.method public bridge synthetic setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "selectionColor"
    .end annotation

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setSelectionColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V

    return-void
.end method

.method public setSelectionColor(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/Integer;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        customType = "Color"
        name = "selectionColor"
    .end annotation

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Integer;->intValue()I

    .line 6
    .line 7
    .line 8
    move-result p0

    .line 9
    invoke-virtual {p1, p0}, Landroid/widget/TextView;->setHighlightColor(I)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "selectionMenuConfig"
    .end annotation

    .line 64
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 7
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "selectionMenuConfig"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->getContextMenu()Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-nez p2, :cond_1

    .line 9
    .line 10
    new-instance v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 11
    .line 12
    const/16 v5, 0xf

    .line 13
    .line 14
    const/4 v6, 0x0

    .line 15
    const/4 v1, 0x0

    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    const/4 v4, 0x0

    .line 19
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 20
    .line 21
    .line 22
    goto :goto_0

    .line 23
    :cond_1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;

    .line 24
    .line 25
    const-string p1, "format"

    .line 26
    .line 27
    invoke-interface {p2, p1}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 28
    .line 29
    .line 30
    move-result p1

    .line 31
    const-string v1, "formatLabel"

    .line 32
    .line 33
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 34
    .line 35
    .line 36
    move-result-object v1

    .line 37
    const-string v2, ""

    .line 38
    .line 39
    if-nez v1, :cond_2

    .line 40
    .line 41
    move-object v1, v2

    .line 42
    :cond_2
    const-string v3, "copyAsMarkdown"

    .line 43
    .line 44
    invoke-interface {p2, v3}, Lcom/facebook/react/bridge/ReadableMap;->getBoolean(Ljava/lang/String;)Z

    .line 45
    .line 46
    .line 47
    move-result v3

    .line 48
    const-string v4, "copyAsMarkdownLabel"

    .line 49
    .line 50
    invoke-interface {p2, v4}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 51
    .line 52
    .line 53
    move-result-object p2

    .line 54
    if-eqz p2, :cond_3

    .line 55
    .line 56
    move-object v2, p2

    .line 57
    :cond_3
    invoke-direct {v0, p1, v1, v3, v2}, Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;-><init>(ZLjava/lang/String;ZLjava/lang/String;)V

    .line 58
    .line 59
    .line 60
    :goto_0
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/input/toolbar/InputContextMenu;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/input/toolbar/InputSelectionMenuConfig;)V

    .line 61
    .line 62
    .line 63
    return-void
.end method

.method public bridge synthetic setValue(Landroid/view/View;Ljava/lang/String;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setValue(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    return-void
.end method

.method public setValue(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setValueFromJS(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic setWritingDirection(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "writingDirection"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->setWritingDirection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setWritingDirection(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "writingDirection"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic startMention(Landroid/view/View;Ljava/lang/String;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->startMention(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V

    return-void
.end method

.method public startMention(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Ljava/lang/String;)V
    .locals 0

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    if-eqz p1, :cond_0

    .line 4
    .line 5
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->startMention(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleBold(Landroid/view/View;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleBold(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public toggleBold(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->BOLD:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleHeading(Landroid/view/View;I)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleHeading(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public toggleHeading(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;I)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleHeading(I)V

    :cond_0
    return-void
.end method

.method public bridge synthetic toggleItalic(Landroid/view/View;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleItalic(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public toggleItalic(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->ITALIC:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleOrderedList(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleOrderedList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public toggleOrderedList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleOrderedList()V

    :cond_0
    return-void
.end method

.method public bridge synthetic toggleSpoiler(Landroid/view/View;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleSpoiler(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public toggleSpoiler(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->SPOILER:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleStrikethrough(Landroid/view/View;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleStrikethrough(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public toggleStrikethrough(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->STRIKETHROUGH:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleUnderline(Landroid/view/View;)V
    .locals 0

    .line 9
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleUnderline(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    return-void
.end method

.method public toggleUnderline(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/input/model/StyleType;->UNDERLINE:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 4
    .line 5
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleInlineStyle(Lcom/swmansion/enriched/markdown/input/model/StyleType;)V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public bridge synthetic toggleUnorderedList(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->toggleUnorderedList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public toggleUnorderedList(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->toggleUnorderedList()V

    :cond_0
    return-void
.end method

.method public bridge synthetic undo(Landroid/view/View;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->undo(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public undo(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;)V
    .locals 0

    .line 7
    return-void
.end method

.method public bridge synthetic updateProperties(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 0

    .line 16
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->updateProperties(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    return-void
.end method

.method public updateProperties(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/input/BorderPropsApplicator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/input/BorderPropsApplicator;

    .line 8
    .line 9
    invoke-virtual {v0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/input/BorderPropsApplicator;->apply(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 10
    .line 11
    .line 12
    invoke-super {p0, p1, p2}, Lcom/facebook/react/uimanager/ViewManager;->updateProperties(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method public bridge synthetic updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputManager;->updateState(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public updateState(Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1, p3}, Lcom/swmansion/enriched/markdown/input/EnrichedMarkdownTextInputView;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 5
    .line 6
    .line 7
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/ViewManager;->updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method
