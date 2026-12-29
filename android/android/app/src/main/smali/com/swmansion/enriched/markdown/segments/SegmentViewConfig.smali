.class public final Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private final allowFontScaling:Z

.field private final context:Landroid/content/Context;

.field private final contextMenuItemTexts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

.field private final maxFontSizeMultiplier:F

.field private final onContextMenuItemPress:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private final onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private final onLinkLongPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final onLinkPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private final onSelectionCopy:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private final onTaskListItemPress:Lkotlin/jvm/functions/Function3;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation
.end field

.field private final selectable:Z

.field private final selectionColor:Ljava/lang/Integer;

.field private final selectionHandleColor:Ljava/lang/Integer;

.field private final selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

.field private final style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field private final textBreakStrategy:Ljava/lang/String;


# direct methods
.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "ZF",
            "Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;",
            "Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;",
            "Ljava/lang/String;",
            "Z",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function3;",
            "Lhz0;",
            "Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual {p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 23
    .line 24
    .line 25
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 26
    .line 27
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 28
    .line 29
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 30
    .line 31
    iput p4, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 32
    .line 33
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 34
    .line 35
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 36
    .line 37
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 38
    .line 39
    iput-boolean p8, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 40
    .line 41
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 42
    .line 43
    iput-object p10, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 44
    .line 45
    iput-object p11, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 46
    .line 47
    iput-object p12, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 48
    .line 49
    iput-object p13, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 50
    .line 51
    iput-object p14, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 52
    .line 53
    iput-object p15, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 54
    .line 55
    move-object/from16 p1, p16

    .line 56
    .line 57
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 58
    .line 59
    move-object/from16 p1, p17

    .line 60
    .line 61
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 62
    .line 63
    move-object/from16 p1, p18

    .line 64
    .line 65
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 66
    .line 67
    return-void
.end method

.method public synthetic constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;ILkotlin/jvm/internal/DefaultConstructorMarker;)V
    .locals 21

    const/high16 v0, 0x10000

    and-int v0, p19, v0

    const/4 v1, 0x0

    if-eqz v0, :cond_0

    move-object/from16 v19, v1

    goto :goto_0

    :cond_0
    move-object/from16 v19, p17

    :goto_0
    const/high16 v0, 0x20000

    and-int v0, p19, v0

    if-eqz v0, :cond_1

    move-object/from16 v20, v1

    :goto_1
    move-object/from16 v2, p0

    move-object/from16 v3, p1

    move-object/from16 v4, p2

    move/from16 v5, p3

    move/from16 v6, p4

    move-object/from16 v7, p5

    move-object/from16 v8, p6

    move-object/from16 v9, p7

    move/from16 v10, p8

    move-object/from16 v11, p9

    move-object/from16 v12, p10

    move-object/from16 v13, p11

    move-object/from16 v14, p12

    move-object/from16 v15, p13

    move-object/from16 v16, p14

    move-object/from16 v17, p15

    move-object/from16 v18, p16

    goto :goto_2

    :cond_1
    move-object/from16 v20, p18

    goto :goto_1

    .line 68
    :goto_2
    invoke-direct/range {v2 .. v20}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)V

    return-void
.end method

.method public static synthetic copy$default(Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
    .locals 17

    move-object/from16 v0, p0

    move/from16 v1, p19

    and-int/lit8 v2, v1, 0x1

    if-eqz v2, :cond_0

    .line 1
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    goto :goto_0

    :cond_0
    move-object/from16 v2, p1

    :goto_0
    and-int/lit8 v3, v1, 0x2

    if-eqz v3, :cond_1

    iget-object v3, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    goto :goto_1

    :cond_1
    move-object/from16 v3, p2

    :goto_1
    and-int/lit8 v4, v1, 0x4

    if-eqz v4, :cond_2

    iget-boolean v4, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    goto :goto_2

    :cond_2
    move/from16 v4, p3

    :goto_2
    and-int/lit8 v5, v1, 0x8

    if-eqz v5, :cond_3

    iget v5, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    goto :goto_3

    :cond_3
    move/from16 v5, p4

    :goto_3
    and-int/lit8 v6, v1, 0x10

    if-eqz v6, :cond_4

    iget-object v6, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    goto :goto_4

    :cond_4
    move-object/from16 v6, p5

    :goto_4
    and-int/lit8 v7, v1, 0x20

    if-eqz v7, :cond_5

    iget-object v7, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    goto :goto_5

    :cond_5
    move-object/from16 v7, p6

    :goto_5
    and-int/lit8 v8, v1, 0x40

    if-eqz v8, :cond_6

    iget-object v8, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    goto :goto_6

    :cond_6
    move-object/from16 v8, p7

    :goto_6
    and-int/lit16 v9, v1, 0x80

    if-eqz v9, :cond_7

    iget-boolean v9, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    goto :goto_7

    :cond_7
    move/from16 v9, p8

    :goto_7
    and-int/lit16 v10, v1, 0x100

    if-eqz v10, :cond_8

    iget-object v10, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    goto :goto_8

    :cond_8
    move-object/from16 v10, p9

    :goto_8
    and-int/lit16 v11, v1, 0x200

    if-eqz v11, :cond_9

    iget-object v11, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    goto :goto_9

    :cond_9
    move-object/from16 v11, p10

    :goto_9
    and-int/lit16 v12, v1, 0x400

    if-eqz v12, :cond_a

    iget-object v12, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    goto :goto_a

    :cond_a
    move-object/from16 v12, p11

    :goto_a
    and-int/lit16 v13, v1, 0x800

    if-eqz v13, :cond_b

    iget-object v13, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    goto :goto_b

    :cond_b
    move-object/from16 v13, p12

    :goto_b
    and-int/lit16 v14, v1, 0x1000

    if-eqz v14, :cond_c

    iget-object v14, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    goto :goto_c

    :cond_c
    move-object/from16 v14, p13

    :goto_c
    and-int/lit16 v15, v1, 0x2000

    if-eqz v15, :cond_d

    iget-object v15, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    goto :goto_d

    :cond_d
    move-object/from16 v15, p14

    :goto_d
    move-object/from16 p1, v2

    and-int/lit16 v2, v1, 0x4000

    if-eqz v2, :cond_e

    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    goto :goto_e

    :cond_e
    move-object/from16 v2, p15

    :goto_e
    const v16, 0x8000

    and-int v16, v1, v16

    if-eqz v16, :cond_f

    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    goto :goto_f

    :cond_f
    move-object/from16 v1, p16

    :goto_f
    const/high16 v16, 0x10000

    and-int v16, p19, v16

    move-object/from16 p2, v1

    if-eqz v16, :cond_10

    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    goto :goto_10

    :cond_10
    move-object/from16 v1, p17

    :goto_10
    const/high16 v16, 0x20000

    and-int v16, p19, v16

    if-eqz v16, :cond_11

    move-object/from16 p3, v1

    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    move-object/from16 p18, p3

    move-object/from16 p19, v1

    :goto_11
    move-object/from16 p17, p2

    move-object/from16 p16, v2

    move-object/from16 p3, v3

    move/from16 p4, v4

    move/from16 p5, v5

    move-object/from16 p6, v6

    move-object/from16 p7, v7

    move-object/from16 p8, v8

    move/from16 p9, v9

    move-object/from16 p10, v10

    move-object/from16 p11, v11

    move-object/from16 p12, v12

    move-object/from16 p13, v13

    move-object/from16 p14, v14

    move-object/from16 p15, v15

    move-object/from16 p2, p1

    move-object/from16 p1, v0

    goto :goto_12

    :cond_11
    move-object/from16 p19, p18

    move-object/from16 p18, v1

    goto :goto_11

    :goto_12
    invoke-virtual/range {p1 .. p19}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->copy(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    move-result-object v0

    return-object v0
.end method


# virtual methods
.method public final component1()Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component10()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component11()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component12()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component13()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component14()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component15()Lkotlin/jvm/functions/Function3;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component16()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component17()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component18()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component2()Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component3()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component4()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public final component5()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component6()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component7()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final component8()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 2
    .line 3
    return p0
.end method

.method public final component9()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final copy(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;
    .locals 19
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/content/Context;",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "ZF",
            "Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;",
            "Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;",
            "Ljava/lang/String;",
            "Z",
            "Ljava/lang/Integer;",
            "Ljava/lang/Integer;",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;",
            "Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function1;",
            "Lkotlin/jvm/functions/Function3;",
            "Lhz0;",
            "Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;",
            "Lhz0;",
            ")",
            "Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;"
        }
    .end annotation

    .line 1
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual/range {p5 .. p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual/range {p7 .. p7}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual/range {p11 .. p11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-virtual/range {p12 .. p12}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 20
    .line 21
    .line 22
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 23
    .line 24
    move-object/from16 v1, p1

    .line 25
    .line 26
    move-object/from16 v2, p2

    .line 27
    .line 28
    move/from16 v3, p3

    .line 29
    .line 30
    move/from16 v4, p4

    .line 31
    .line 32
    move-object/from16 v5, p5

    .line 33
    .line 34
    move-object/from16 v6, p6

    .line 35
    .line 36
    move-object/from16 v7, p7

    .line 37
    .line 38
    move/from16 v8, p8

    .line 39
    .line 40
    move-object/from16 v9, p9

    .line 41
    .line 42
    move-object/from16 v10, p10

    .line 43
    .line 44
    move-object/from16 v11, p11

    .line 45
    .line 46
    move-object/from16 v12, p12

    .line 47
    .line 48
    move-object/from16 v13, p13

    .line 49
    .line 50
    move-object/from16 v14, p14

    .line 51
    .line 52
    move-object/from16 v15, p15

    .line 53
    .line 54
    move-object/from16 v16, p16

    .line 55
    .line 56
    move-object/from16 v17, p17

    .line 57
    .line 58
    move-object/from16 v18, p18

    .line 59
    .line 60
    invoke-direct/range {v0 .. v18}, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;-><init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;ZFLcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;Ljava/lang/String;ZLjava/lang/Integer;Ljava/lang/Integer;Ljava/util/List;Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function3;Lhz0;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;Lhz0;)V

    .line 61
    .line 62
    .line 63
    return-object v0
.end method

.method public equals(Ljava/lang/Object;)Z
    .locals 4

    .line 1
    const/4 v0, 0x1

    .line 2
    if-ne p0, p1, :cond_0

    .line 3
    .line 4
    return v0

    .line 5
    :cond_0
    instance-of v1, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 6
    .line 7
    const/4 v2, 0x0

    .line 8
    if-nez v1, :cond_1

    .line 9
    .line 10
    return v2

    .line 11
    :cond_1
    check-cast p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;

    .line 12
    .line 13
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 14
    .line 15
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 16
    .line 17
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    return v2

    .line 24
    :cond_2
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 25
    .line 26
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 27
    .line 28
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result v1

    .line 32
    if-nez v1, :cond_3

    .line 33
    .line 34
    return v2

    .line 35
    :cond_3
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 36
    .line 37
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 38
    .line 39
    if-eq v1, v3, :cond_4

    .line 40
    .line 41
    return v2

    .line 42
    :cond_4
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 43
    .line 44
    iget v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 45
    .line 46
    invoke-static {v1, v3}, Ljava/lang/Float;->compare(FF)I

    .line 47
    .line 48
    .line 49
    move-result v1

    .line 50
    if-eqz v1, :cond_5

    .line 51
    .line 52
    return v2

    .line 53
    :cond_5
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 54
    .line 55
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 56
    .line 57
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 58
    .line 59
    .line 60
    move-result v1

    .line 61
    if-nez v1, :cond_6

    .line 62
    .line 63
    return v2

    .line 64
    :cond_6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 65
    .line 66
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 67
    .line 68
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    if-nez v1, :cond_7

    .line 73
    .line 74
    return v2

    .line 75
    :cond_7
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 76
    .line 77
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 78
    .line 79
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    move-result v1

    .line 83
    if-nez v1, :cond_8

    .line 84
    .line 85
    return v2

    .line 86
    :cond_8
    iget-boolean v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 87
    .line 88
    iget-boolean v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 89
    .line 90
    if-eq v1, v3, :cond_9

    .line 91
    .line 92
    return v2

    .line 93
    :cond_9
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 94
    .line 95
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 96
    .line 97
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 98
    .line 99
    .line 100
    move-result v1

    .line 101
    if-nez v1, :cond_a

    .line 102
    .line 103
    return v2

    .line 104
    :cond_a
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 105
    .line 106
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 107
    .line 108
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 109
    .line 110
    .line 111
    move-result v1

    .line 112
    if-nez v1, :cond_b

    .line 113
    .line 114
    return v2

    .line 115
    :cond_b
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 116
    .line 117
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 118
    .line 119
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 120
    .line 121
    .line 122
    move-result v1

    .line 123
    if-nez v1, :cond_c

    .line 124
    .line 125
    return v2

    .line 126
    :cond_c
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 127
    .line 128
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 129
    .line 130
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 131
    .line 132
    .line 133
    move-result v1

    .line 134
    if-nez v1, :cond_d

    .line 135
    .line 136
    return v2

    .line 137
    :cond_d
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 138
    .line 139
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 140
    .line 141
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 142
    .line 143
    .line 144
    move-result v1

    .line 145
    if-nez v1, :cond_e

    .line 146
    .line 147
    return v2

    .line 148
    :cond_e
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 149
    .line 150
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 151
    .line 152
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 153
    .line 154
    .line 155
    move-result v1

    .line 156
    if-nez v1, :cond_f

    .line 157
    .line 158
    return v2

    .line 159
    :cond_f
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 160
    .line 161
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 162
    .line 163
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 164
    .line 165
    .line 166
    move-result v1

    .line 167
    if-nez v1, :cond_10

    .line 168
    .line 169
    return v2

    .line 170
    :cond_10
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 171
    .line 172
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 173
    .line 174
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 175
    .line 176
    .line 177
    move-result v1

    .line 178
    if-nez v1, :cond_11

    .line 179
    .line 180
    return v2

    .line 181
    :cond_11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 182
    .line 183
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 184
    .line 185
    invoke-static {v1, v3}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 186
    .line 187
    .line 188
    move-result v1

    .line 189
    if-nez v1, :cond_12

    .line 190
    .line 191
    return v2

    .line 192
    :cond_12
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 193
    .line 194
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 195
    .line 196
    invoke-static {p0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 197
    .line 198
    .line 199
    move-result p0

    .line 200
    if-nez p0, :cond_13

    .line 201
    .line 202
    return v2

    .line 203
    :cond_13
    return v0
.end method

.method public final getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAllowFontScaling()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getContext()Landroid/content/Context;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getContextMenuItemTexts()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaxFontSizeMultiplier()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
.end method

.method public final getOnContextMenuItemPress()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnLatexError()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnLinkLongPress()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnLinkPress()Lkotlin/jvm/functions/Function1;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnSelectionCopy()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnTaskListItemPress()Lkotlin/jvm/functions/Function3;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lkotlin/jvm/functions/Function3;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectable()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getSelectionColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectionHandleColor()Ljava/lang/Integer;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSelectionMenuConfig()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextBreakStrategy()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public hashCode()I
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const/16 v1, 0x1f

    .line 8
    .line 9
    mul-int/2addr v0, v1

    .line 10
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 11
    .line 12
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->hashCode()I

    .line 13
    .line 14
    .line 15
    move-result v2

    .line 16
    add-int/2addr v2, v0

    .line 17
    mul-int/2addr v2, v1

    .line 18
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 19
    .line 20
    invoke-static {v2, v1, v0}, Les2;->c(IIZ)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    iget v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 25
    .line 26
    invoke-static {v0, v1, v2}, Les2;->a(IIF)I

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 31
    .line 32
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->hashCode()I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    add-int/2addr v2, v0

    .line 37
    mul-int/2addr v2, v1

    .line 38
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 39
    .line 40
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->hashCode()I

    .line 41
    .line 42
    .line 43
    move-result v0

    .line 44
    add-int/2addr v0, v2

    .line 45
    mul-int/2addr v0, v1

    .line 46
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 47
    .line 48
    invoke-static {v0, v1, v2}, Lo50;->f(IILjava/lang/String;)I

    .line 49
    .line 50
    .line 51
    move-result v0

    .line 52
    iget-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 53
    .line 54
    invoke-static {v0, v1, v2}, Les2;->c(IIZ)I

    .line 55
    .line 56
    .line 57
    move-result v0

    .line 58
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 59
    .line 60
    const/4 v3, 0x0

    .line 61
    if-nez v2, :cond_0

    .line 62
    .line 63
    move v2, v3

    .line 64
    goto :goto_0

    .line 65
    :cond_0
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 66
    .line 67
    .line 68
    move-result v2

    .line 69
    :goto_0
    add-int/2addr v0, v2

    .line 70
    mul-int/2addr v0, v1

    .line 71
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 72
    .line 73
    if-nez v2, :cond_1

    .line 74
    .line 75
    move v2, v3

    .line 76
    goto :goto_1

    .line 77
    :cond_1
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 78
    .line 79
    .line 80
    move-result v2

    .line 81
    :goto_1
    add-int/2addr v0, v2

    .line 82
    mul-int/2addr v0, v1

    .line 83
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 84
    .line 85
    invoke-static {v0, v1, v2}, Lc70;->d(IILjava/util/List;)I

    .line 86
    .line 87
    .line 88
    move-result v0

    .line 89
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 90
    .line 91
    invoke-virtual {v2}, Ljava/lang/Object;->hashCode()I

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    add-int/2addr v2, v0

    .line 96
    mul-int/2addr v2, v1

    .line 97
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 98
    .line 99
    if-nez v0, :cond_2

    .line 100
    .line 101
    move v0, v3

    .line 102
    goto :goto_2

    .line 103
    :cond_2
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 104
    .line 105
    .line 106
    move-result v0

    .line 107
    :goto_2
    add-int/2addr v2, v0

    .line 108
    mul-int/2addr v2, v1

    .line 109
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 110
    .line 111
    if-nez v0, :cond_3

    .line 112
    .line 113
    move v0, v3

    .line 114
    goto :goto_3

    .line 115
    :cond_3
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 116
    .line 117
    .line 118
    move-result v0

    .line 119
    :goto_3
    add-int/2addr v2, v0

    .line 120
    mul-int/2addr v2, v1

    .line 121
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 122
    .line 123
    if-nez v0, :cond_4

    .line 124
    .line 125
    move v0, v3

    .line 126
    goto :goto_4

    .line 127
    :cond_4
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 128
    .line 129
    .line 130
    move-result v0

    .line 131
    :goto_4
    add-int/2addr v2, v0

    .line 132
    mul-int/2addr v2, v1

    .line 133
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 134
    .line 135
    if-nez v0, :cond_5

    .line 136
    .line 137
    move v0, v3

    .line 138
    goto :goto_5

    .line 139
    :cond_5
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 140
    .line 141
    .line 142
    move-result v0

    .line 143
    :goto_5
    add-int/2addr v2, v0

    .line 144
    mul-int/2addr v2, v1

    .line 145
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 146
    .line 147
    if-nez v0, :cond_6

    .line 148
    .line 149
    move v0, v3

    .line 150
    goto :goto_6

    .line 151
    :cond_6
    invoke-virtual {v0}, Ljava/lang/Object;->hashCode()I

    .line 152
    .line 153
    .line 154
    move-result v0

    .line 155
    :goto_6
    add-int/2addr v2, v0

    .line 156
    mul-int/2addr v2, v1

    .line 157
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 158
    .line 159
    if-eqz p0, :cond_7

    .line 160
    .line 161
    invoke-virtual {p0}, Ljava/lang/Object;->hashCode()I

    .line 162
    .line 163
    .line 164
    move-result v3

    .line 165
    :cond_7
    add-int/2addr v2, v3

    .line 166
    return v2
.end method

.method public toString()Ljava/lang/String;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->context:Landroid/content/Context;

    .line 4
    .line 5
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 6
    .line 7
    iget-boolean v3, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->allowFontScaling:Z

    .line 8
    .line 9
    iget v4, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->maxFontSizeMultiplier:F

    .line 10
    .line 11
    iget-object v5, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 12
    .line 13
    iget-object v6, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionMenuConfig:Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 14
    .line 15
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->textBreakStrategy:Ljava/lang/String;

    .line 16
    .line 17
    iget-boolean v8, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectable:Z

    .line 18
    .line 19
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionColor:Ljava/lang/Integer;

    .line 20
    .line 21
    iget-object v10, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->selectionHandleColor:Ljava/lang/Integer;

    .line 22
    .line 23
    iget-object v11, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->contextMenuItemTexts:Ljava/util/List;

    .line 24
    .line 25
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 26
    .line 27
    iget-object v13, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 28
    .line 29
    iget-object v14, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 30
    .line 31
    iget-object v15, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onTaskListItemPress:Lkotlin/jvm/functions/Function3;

    .line 32
    .line 33
    move-object/from16 v16, v15

    .line 34
    .line 35
    iget-object v15, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onContextMenuItemPress:Lhz0;

    .line 36
    .line 37
    move-object/from16 v17, v15

    .line 38
    .line 39
    iget-object v15, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 40
    .line 41
    iget-object v0, v0, Lcom/swmansion/enriched/markdown/segments/SegmentViewConfig;->onSelectionCopy:Lhz0;

    .line 42
    .line 43
    move-object/from16 p0, v0

    .line 44
    .line 45
    new-instance v0, Ljava/lang/StringBuilder;

    .line 46
    .line 47
    move-object/from16 v18, v15

    .line 48
    .line 49
    const-string v15, "SegmentViewConfig(context="

    .line 50
    .line 51
    invoke-direct {v0, v15}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 52
    .line 53
    .line 54
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 55
    .line 56
    .line 57
    const-string v1, ", style="

    .line 58
    .line 59
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 60
    .line 61
    .line 62
    invoke-virtual {v0, v2}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 63
    .line 64
    .line 65
    const-string v1, ", allowFontScaling="

    .line 66
    .line 67
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v0, v3}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 71
    .line 72
    .line 73
    const-string v1, ", maxFontSizeMultiplier="

    .line 74
    .line 75
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 76
    .line 77
    .line 78
    invoke-virtual {v0, v4}, Ljava/lang/StringBuilder;->append(F)Ljava/lang/StringBuilder;

    .line 79
    .line 80
    .line 81
    const-string v1, ", accessibilityLabels="

    .line 82
    .line 83
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 84
    .line 85
    .line 86
    invoke-virtual {v0, v5}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 87
    .line 88
    .line 89
    const-string v1, ", selectionMenuConfig="

    .line 90
    .line 91
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 92
    .line 93
    .line 94
    invoke-virtual {v0, v6}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 95
    .line 96
    .line 97
    const-string v1, ", textBreakStrategy="

    .line 98
    .line 99
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 100
    .line 101
    .line 102
    invoke-virtual {v0, v7}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 103
    .line 104
    .line 105
    const-string v1, ", selectable="

    .line 106
    .line 107
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 108
    .line 109
    .line 110
    invoke-virtual {v0, v8}, Ljava/lang/StringBuilder;->append(Z)Ljava/lang/StringBuilder;

    .line 111
    .line 112
    .line 113
    const-string v1, ", selectionColor="

    .line 114
    .line 115
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 116
    .line 117
    .line 118
    invoke-virtual {v0, v9}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 119
    .line 120
    .line 121
    const-string v1, ", selectionHandleColor="

    .line 122
    .line 123
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 124
    .line 125
    .line 126
    invoke-virtual {v0, v10}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 127
    .line 128
    .line 129
    const-string v1, ", contextMenuItemTexts="

    .line 130
    .line 131
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 132
    .line 133
    .line 134
    invoke-virtual {v0, v11}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 135
    .line 136
    .line 137
    const-string v1, ", dynamicProps="

    .line 138
    .line 139
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 140
    .line 141
    .line 142
    invoke-virtual {v0, v12}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 143
    .line 144
    .line 145
    const-string v1, ", onLinkPress="

    .line 146
    .line 147
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 148
    .line 149
    .line 150
    invoke-virtual {v0, v13}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 151
    .line 152
    .line 153
    const-string v1, ", onLinkLongPress="

    .line 154
    .line 155
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 156
    .line 157
    .line 158
    invoke-virtual {v0, v14}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 159
    .line 160
    .line 161
    const-string v1, ", onTaskListItemPress="

    .line 162
    .line 163
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 164
    .line 165
    .line 166
    move-object/from16 v1, v16

    .line 167
    .line 168
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 169
    .line 170
    .line 171
    const-string v1, ", onContextMenuItemPress="

    .line 172
    .line 173
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 174
    .line 175
    .line 176
    move-object/from16 v1, v17

    .line 177
    .line 178
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 179
    .line 180
    .line 181
    const-string v1, ", onLatexError="

    .line 182
    .line 183
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 184
    .line 185
    .line 186
    move-object/from16 v1, v18

    .line 187
    .line 188
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 189
    .line 190
    .line 191
    const-string v1, ", onSelectionCopy="

    .line 192
    .line 193
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 194
    .line 195
    .line 196
    move-object/from16 v1, p0

    .line 197
    .line 198
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 199
    .line 200
    .line 201
    const-string v1, ")"

    .line 202
    .line 203
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 204
    .line 205
    .line 206
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 207
    .line 208
    .line 209
    move-result-object v0

    .line 210
    return-object v0
.end method
