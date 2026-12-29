.class public final Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;
.super Lcom/facebook/react/uimanager/ViewGroupManager;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface;


# annotations
.annotation runtime Lcom/facebook/react/module/annotations/ReactModule;
    name = "EnrichedMarkdown"
.end annotation

.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager$Companion;
    }
.end annotation

.annotation system Ldalvik/annotation/Signature;
    value = {
        "Lcom/facebook/react/uimanager/ViewGroupManager<",
        "Lcom/swmansion/enriched/markdown/EnrichedMarkdown;",
        ">;",
        "Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerInterface<",
        "Lcom/swmansion/enriched/markdown/EnrichedMarkdown;",
        ">;"
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager$Companion;

.field public static final NAME:Ljava/lang/String; = "EnrichedMarkdown"


# instance fields
.field private final mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdown;",
            ">;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->Companion:Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>()V
    .locals 2

    .line 1
    const/4 v0, 0x0

    .line 2
    const/4 v1, 0x1

    .line 3
    invoke-direct {p0, v0, v1, v0}, Lcom/facebook/react/uimanager/ViewGroupManager;-><init>(Lcom/facebook/react/bridge/ReactApplicationContext;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 4
    .line 5
    .line 6
    new-instance v0, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerDelegate;

    .line 7
    .line 8
    invoke-direct {v0, p0}, Lcom/facebook/react/viewmanagers/EnrichedMarkdownManagerDelegate;-><init>(Lcom/facebook/react/uimanager/BaseViewManager;)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

    .line 12
    .line 13
    return-void
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final createViewInstance$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;II)Ln13;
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

.method private static final createViewInstance$lambda$1(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;II)Ln13;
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

.method private static final createViewInstance$lambda$2(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;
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

.method private static final createViewInstance$lambda$3(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)Ln13;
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

.method private static final createViewInstance$lambda$4(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;IZLjava/lang/String;)Ln13;
    .locals 3

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 v0, 0x1

    .line 5
    xor-int/2addr p2, v0

    .line 6
    sget-object v1, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;

    .line 7
    .line 8
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getCurrentMarkdown()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {v1, v2, p1, p2}, Lcom/swmansion/enriched/markdown/utils/text/interaction/TaskListToggleUtils;->toggleAtIndex(Ljava/lang/String;IZ)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v1

    .line 16
    invoke-virtual {p0, v1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMarkdownContent(Ljava/lang/String;Z)V

    .line 17
    .line 18
    .line 19
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->commitProps()V

    .line 20
    .line 21
    .line 22
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitTaskListItemPress(Landroid/view/View;IZLjava/lang/String;)V

    .line 23
    .line 24
    .line 25
    sget-object p0, Ln13;->a:Ln13;

    .line 26
    .line 27
    return-object p0
.end method

.method private static final createViewInstance$lambda$5(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;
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
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitCopyPress(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method private static final createViewInstance$lambda$6(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V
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

.method private static final createViewInstance$lambda$7(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;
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
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->emitCodeBlockPress(Landroid/view/View;Ljava/lang/String;Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    sget-object p0, Ln13;->a:Ln13;

    .line 11
    .line 12
    return-object p0
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$6(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;Z)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$5(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$7(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$0(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;IZLjava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance$lambda$4(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;IZLjava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method


# virtual methods
.method public bridge synthetic addView(Landroid/view/View;Landroid/view/View;I)V
    .locals 0

    .line 29
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->addView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;I)V

    return-void
.end method

.method public bridge synthetic addView(Landroid/view/ViewGroup;Landroid/view/View;I)V
    .locals 0

    .line 28
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->addView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;I)V

    return-void
.end method

.method public addView(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Landroid/view/View;I)V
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1}, Landroid/view/ViewGroup;->getChildCount()I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    const/4 v0, 0x0

    .line 20
    invoke-static {p3, v0, p1}, Lhw3;->c(III)I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    invoke-virtual {p0, p2, p1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;I)V

    .line 25
    .line 26
    .line 27
    return-void
.end method

.method public bridge synthetic createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Landroid/view/View;
    .locals 0

    .line 77
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    move-result-object p0

    return-object p0
.end method

.method public createViewInstance(Lcom/facebook/react/uimanager/ThemedReactContext;)Lcom/swmansion/enriched/markdown/EnrichedMarkdown;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 5
    .line 6
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;-><init>(Landroid/content/Context;)V

    .line 7
    .line 8
    .line 9
    new-instance p1, Ltm0;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    invoke-direct {p1, p0, v0}, Ltm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnContextMenuItemPressCallback(Lhz0;)V

    .line 16
    .line 17
    .line 18
    new-instance p1, Ltm0;

    .line 19
    .line 20
    const/4 v1, 0x1

    .line 21
    invoke-direct {p1, p0, v1}, Ltm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 22
    .line 23
    .line 24
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnSelectionCopyCallback(Lhz0;)V

    .line 25
    .line 26
    .line 27
    new-instance p1, Lum0;

    .line 28
    .line 29
    invoke-direct {p1, p0, v0}, Lum0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 30
    .line 31
    .line 32
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnLinkPressCallback(Lkotlin/jvm/functions/Function1;)V

    .line 33
    .line 34
    .line 35
    new-instance p1, Lum0;

    .line 36
    .line 37
    invoke-direct {p1, p0, v1}, Lum0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnLinkLongPressCallback(Lkotlin/jvm/functions/Function1;)V

    .line 41
    .line 42
    .line 43
    new-instance p1, Ldl;

    .line 44
    .line 45
    const/4 v2, 0x2

    .line 46
    invoke-direct {p1, p0, v2}, Ldl;-><init>(Ljava/lang/Object;B)V

    .line 47
    .line 48
    .line 49
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnTaskListItemPressCallback(Lkotlin/jvm/functions/Function3;)V

    .line 50
    .line 51
    .line 52
    new-instance p1, Lvm0;

    .line 53
    .line 54
    invoke-direct {p1, p0, v0}, Lvm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnCopyPressCallback(Lkotlin/jvm/functions/Function2;)V

    .line 58
    .line 59
    .line 60
    new-instance p1, Lqm0;

    .line 61
    .line 62
    invoke-direct {p1, p0, v1}, Lqm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 63
    .line 64
    .line 65
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnLatexErrorCallback(Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V

    .line 66
    .line 67
    .line 68
    new-instance p1, Lvm0;

    .line 69
    .line 70
    invoke-direct {p1, p0, v1}, Lvm0;-><init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;B)V

    .line 71
    .line 72
    .line 73
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setOnCodeBlockPressCallback(Lkotlin/jvm/functions/Function2;)V

    .line 74
    .line 75
    .line 76
    return-object p0
.end method

.method public bridge synthetic getChildAt(Landroid/view/View;I)Landroid/view/View;
    .locals 0

    .line 14
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->getChildAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)Landroid/view/View;

    move-result-object p0

    return-object p0
.end method

.method public bridge synthetic getChildAt(Landroid/view/ViewGroup;I)Landroid/view/View;
    .locals 0

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->getChildAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)Landroid/view/View;

    move-result-object p0

    return-object p0
.end method

.method public getChildAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)Landroid/view/View;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0, p2}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    return-object p0
.end method

.method public bridge synthetic getChildCount(Landroid/view/View;)I
    .locals 0

    .line 14
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->getChildCount(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I

    move-result p0

    return p0
.end method

.method public bridge synthetic getChildCount(Landroid/view/ViewGroup;)I
    .locals 0

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->getChildCount(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I

    move-result p0

    return p0
.end method

.method public getChildCount(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)I
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 9
    .line 10
    .line 11
    move-result p0

    .line 12
    return p0
.end method

.method public getDelegate()Lcom/facebook/react/uimanager/ViewManagerDelegate;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lcom/facebook/react/uimanager/ViewManagerDelegate<",
            "Lcom/swmansion/enriched/markdown/EnrichedMarkdown;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->mDelegate:Lcom/facebook/react/uimanager/ViewManagerDelegate;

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
    const-string p0, "EnrichedMarkdown"

    .line 2
    .line 3
    return-object p0
.end method

.method public measure(Landroid/content/Context;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;Lcom/facebook/react/bridge/ReadableMap;FLuc3;FLuc3;[F)J
    .locals 11

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    const/4 p0, 0x0

    .line 5
    if-eqz p2, :cond_0

    .line 6
    .line 7
    const-string v0, "viewTag"

    .line 8
    .line 9
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getInt(Ljava/lang/String;)I

    .line 10
    .line 11
    .line 12
    move-result v0

    .line 13
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 14
    .line 15
    .line 16
    move-result-object v0

    .line 17
    move-object v3, v0

    .line 18
    goto :goto_0

    .line 19
    :cond_0
    move-object v3, p0

    .line 20
    :goto_0
    if-eqz p2, :cond_2

    .line 21
    .line 22
    const-string v0, "blockSlotIds"

    .line 23
    .line 24
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->hasKey(Ljava/lang/String;)Z

    .line 25
    .line 26
    .line 27
    move-result v1

    .line 28
    if-nez v1, :cond_1

    .line 29
    .line 30
    move-object p2, p0

    .line 31
    :cond_1
    if-eqz p2, :cond_2

    .line 32
    .line 33
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getArray(Ljava/lang/String;)Lcom/facebook/react/bridge/ReadableArray;

    .line 34
    .line 35
    .line 36
    move-result-object p2

    .line 37
    goto :goto_1

    .line 38
    :cond_2
    move-object p2, p0

    .line 39
    :goto_1
    const/4 v0, 0x0

    .line 40
    if-eqz p2, :cond_3

    .line 41
    .line 42
    invoke-interface {p2}, Lcom/facebook/react/bridge/ReadableArray;->size()I

    .line 43
    .line 44
    .line 45
    move-result v1

    .line 46
    goto :goto_2

    .line 47
    :cond_3
    move v1, v0

    .line 48
    :goto_2
    invoke-static {v0, v1}, Lhw3;->i(II)Lof1;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    new-instance v10, Ljava/util/ArrayList;

    .line 53
    .line 54
    invoke-direct {v10}, Ljava/util/ArrayList;-><init>()V

    .line 55
    .line 56
    .line 57
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    :cond_4
    :goto_3
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 62
    .line 63
    .line 64
    move-result v1

    .line 65
    if-eqz v1, :cond_6

    .line 66
    .line 67
    move-object v1, v0

    .line 68
    check-cast v1, Lnf1;

    .line 69
    .line 70
    invoke-virtual {v1}, Lnf1;->nextInt()I

    .line 71
    .line 72
    .line 73
    move-result v1

    .line 74
    if-eqz p2, :cond_5

    .line 75
    .line 76
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableArray;->getString(I)Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object v1

    .line 80
    goto :goto_4

    .line 81
    :cond_5
    move-object v1, p0

    .line 82
    :goto_4
    if-eqz v1, :cond_4

    .line 83
    .line 84
    invoke-interface {v10, v1}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    goto :goto_3

    .line 88
    :cond_6
    sget-object v1, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 89
    .line 90
    const/4 v9, 0x1

    .line 91
    move-object v2, p1

    .line 92
    move-object v8, p3

    .line 93
    move/from16 v4, p5

    .line 94
    .line 95
    move-object/from16 v5, p6

    .line 96
    .line 97
    move/from16 v6, p7

    .line 98
    .line 99
    move-object/from16 v7, p8

    .line 100
    .line 101
    invoke-virtual/range {v1 .. v10}, Lcom/swmansion/enriched/markdown/MeasurementStore;->getMeasureById(Landroid/content/Context;Ljava/lang/Integer;FLuc3;FLuc3;Lcom/facebook/react/bridge/ReadableMap;ZLjava/util/List;)J

    .line 102
    .line 103
    .line 104
    move-result-wide p0

    .line 105
    return-wide p0
.end method

.method public bridge synthetic onAfterUpdateTransaction(Landroid/view/View;)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    return-void
.end method

.method public onAfterUpdateTransaction(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->commitProps()V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public bridge synthetic onDropViewInstance(Landroid/view/View;)V
    .locals 0

    .line 34
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->onDropViewInstance(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    return-void
.end method

.method public onDropViewInstance(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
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
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->cleanup()V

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
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/MeasurementStore;->release(I)V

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
    invoke-virtual {p1}, Landroid/view/View;->getId()I

    .line 27
    .line 28
    .line 29
    move-result p1

    .line 30
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->clearFontScalingSettings(I)V

    .line 31
    .line 32
    .line 33
    return-void
.end method

.method public bridge synthetic removeAllViews(Landroid/view/View;)V
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->removeAllViews(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V

    return-void
.end method

.method public removeAllViews(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Landroid/view/ViewGroup;->removeAllViews()V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic removeViewAt(Landroid/view/View;I)V
    .locals 0

    .line 13
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->removeViewAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)V

    return-void
.end method

.method public bridge synthetic removeViewAt(Landroid/view/ViewGroup;I)V
    .locals 0

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->removeViewAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)V

    return-void
.end method

.method public removeViewAt(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getSlotLayer()Lcom/swmansion/enriched/markdown/slots/BlockSlotLayer;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0, p2}, Landroid/view/ViewGroup;->removeViewAt(I)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setAccessibilityLabels(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "accessibilityLabels"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setAccessibilityLabels(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setAllowFontScaling(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAllowFontScaling(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "allowFontScaling"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setAllowFontScaling(Z)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setAllowTrailingMargin(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setAllowTrailingMargin(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "allowTrailingMargin"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setAllowTrailingMargin(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setContextMenuItems(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "contextMenuItems"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setContextMenuItems(Ljava/util/List;)V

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

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEllipsizeMode(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEllipsizeMode(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "ellipsizeMode"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setEnableBlockContextMenu(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableBlockContextMenu"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableBlockContextMenu(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableBlockContextMenu(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableBlockContextMenu"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableBlockContextMenu(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setEnableCodeBlockPress(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableCodeBlockPress"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableCodeBlockPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableCodeBlockPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableCodeBlockPress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableCodeBlockPress(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setEnableCodeBlockWrapToggle(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableCodeBlockWrapToggle"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableCodeBlockWrapToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableCodeBlockWrapToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableCodeBlockWrapToggle"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableCodeBlockWrapToggle(Z)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableImagePress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableImagePress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableImagePress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableImagePress(Z)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableLinkPreview(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableLinkPreview(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableTaskListItemToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableTaskListItemToggle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "enableTaskListItemToggle"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableTaskListItemToggle(Z)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setEnableTextPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setEnableTextPress(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "enableTextPress"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setEnableTextPress(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setImageRequestHeaders(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "imageRequestHeaders"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setImageRequestHeaders(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setImageRequestHeaders(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setImageRequestHeaders(Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setImageSources(Landroid/view/View;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "imageSources"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setImageSources(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setImageSources(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "imageSources"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    invoke-static {p2}, Lcom/swmansion/enriched/markdown/utils/common/MarkdownViewManagerUtilsKt;->parseImageSources(Lcom/facebook/react/bridge/ReadableArray;)Ljava/util/Map;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setImageSources(Ljava/util/Map;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public bridge synthetic setIsGFM(Landroid/view/View;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "isGFM"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setIsGFM(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setIsGFM(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "isGFM"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setIsGFM(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setLineBreakStrategyIOS(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "lineBreakStrategyIOS"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setLineBreakStrategyIOS(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setLineBreakStrategyIOS(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setLinkContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setLinkContextMenuItems(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V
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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setLinkPillContent(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V

    return-void
.end method

.method public setLinkPillContent(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableArray;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setLinkPillContent(Ljava/util/Map;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setLinkRecognition(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setLinkRecognition(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRecognition;->getInlineCode()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setInlineCodeLinkRegex(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V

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

    .line 14
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setMarkdown(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    return-void
.end method

.method public setMarkdown(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
    .locals 2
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
    const/4 p0, 0x2

    .line 8
    const/4 v0, 0x0

    .line 9
    const/4 v1, 0x0

    .line 10
    invoke-static {p1, p2, v1, p0, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMarkdownContent$default(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;ZILjava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    :cond_1
    return-void
.end method

.method public bridge synthetic setMarkdownStyle(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setMarkdownStyle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setMarkdownStyle(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "markdownStyle"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMarkdownStyle(Lcom/facebook/react/bridge/ReadableMap;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setMaxFontSizeMultiplier(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;F)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setMaxFontSizeMultiplier(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;F)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultFloat = 0.0f
        name = "maxFontSizeMultiplier"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMaxFontSizeMultiplier(F)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setMd4cFlags(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "md4cFlags"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setMd4cFlags(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setMd4cFlags(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMd4cFlags(Lcom/swmansion/enriched/markdown/parser/Md4cFlags;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setNumberOfLines(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setNumberOfLines(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;I)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultInt = 0x0
        name = "numberOfLines"
    .end annotation

    .line 7
    return-void
.end method

.method public bridge synthetic setPadding(Landroid/view/View;IIII)V
    .locals 0

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual/range {p0 .. p5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setPadding(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;IIII)V

    return-void
.end method

.method public setPadding(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;IIII)V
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
    invoke-virtual {p1, p2, p3, p4, p5}, Landroid/view/View;->setPadding(IIII)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setSelectable(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectable(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = true
        name = "selectable"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setIsSelectable(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setSelectionColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectionColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/Integer;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setSelectionColor(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionHandleColor(Landroid/view/View;Ljava/lang/Integer;)V
    .locals 0

    .line 1
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setSelectionHandleColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/Integer;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setSelectionHandleColor(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/Integer;)V
    .locals 0

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setSelectionHandleColor(Ljava/lang/Integer;)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setSelectionMenuConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "selectionMenuConfig"
    .end annotation

    .line 12
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    return-void
.end method

.method public setSpoilerOverlay(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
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
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setSpoilerOverlay(Lcom/swmansion/enriched/markdown/spoiler/SpoilerOverlay;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setStreamingAnimation(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setStreamingAnimation(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Z)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        defaultBoolean = false
        name = "streamingAnimation"
    .end annotation

    if-eqz p1, :cond_0

    .line 7
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setStreamingAnimation(Z)V

    :cond_0
    return-void
.end method

.method public bridge synthetic setStreamingConfig(Landroid/view/View;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "streamingConfig"
    .end annotation

    .line 61
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setStreamingConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V

    return-void
.end method

.method public setStreamingConfig(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/bridge/ReadableMap;)V
    .locals 2
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "streamingConfig"
    .end annotation

    .line 1
    if-nez p1, :cond_0

    .line 2
    .line 3
    return-void

    .line 4
    :cond_0
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->Companion:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode$Companion;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    if-eqz p2, :cond_1

    .line 8
    .line 9
    const-string v1, "tableMode"

    .line 10
    .line 11
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 12
    .line 13
    .line 14
    move-result-object v1

    .line 15
    goto :goto_0

    .line 16
    :cond_1
    move-object v1, v0

    .line 17
    :goto_0
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode$Companion;->fromString(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setTableStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;)V

    .line 22
    .line 23
    .line 24
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->Companion:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode$Companion;

    .line 25
    .line 26
    if-eqz p2, :cond_2

    .line 27
    .line 28
    const-string v1, "codeBlockMode"

    .line 29
    .line 30
    invoke-interface {p2, v1}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    goto :goto_1

    .line 35
    :cond_2
    move-object v1, v0

    .line 36
    :goto_1
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode$Companion;->fromString(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setCodeBlockStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;)V

    .line 41
    .line 42
    .line 43
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->Companion:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode$Companion;

    .line 44
    .line 45
    if-eqz p2, :cond_3

    .line 46
    .line 47
    const-string v0, "mediaMode"

    .line 48
    .line 49
    invoke-interface {p2, v0}, Lcom/facebook/react/bridge/ReadableMap;->getString(Ljava/lang/String;)Ljava/lang/String;

    .line 50
    .line 51
    .line 52
    move-result-object v0

    .line 53
    :cond_3
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode$Companion;->fromString(Ljava/lang/String;)Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 54
    .line 55
    .line 56
    move-result-object p0

    .line 57
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setMediaStreamingMode(Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)V

    .line 58
    .line 59
    .line 60
    return-void
.end method

.method public bridge synthetic setTextBreakStrategy(Landroid/view/View;Ljava/lang/String;)V
    .locals 0
    .annotation runtime Lcom/facebook/react/uimanager/annotations/ReactProp;
        name = "textBreakStrategy"
    .end annotation

    .line 11
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setTextBreakStrategy(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    return-void
.end method

.method public setTextBreakStrategy(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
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
    invoke-virtual {p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setTextBreakStrategy(Ljava/lang/String;)V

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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 2
    .line 3
    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->setWritingDirection(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method

.method public setWritingDirection(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Ljava/lang/String;)V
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
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->updateProperties(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V

    return-void
.end method

.method public updateProperties(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/uimanager/ReactStylesDiffMap;)V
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

    .line 23
    check-cast p1, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    invoke-virtual {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownManager;->updateState(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    move-result-object p0

    return-object p0
.end method

.method public updateState(Lcom/swmansion/enriched/markdown/EnrichedMarkdown;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1, p3}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->setStateWrapper(Lcom/facebook/react/uimanager/StateWrapper;)V

    .line 5
    .line 6
    .line 7
    if-eqz p3, :cond_0

    .line 8
    .line 9
    invoke-interface {p3}, Lcom/facebook/react/uimanager/StateWrapper;->getStateData()Lcom/facebook/react/bridge/ReadableNativeMap;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    const/4 v0, 0x0

    .line 15
    :goto_0
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->applySlotPlacements(Lcom/facebook/react/bridge/ReadableMap;)V

    .line 16
    .line 17
    .line 18
    invoke-super {p0, p1, p2, p3}, Lcom/facebook/react/uimanager/ViewManager;->updateState(Landroid/view/View;Lcom/facebook/react/uimanager/ReactStylesDiffMap;Lcom/facebook/react/uimanager/StateWrapper;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    return-object p0
.end method
