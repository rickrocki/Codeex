.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;
.super Lcom/facebook/react/uimanager/SimpleViewManager;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface;


# annotations
.annotation runtime Lcom/facebook/react/module/annotations/ReactModule;
    name = "EnrichedMarkdownText"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/SimpleViewManager<",
        "Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;",
        ">;",
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerInterface<",
        "Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager$Companion;

.field public static final NAME:Ljava/lang/String; = "EnrichedMarkdownText"


# instance fields
.field private final mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager$Companion;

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
    new-instance v0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerDelegate;

    .line 5
    .line 6
    invoke-direct {v0, p0}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownTextManagerDelegate;-><init>(Lcom/facebook/react/uimanager/BaseViewManager;)V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

    .line 10
    .line 11
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$5(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;IZLjava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$4(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;IZLjava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final createViewInstance$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitContextMenuItemPress(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;II)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method private static final createViewInstance$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitSelectionCopy(Landroid/view/View;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method private static final createViewInstance$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitLinkPress(Landroid/view/View;Ljava/lang/String;)V

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final createViewInstance$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitLinkLongPress(Landroid/view/View;Ljava/lang/String;)V

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final createViewInstance$lambda$4(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;IZLjava/lang/String;)Ln13;
    .locals 3

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    xor-int/lit8 p2, p2, 0x1

    .line 5
    .line 6
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getMarkdownStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    sget-object v1, Ln13;->a:Ln13;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;

    .line 15
    .line 16
    invoke-virtual {v2, p0, p1, p2, v0}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListTapUtils;->updateTaskListItemCheckedState(Landroid/widget/TextView;IZLcom/swmansion/enriched/markdown/styles/StyleConfig;)Z

    .line 17
    .line 18
    .line 19
    move-result v0

    .line 20
    if-eqz v0, :cond_0

    .line 21
    .line 22
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitTaskListItemPress(Landroid/view/View;IZLjava/lang/String;)V

    .line 23
    .line 24
    .line 25
    return-object v1

    .line 26
    :cond_0
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getCurrentMarkdown()Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object v0

    .line 30
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;

    .line 31
    .line 32
    invoke-virtual {v2, v0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->toggleAtIndex(Ljava/lang/String;IZ)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object v0

    .line 36
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMarkdownContent(Ljava/lang/String;)V

    .line 37
    .line 38
    .line 39
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitTaskListItemPress(Landroid/view/View;IZLjava/lang/String;)V

    .line 40
    .line 41
    .line 42
    return-object v1
.end method

.method private static final createViewInstance$lambda$5(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitLatexError(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;Z)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 67
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    move-result-object p0

    return-object p0
.end method

.method public createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 5
    .line 6
    const/4 v4, 0x6

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v2, 0x0

    .line 9
    const/4 v3, 0x0

    .line 10
    move-object v1, p1

    .line 11
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 12
    .line 13
    .line 14
    new-instance p0, Lym0;

    .line 15
    .line 16
    const/4 p1, 0x2

    .line 17
    invoke-direct {p0, v0, p1}, Lym0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setOnContextMenuItemPressCallback(Lhz0;)V

    .line 21
    .line 22
    .line 23
    new-instance p0, Lym0;

    .line 24
    .line 25
    const/4 p1, 0x3

    .line 26
    invoke-direct {p0, v0, p1}, Lym0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 27
    .line 28
    .line 29
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->setOnSelectionCopyCallback(Lhz0;)V

    .line 30
    .line 31
    .line 32
    new-instance p0, Lgn0;

    .line 33
    .line 34
    const/4 v1, 0x0

    .line 35
    invoke-direct {p0, v0, v1}, Lgn0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 36
    .line 37
    .line 38
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setOnLinkPressCallback(Lkotlin/jvm/functions/Function1;)V

    .line 39
    .line 40
    .line 41
    new-instance p0, Lgn0;

    .line 42
    .line 43
    const/4 v1, 0x1

    .line 44
    invoke-direct {p0, v0, v1}, Lgn0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 45
    .line 46
    .line 47
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setOnLinkLongPressCallback(Lkotlin/jvm/functions/Function1;)V

    .line 48
    .line 49
    .line 50
    new-instance p0, Ldl;

    .line 51
    .line 52
    invoke-direct {p0, v0, p1}, Ldl;-><init>(Ljava/lang/Object;B)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setOnTaskListItemPressCallback(Lkotlin/jvm/functions/Function3;)V

    .line 56
    .line 57
    .line 58
    new-instance p0, Lwm0;

    .line 59
    .line 60
    invoke-direct {p0, v0, v1}, Lwm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;B)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setOnLatexErrorCallback(Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 64
    .line 65
    .line 66
    return-object v0
.end method

.method public getDelegate()Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

    .line 2
    .line 3
    return-object p0
.end method

.method public getExportedCustomDirectEventTypeConstants()Ljava/util/Map;
    .locals 0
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
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->markdownEventTypeConstants()Ljava/util/Map;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public getName()Ljava/lang/String;
    .locals 0

    .line 1
    const-string p0, "EnrichedMarkdownText"

    .line 2
    .line 3
    return-object p0
.end method

.method public measure(Landroid/content/Context;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;FLuc3;FLuc3;[F)J
    .locals 12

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
    move-object v2, p0

    .line 17
    goto :goto_1

    .line 18
    :cond_0
    const/4 p0, 0x0

    .line 19
    goto :goto_0

    .line 20
    :goto_1
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 21
    .line 22
    const/16 v10, 0x180

    .line 23
    .line 24
    const/4 v11, 0x0

    .line 25
    const/4 v8, 0x0

    .line 26
    const/4 v9, 0x0

    .line 27
    move-object v1, p1

    .line 28
    move-object v7, p3

    .line 29
    move/from16 v3, p5

    .line 30
    .line 31
    move-object/from16 v4, p6

    .line 32
    .line 33
    move/from16 v5, p7

    .line 34
    .line 35
    move-object/from16 v6, p8

    .line 36
    .line 37
    invoke-static/range {v0 .. v11}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getMeasureById$default(Lcom/swmansion/enriched/markdown/MeasurementStore;Landroid/content/Context;Ljava/lang/Integer;FLuc3;FLuc3;Lcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;ILjava/lang/Object;)J

    .line 38
    .line 39
    .line 40
    move-result-wide p0

    .line 41
    return-wide p0
.end method

.method public bridge synthetic onAfterUpdateTransaction(Landroid/view/View;)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    return-void
.end method

.method public onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->commitProps()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public bridge synthetic onDropViewInstance(Landroid/view/View;)V
    .locals 0

    .line 34
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->onDropViewInstance(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V

    return-void
.end method

.method public onDropViewInstance(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super {p0, p1}, Lcom/facebook/react/uimanager/BaseViewManager;->onDropViewInstance(Landroid/view/View;)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->cleanup()V

    .line 8
    .line 9
    .line 10
    sget-object p0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 11
    .line 12
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 13
    .line 14
    .line 15
    move-result v0

    .line 16
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/MeasurementStore;->clearFontScalingSettings(I)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/MeasurementStore;->clearBreakStrategy(I)V

    .line 24
    .line 25
    .line 26
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getLayoutManager()Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextLayoutManager;->releaseMeasurementStore()V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public bridge synthetic setAccessibilityLabels(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "accessibilityLabels"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setAccessibilityLabels(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "accessibilityLabels"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseAccessibilityLabels(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setAllowFontScaling(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "allowFontScaling"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setAllowFontScaling(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAllowFontScaling(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "allowFontScaling"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setAllowFontScaling(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setAllowTrailingMargin(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "allowTrailingMargin"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setAllowTrailingMargin(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAllowTrailingMargin(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "allowTrailingMargin"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setAllowTrailingMargin(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "contextMenuItems"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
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
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseContextMenuItems(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/List;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setContextMenuItems(Ljava/util/List;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setEllipsizeMode(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "ellipsizeMode"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEllipsizeMode(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    return-void
.end method

.method public setEllipsizeMode(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "ellipsizeMode"
    .end annotation

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    if-nez p2, :cond_0

    .line 4
    .line 5
    const-string p2, "tail"

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMarkdownEllipsizeMode(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :cond_1
    return-void
.end method

.method public bridge synthetic setEnableBlockContextMenu(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableBlockContextMenu"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableBlockContextMenu(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableBlockContextMenu(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableBlockContextMenu"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setEnableCodeBlockPress(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableCodeBlockPress"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableCodeBlockPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableCodeBlockPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableCodeBlockPress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setEnableCodeBlockPress(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setEnableImagePress(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableImagePress"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableImagePress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableImagePress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableImagePress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setEnableImagePress(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setEnableLinkPreview(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableLinkPreview"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableLinkPreview(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableLinkPreview(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableLinkPreview"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setEnableTaskListItemToggle(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableTaskListItemToggle"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableTaskListItemToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableTaskListItemToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableTaskListItemToggle"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setEnableTaskListItemToggle(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setEnableTextPress(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableTextPress"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setEnableTextPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableTextPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableTextPress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setEnableTextPress(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setImageRequestHeaders(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "imageRequestHeaders"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setImageRequestHeaders(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setImageRequestHeaders(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "imageRequestHeaders"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageRequestHeaders(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setIsGFM(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "isGFM"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setIsGFM(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setIsGFM(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "isGFM"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setIsGFM(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setLineBreakStrategyIOS(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "lineBreakStrategyIOS"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setLineBreakStrategyIOS(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setLineBreakStrategyIOS(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "lineBreakStrategyIOS"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setLinkContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkContextMenuItems"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setLinkContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setLinkContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkContextMenuItems"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setLinkPillContent(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkPillContent"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setLinkPillContent(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setLinkPillContent(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkPillContent"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseLinkPillContent(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setLinkPillContent(Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setLinkRecognition(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkRecognition"
    .end annotation

    .line 22
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setLinkRecognition(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setLinkRecognition(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "linkRecognition"
    .end annotation

    .line 1
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognitionPropsKt;->parseLinkRecognition(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    if-eqz p1, :cond_0

    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getText()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 8
    .line 9
    .line 10
    move-result-object p2

    .line 11
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getInlineCode()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setInlineCodeLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 19
    .line 20
    .line 21
    :cond_0
    return-void
.end method

.method public bridge synthetic setMarkdown(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdown"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setMarkdown(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    return-void
.end method

.method public setMarkdown(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdown"
    .end annotation

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    if-nez p2, :cond_0

    .line 4
    .line 5
    const-string p2, ""

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMarkdownContent(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :cond_1
    return-void
.end method

.method public bridge synthetic setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setMarkdownStyle(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setMarkdownStyle(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMarkdownStyle(Lcom/facebook/react/bridge/ReadableMap;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setMaxFontSizeMultiplier(Landroid/view/View;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 0.0f
        name = "maxFontSizeMultiplier"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setMaxFontSizeMultiplier(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;F)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setMaxFontSizeMultiplier(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 0.0f
        name = "maxFontSizeMultiplier"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMaxFontSizeMultiplier(F)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setMd4cFlags(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "md4cFlags"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setMd4cFlags(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setMd4cFlags(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "md4cFlags"
    .end annotation

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseMd4cFlags(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMd4cFlags(Lcom/swmansion/enriched/markdown/parser/Md4cFlags;)V

    .line 8
    .line 9
    .line 10
    :cond_0
    return-void
.end method

.method public bridge synthetic setNumberOfLines(Landroid/view/View;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultInt = 0x0
        name = "numberOfLines"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setNumberOfLines(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setNumberOfLines(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultInt = 0x0
        name = "numberOfLines"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setMarkdownNumberOfLines(I)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setPadding(Landroid/view/View;IIII)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setPadding(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;IIII)V

    return-void
.end method

.method public setPadding(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;IIII)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-super/range {p0 .. p5}, Lcom/facebook/react/uimanager/ViewManager;->setPadding(Landroid/view/View;IIII)V

    .line 5
    .line 6
    .line 7
    invoke-virtual {p1, p2, p3, p4, p5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setPadding(IIII)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public bridge synthetic setSelectable(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "selectable"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setSelectable(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectable(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "selectable"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setIsSelectable(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setSelectionColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectionColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/Integer;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setSelectionColor(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionHandleColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setSelectionHandleColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectionHandleColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/Integer;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setSelectionHandleColor(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "selectionMenuConfig"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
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
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseSelectionMenuConfig(Lcom/facebook/react/bridge/ReadableMap;)Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setSpoilerOverlay(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "spoilerOverlay"
    .end annotation

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    return-void
.end method

.method public setSpoilerOverlay(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "spoilerOverlay"
    .end annotation

    .line 1
    if-eqz p1, :cond_0

    .line 2
    .line 3
    sget-object p0, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;->Companion:Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;

    .line 4
    .line 5
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay$Companion;->fromString(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V

    .line 10
    .line 11
    .line 12
    :cond_0
    return-void
.end method

.method public bridge synthetic setStreamingAnimation(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "streamingAnimation"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setStreamingAnimation(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setStreamingAnimation(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "streamingAnimation"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setStreamingAnimation(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setStreamingConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "streamingConfig"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setStreamingConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setStreamingConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "streamingConfig"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setTextBreakStrategy(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "textBreakStrategy"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setTextBreakStrategy(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    return-void
.end method

.method public setTextBreakStrategy(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "textBreakStrategy"
    .end annotation

    .line 1
    if-eqz p1, :cond_1

    .line 2
    .line 3
    if-nez p2, :cond_0

    .line 4
    .line 5
    const-string p2, "highQuality"

    .line 6
    .line 7
    :cond_0
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setTextBreakStrategy(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    :cond_1
    return-void
.end method

.method public bridge synthetic setWritingDirection(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "writingDirection"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->setWritingDirection(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setWritingDirection(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "writingDirection"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic updateProperties(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 0

    .line 14
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->updateProperties(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    return-void
.end method

.method public updateProperties(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-super {p0, p1, p2}, Lcom/facebook/react/uimanager/ViewManager;->updateProperties(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 8
    .line 9
    .line 10
    invoke-static {p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/BorderStyleUtilsKt;->applyReactBorderProps(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public bridge synthetic updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownTextManager;->updateState(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public updateState(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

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
