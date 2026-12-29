.class public final Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

.field private static final TAG:Ljava/lang/String; = "SegmentViewCreators"

.field private static final cachedMathContainerClass$delegate:Lkotlin/Lazy;

.field private static final cachedVideoContainerClass$delegate:Lkotlin/Lazy;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;

    .line 7
    .line 8
    new-instance v0, Lji1;

    .line 9
    .line 10
    const/16 v1, 0xb

    .line 11
    .line 12
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 13
    .line 14
    .line 15
    new-instance v1, Lxt2;

    .line 16
    .line 17
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 18
    .line 19
    .line 20
    sput-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedMathContainerClass$delegate:Lkotlin/Lazy;

    .line 21
    .line 22
    new-instance v0, Lji1;

    .line 23
    .line 24
    const/16 v1, 0xc

    .line 25
    .line 26
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 27
    .line 28
    .line 29
    new-instance v1, Lxt2;

    .line 30
    .line 31
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 32
    .line 33
    .line 34
    sput-object v1, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedVideoContainerClass$delegate:Lkotlin/Lazy;

    .line 35
    .line 36
    return-void
.end method

.method private constructor <init>()V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static synthetic a()Ljava/lang/Class;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedMathContainerClass_delegate$lambda$0()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;IZLjava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTextView$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;IZLjava/lang/String;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lhz0;Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->createTextView$lambda$0$2(Lhz0;Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final cachedMathContainerClass_delegate$lambda$0()Ljava/lang/Class;
    .locals 2

    .line 1
    :try_start_0
    const-class v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 4
    .line 5
    return-object v0

    .line 6
    :catch_0
    const/4 v0, 0x0

    .line 7
    return-object v0
.end method

.method private static final cachedVideoContainerClass_delegate$lambda$0()Ljava/lang/Class;
    .locals 1

    .line 1
    :try_start_0
    const-string v0, "com.swmansion.enriched.markdown.segments.VideoContainerView"

    .line 2
    .line 3
    invoke-static {v0}, Ljava/lang/Class;->forName(Ljava/lang/String;)Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 7
    return-object v0

    .line 8
    :catch_0
    const/4 v0, 0x0

    .line 9
    return-object v0
.end method

.method private static final createTextView$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;IZLjava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnTaskListItemPress()Lkotlin/jvm/functions/Function3;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    if-eqz p0, :cond_0

    .line 9
    .line 10
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 11
    .line 12
    .line 13
    move-result-object p1

    .line 14
    invoke-static {p2}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 15
    .line 16
    .line 17
    move-result-object p2

    .line 18
    invoke-interface {p0, p1, p2, p3}, Lkotlin/jvm/functions/Function3;->a(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 22
    .line 23
    return-object p0
.end method

.method private static final createTextView$lambda$0$2(Lhz0;Ljava/lang/String;Ljava/lang/String;II)Ln13;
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
    invoke-static {p3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 8
    .line 9
    .line 10
    move-result-object p3

    .line 11
    invoke-static {p4}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 12
    .line 13
    .line 14
    move-result-object p4

    .line 15
    invoke-interface {p0, p1, p2, p3, p4}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    sget-object p0, Ln13;->a:Ln13;

    .line 19
    .line 20
    return-object p0
.end method

.method public static synthetic d()Ljava/lang/Class;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedVideoContainerClass_delegate$lambda$0()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private final getCachedMathContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedMathContainerClass$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Class;

    .line 8
    .line 9
    return-object p0
.end method

.method private final getCachedVideoContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->cachedVideoContainerClass$delegate:Lkotlin/Lazy;

    .line 2
    .line 3
    invoke-interface {p0}, Lkotlin/Lazy;->getValue()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ljava/lang/Class;

    .line 8
    .line 9
    return-object p0
.end method


# virtual methods
.method public final createBlockSlotView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 14
    .line 15
    .line 16
    move-result-object p2

    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v1

    .line 21
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-direct {p0, v0, p2, v1, p1}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Ljava/lang/String;Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;)V

    .line 26
    .line 27
    .line 28
    return-object p0
.end method

.method public final createBlockquoteView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;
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
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-direct {p0, v0, p2}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 17
    .line 18
    .line 19
    move-result-object p2

    .line 20
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Blockquote;->getTaskIndexOffset()I

    .line 21
    .line 22
    .line 23
    move-result p1

    .line 24
    invoke-virtual {p0, p2, p1}, Lcom/swmansion/enriched/markdown/segments/BlockquoteContainerView;->applyBlockquoteNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;I)V

    .line 25
    .line 26
    .line 27
    return-object p0
.end method

.method public final createCodeBlockView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setDynamicProps(Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$CodeBlock;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 35
    .line 36
    .line 37
    move-result-object p1

    .line 38
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->applyCodeBlockNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 39
    .line 40
    .line 41
    return-object p0
.end method

.method public final createMathView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->mathContainerClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-nez p0, :cond_0

    .line 12
    .line 13
    new-instance p0, Landroid/view/View;

    .line 14
    .line 15
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 20
    .line 21
    .line 22
    return-object p0

    .line 23
    :cond_0
    :try_start_0
    const-class v0, Landroid/content/Context;

    .line 24
    .line 25
    const-class v1, Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 26
    .line 27
    filled-new-array {v0, v1}, [Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    move-result-object v0

    .line 31
    invoke-virtual {p0, v0}, Ljava/lang/Class;->getConstructor([Ljava/lang/Class;)Ljava/lang/reflect/Constructor;

    .line 32
    .line 33
    .line 34
    move-result-object v0

    .line 35
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 40
    .line 41
    .line 42
    move-result-object v2

    .line 43
    filled-new-array {v1, v2}, [Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    invoke-virtual {v0, v1}, Ljava/lang/reflect/Constructor;->newInstance([Ljava/lang/Object;)Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v0

    .line 51
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 52
    .line 53
    .line 54
    check-cast v0, Landroid/view/View;
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 55
    .line 56
    :try_start_1
    const-string v1, "setAccessibilityLabels"

    .line 57
    .line 58
    const-class v2, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 59
    .line 60
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 61
    .line 62
    .line 63
    move-result-object v2

    .line 64
    invoke-virtual {p0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 65
    .line 66
    .line 67
    move-result-object v1

    .line 68
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 69
    .line 70
    .line 71
    move-result-object v2

    .line 72
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object v2

    .line 76
    invoke-virtual {v1, v0, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 77
    .line 78
    .line 79
    :catchall_0
    :try_start_2
    const-string v1, "setDynamicProps"

    .line 80
    .line 81
    const-class v2, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 82
    .line 83
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    move-result-object v2

    .line 87
    invoke-virtual {p0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 88
    .line 89
    .line 90
    move-result-object v1

    .line 91
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 92
    .line 93
    .line 94
    move-result-object v2

    .line 95
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 96
    .line 97
    .line 98
    move-result-object v2

    .line 99
    invoke-virtual {v1, v0, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_2
    .catch Ljava/lang/Exception; {:try_start_2 .. :try_end_2} :catch_0

    .line 100
    .line 101
    .line 102
    :try_start_3
    const-string v1, "setOnLatexError"

    .line 103
    .line 104
    const-class v2, Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 105
    .line 106
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 107
    .line 108
    .line 109
    move-result-object v2

    .line 110
    invoke-virtual {p0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 111
    .line 112
    .line 113
    move-result-object v1

    .line 114
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLatexError()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 115
    .line 116
    .line 117
    move-result-object v2

    .line 118
    filled-new-array {v2}, [Ljava/lang/Object;

    .line 119
    .line 120
    .line 121
    move-result-object v2

    .line 122
    invoke-virtual {v1, v0, v2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_1

    .line 123
    .line 124
    .line 125
    :catchall_1
    :try_start_4
    const-string v1, "applyLatex"

    .line 126
    .line 127
    const-class v2, Ljava/lang/String;

    .line 128
    .line 129
    filled-new-array {v2}, [Ljava/lang/Class;

    .line 130
    .line 131
    .line 132
    move-result-object v2

    .line 133
    invoke-virtual {p0, v1, v2}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 134
    .line 135
    .line 136
    move-result-object p0

    .line 137
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;->getLatex()Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p1

    .line 141
    filled-new-array {p1}, [Ljava/lang/Object;

    .line 142
    .line 143
    .line 144
    move-result-object p1

    .line 145
    invoke-virtual {p0, v0, p1}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_4
    .catch Ljava/lang/Exception; {:try_start_4 .. :try_end_4} :catch_0

    .line 146
    .line 147
    .line 148
    goto :goto_0

    .line 149
    :catch_0
    move-exception p0

    .line 150
    const-string p1, "SegmentViewCreators"

    .line 151
    .line 152
    const-string v0, "Failed to create math view"

    .line 153
    .line 154
    invoke-static {p1, v0, p0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 155
    .line 156
    .line 157
    new-instance v0, Landroid/view/View;

    .line 158
    .line 159
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 160
    .line 161
    .line 162
    move-result-object p0

    .line 163
    invoke-direct {v0, p0}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 164
    .line 165
    .line 166
    :goto_0
    return-object v0
.end method

.method public final createTableView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/segments/TableContainerView;
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-direct {p0, v0, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setDynamicProps(Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getAllowFontScaling()Z

    .line 28
    .line 29
    .line 30
    move-result v0

    .line 31
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setAllowFontScaling(Z)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getMaxFontSizeMultiplier()F

    .line 35
    .line 36
    .line 37
    move-result v0

    .line 38
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setMaxFontSizeMultiplier(F)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 42
    .line 43
    .line 44
    move-result-object v0

    .line 45
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 46
    .line 47
    .line 48
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLinkPress()Lkotlin/jvm/functions/Function1;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-virtual {p0, v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setOnLinkPress(Lkotlin/jvm/functions/Function1;)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnLinkLongPress()Lkotlin/jvm/functions/Function1;

    .line 56
    .line 57
    .line 58
    move-result-object p2

    .line 59
    invoke-virtual {p0, p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->setOnLinkLongPress(Lkotlin/jvm/functions/Function1;)V

    .line 60
    .line 61
    .line 62
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Table;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 63
    .line 64
    .line 65
    move-result-object p1

    .line 66
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->applyTableNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V

    .line 67
    .line 68
    .line 69
    return-object p0
.end method

.method public final createTextView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance v0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;

    .line 8
    .line 9
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 10
    .line 11
    .line 12
    move-result-object v1

    .line 13
    const/4 v4, 0x6

    .line 14
    const/4 v5, 0x0

    .line 15
    const/4 v2, 0x0

    .line 16
    const/4 v3, 0x0

    .line 17
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;-><init>(Landroid/content/Context;Landroid/util/AttributeSet;IILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 18
    .line 19
    .line 20
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setSelectionMenuConfig(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V

    .line 32
    .line 33
    .line 34
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getSelectable()Z

    .line 35
    .line 36
    .line 37
    move-result p0

    .line 38
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setIsSelectable(Z)V

    .line 39
    .line 40
    .line 41
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 42
    .line 43
    .line 44
    move-result-object p0

    .line 45
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getParagraphStyle()Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;->getFontSize()F

    .line 50
    .line 51
    .line 52
    move-result p0

    .line 53
    const/4 v1, 0x0

    .line 54
    invoke-virtual {v0, v1, p0}, Lx9;->setTextSize(IF)V

    .line 55
    .line 56
    .line 57
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;

    .line 58
    .line 59
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getTextBreakStrategy()Ljava/lang/String;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {p0, v1}, Lcom/swmansion/enriched/markdown/utils/common/BreakStrategyUtils;->resolveBreakStrategy(Ljava/lang/String;)I

    .line 64
    .line 65
    .line 66
    move-result p0

    .line 67
    invoke-virtual {v0, p0}, Landroid/widget/TextView;->setBreakStrategy(I)V

    .line 68
    .line 69
    .line 70
    sget p0, Landroid/os/Build$VERSION;->SDK_INT:I

    .line 71
    .line 72
    const/16 v1, 0x1a

    .line 73
    .line 74
    if-lt p0, v1, :cond_0

    .line 75
    .line 76
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getNeedsJustify()Z

    .line 77
    .line 78
    .line 79
    move-result p0

    .line 80
    if-eqz p0, :cond_0

    .line 81
    .line 82
    invoke-static {v0}, Lta2;->v(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;)V

    .line 83
    .line 84
    .line 85
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getLastElementMarginBottom()F

    .line 86
    .line 87
    .line 88
    move-result p0

    .line 89
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setLastElementMarginBottom(F)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getStyledText()Landroid/text/Spannable;

    .line 93
    .line 94
    .line 95
    move-result-object p0

    .line 96
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->applyStyledText(Ljava/lang/CharSequence;)V

    .line 97
    .line 98
    .line 99
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getImageSpans()Ljava/util/List;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 108
    .line 109
    .line 110
    move-result p1

    .line 111
    const/4 v1, 0x2

    .line 112
    if-eqz p1, :cond_1

    .line 113
    .line 114
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 115
    .line 116
    .line 117
    move-result-object p1

    .line 118
    check-cast p1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 119
    .line 120
    const/4 v2, 0x0

    .line 121
    invoke-static {p1, v0, v2, v1, v2}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;Lsy0;ILjava/lang/Object;)V

    .line 122
    .line 123
    .line 124
    goto :goto_0

    .line 125
    :cond_1
    new-instance p0, Ldl;

    .line 126
    .line 127
    const/4 p1, 0x5

    .line 128
    invoke-direct {p0, p2, p1}, Ldl;-><init>(Ljava/lang/Object;B)V

    .line 129
    .line 130
    .line 131
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setOnTaskListItemPressCallback(Lkotlin/jvm/functions/Function3;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnSelectionCopy()Lhz0;

    .line 135
    .line 136
    .line 137
    move-result-object p0

    .line 138
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibleMarkdownTextView;->setOnSelectionCopyCallback(Lhz0;)V

    .line 139
    .line 140
    .line 141
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContextMenuItemTexts()Ljava/util/List;

    .line 142
    .line 143
    .line 144
    move-result-object p0

    .line 145
    invoke-interface {p0}, Ljava/util/Collection;->isEmpty()Z

    .line 146
    .line 147
    .line 148
    move-result p0

    .line 149
    if-nez p0, :cond_2

    .line 150
    .line 151
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getOnContextMenuItemPress()Lhz0;

    .line 152
    .line 153
    .line 154
    move-result-object p0

    .line 155
    if-eqz p0, :cond_2

    .line 156
    .line 157
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContextMenuItemTexts()Ljava/util/List;

    .line 158
    .line 159
    .line 160
    move-result-object p1

    .line 161
    new-instance v2, Len0;

    .line 162
    .line 163
    invoke-direct {v2, p0, v1}, Len0;-><init>(Ljava/lang/Object;B)V

    .line 164
    .line 165
    .line 166
    invoke-virtual {v0, p1, v2}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setContextMenuItems(Ljava/util/List;Lhz0;)V

    .line 167
    .line 168
    .line 169
    :cond_2
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getSelectionColor()Ljava/lang/Integer;

    .line 170
    .line 171
    .line 172
    move-result-object p0

    .line 173
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getSelectionHandleColor()Ljava/lang/Integer;

    .line 174
    .line 175
    .line 176
    move-result-object p1

    .line 177
    invoke-static {v0, p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/TextSelectionColorsKt;->applySelectionColors(Landroid/widget/TextView;Ljava/lang/Integer;Ljava/lang/Integer;)V

    .line 178
    .line 179
    .line 180
    return-object v0
.end method

.method public final createVideoView(Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;)Landroid/view/View;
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
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->videoContainerClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    new-instance p0, Landroid/view/View;

    .line 11
    .line 12
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->getContext()Landroid/content/Context;

    .line 13
    .line 14
    .line 15
    move-result-object p1

    .line 16
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 17
    .line 18
    .line 19
    return-object p0
.end method

.method public final isMathContainerView(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->getCachedMathContainerClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    const/4 p1, 0x1

    .line 16
    if-ne p0, p1, :cond_0

    .line 17
    .line 18
    return p1

    .line 19
    :cond_0
    return v0
.end method

.method public final isVideoContainerView(Landroid/view/View;)Z
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->getCachedVideoContainerClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    const/4 v0, 0x0

    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ljava/lang/Class;->isInstance(Ljava/lang/Object;)Z

    .line 12
    .line 13
    .line 14
    move-result p0

    .line 15
    const/4 p1, 0x1

    .line 16
    if-ne p0, p1, :cond_0

    .line 17
    .line 18
    return p1

    .line 19
    :cond_0
    return v0
.end method

.method public final mathContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->getCachedMathContainerClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public final updateBlockSlotView(Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;)V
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
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getSlotId()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->setSlotId(Ljava/lang/String;)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$BlockSlot;->getKind()Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/segments/BlockSlotSegmentView;->setKind(Lcom/swmansion/enriched/markdown/segments/BlockSlotKind;)V

    .line 19
    .line 20
    .line 21
    return-void
.end method

.method public final updateMathView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->mathContainerClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-class v0, Ljava/lang/String;

    .line 14
    .line 15
    filled-new-array {v0}, [Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "applyLatex"

    .line 20
    .line 21
    invoke-virtual {p0, v1, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Math;->getLatex()Ljava/lang/String;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-virtual {p0, p1, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    :cond_0
    return-void
.end method

.method public final updateTextView(Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getLastElementMarginBottom()F

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->setLastElementMarginBottom(F)V

    .line 12
    .line 13
    .line 14
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getStyledText()Landroid/text/Spannable;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    invoke-virtual {p1, p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownInternalText;->applyStyledText(Ljava/lang/CharSequence;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Text;->getImageSpans()Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    invoke-interface {p0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    :goto_0
    invoke-interface {p0}, Ljava/util/Iterator;->hasNext()Z

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    if-eqz p2, :cond_0

    .line 34
    .line 35
    invoke-interface {p0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    move-result-object p2

    .line 39
    check-cast p2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 40
    .line 41
    const/4 v0, 0x2

    .line 42
    const/4 v1, 0x0

    .line 43
    invoke-static {p2, p1, v1, v0, v1}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView$default(Lcom/swmansion/enriched/markdown/spans/ImageSpan;Landroid/widget/TextView;Lsy0;ILjava/lang/Object;)V

    .line 44
    .line 45
    .line 46
    goto :goto_0

    .line 47
    :cond_0
    return-void
.end method

.method public final updateVideoView(Landroid/view/View;Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;)V
    .locals 2

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->videoContainerClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    if-eqz p0, :cond_0

    .line 12
    .line 13
    const-class v0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 14
    .line 15
    filled-new-array {v0}, [Ljava/lang/Class;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    const-string v1, "applyVideoNode"

    .line 20
    .line 21
    invoke-virtual {p0, v1, v0}, Ljava/lang/Class;->getMethod(Ljava/lang/String;[Ljava/lang/Class;)Ljava/lang/reflect/Method;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    if-eqz p0, :cond_0

    .line 26
    .line 27
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/RenderedSegment$Video;->getNode()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 28
    .line 29
    .line 30
    move-result-object p2

    .line 31
    filled-new-array {p2}, [Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p2

    .line 35
    invoke-virtual {p0, p1, p2}, Ljava/lang/reflect/Method;->invoke(Ljava/lang/Object;[Ljava/lang/Object;)Ljava/lang/Object;

    .line 36
    .line 37
    .line 38
    :cond_0
    return-void
.end method

.method public final videoContainerClass()Ljava/lang/Class;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/lang/Class<",
            "*>;"
        }
    .end annotation

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/SegmentViewCreators;->getCachedVideoContainerClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method
