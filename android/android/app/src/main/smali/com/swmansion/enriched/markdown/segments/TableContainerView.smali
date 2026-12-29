.class public final Lcom/swmansion/enriched/markdown/segments/TableContainerView;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;,
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellTextView;,
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;,
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;,
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;,
        Lcom/swmansion/enriched/markdown/segments/TableContainerView$WhenMappings;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;


# instance fields
.field private accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private allowFontScaling:Z

.field private availableWidth:F

.field private columnCount:I

.field private columnWidths:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Float;",
            ">;"
        }
    .end annotation
.end field

.field private final density:F

.field private dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

.field private horizontalClaimed:Z

.field private imageRemeasurePending:Z

.field private final isRtl:Z

.field private maxFontSizeMultiplier:F

.field private onLinkLongPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private onLinkPress:Lkotlin/jvm/functions/Function1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lkotlin/jvm/functions/Function1;"
        }
    .end annotation
.end field

.field private rowHeights:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Float;",
            ">;"
        }
    .end annotation
.end field

.field private rows:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "+",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;",
            ">;>;"
        }
    .end annotation
.end field

.field private final scrollView:Landroid/widget/HorizontalScrollView;

.field private final styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field private tableMarkdown:Ljava/lang/String;

.field private final tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

.field private totalTableHeight:F

.field private totalTableWidth:F

.field private touchDownX:F

.field private touchDownY:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move-object/from16 v1, p1

    .line 4
    .line 5
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    invoke-virtual/range {p2 .. p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    invoke-direct/range {p0 .. p1}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 12
    .line 13
    .line 14
    move-object/from16 v2, p2

    .line 15
    .line 16
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 17
    .line 18
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableStyle()Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 23
    .line 24
    invoke-virtual {v0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 25
    .line 26
    .line 27
    move-result-object v2

    .line 28
    invoke-virtual {v2}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 29
    .line 30
    .line 31
    move-result-object v2

    .line 32
    iget v2, v2, Landroid/util/DisplayMetrics;->density:F

    .line 33
    .line 34
    iput v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->density:F

    .line 35
    .line 36
    invoke-virtual {v0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 37
    .line 38
    .line 39
    move-result-object v2

    .line 40
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 41
    .line 42
    .line 43
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/utils/common/layout/RTLUtilsKt;->isLayoutRTL(Landroid/content/res/Resources;)Z

    .line 44
    .line 45
    .line 46
    move-result v2

    .line 47
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 48
    .line 49
    const/4 v2, 0x1

    .line 50
    iput-boolean v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->allowFontScaling:Z

    .line 51
    .line 52
    new-instance v3, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 53
    .line 54
    const/16 v17, 0x1fff

    .line 55
    .line 56
    const/16 v18, 0x0

    .line 57
    .line 58
    const/4 v4, 0x0

    .line 59
    const/4 v5, 0x0

    .line 60
    const/4 v6, 0x0

    .line 61
    const/4 v7, 0x0

    .line 62
    const/4 v8, 0x0

    .line 63
    const/4 v9, 0x0

    .line 64
    const/4 v10, 0x0

    .line 65
    const/4 v11, 0x0

    .line 66
    const/4 v12, 0x0

    .line 67
    const/4 v13, 0x0

    .line 68
    const/4 v14, 0x0

    .line 69
    const/4 v15, 0x0

    .line 70
    const/16 v16, 0x0

    .line 71
    .line 72
    invoke-direct/range {v3 .. v18}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 73
    .line 74
    .line 75
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 76
    .line 77
    new-instance v3, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 78
    .line 79
    invoke-direct {v3}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;-><init>()V

    .line 80
    .line 81
    .line 82
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 83
    .line 84
    new-instance v3, Landroid/widget/HorizontalScrollView;

    .line 85
    .line 86
    invoke-direct {v3, v1}, Landroid/widget/HorizontalScrollView;-><init>(Landroid/content/Context;)V

    .line 87
    .line 88
    .line 89
    invoke-virtual {v3, v2}, Landroid/view/View;->setHorizontalScrollBarEnabled(Z)V

    .line 90
    .line 91
    .line 92
    const/4 v2, 0x2

    .line 93
    invoke-virtual {v3, v2}, Landroid/view/View;->setOverScrollMode(I)V

    .line 94
    .line 95
    .line 96
    invoke-virtual {v3, v2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 97
    .line 98
    .line 99
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 100
    .line 101
    invoke-direct {v4, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;-><init>(Landroid/content/Context;)V

    .line 102
    .line 103
    .line 104
    invoke-virtual {v4, v2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {v3, v4}, Landroid/widget/HorizontalScrollView;->addView(Landroid/view/View;)V

    .line 108
    .line 109
    .line 110
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 111
    .line 112
    sget-object v1, Lvk0;->W:Lvk0;

    .line 113
    .line 114
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 115
    .line 116
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 117
    .line 118
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 119
    .line 120
    const-string v1, ""

    .line 121
    .line 122
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableMarkdown:Ljava/lang/String;

    .line 123
    .line 124
    invoke-virtual {v0, v2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 125
    .line 126
    .line 127
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 128
    .line 129
    const/4 v2, -0x1

    .line 130
    const/4 v4, -0x2

    .line 131
    invoke-direct {v1, v2, v4}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v0, v3, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 135
    .line 136
    .line 137
    return-void
.end method

.method public static synthetic a(Ljava/util/List;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->buildMarkdownFromRows$lambda$0(Ljava/util/List;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final addRowAccessibilityOverlay(Ljava/util/List;IZFF)V
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;",
            ">;IZFF)V"
        }
    .end annotation

    .line 1
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/a;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-direct {v4, v0}, Lcom/swmansion/enriched/markdown/segments/a;-><init>(B)V

    .line 5
    .line 6
    .line 7
    const/16 v5, 0x1e

    .line 8
    .line 9
    const-string v1, ", "

    .line 10
    .line 11
    const/4 v2, 0x0

    .line 12
    const/4 v3, 0x0

    .line 13
    move-object v0, p1

    .line 14
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object p1

    .line 18
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 19
    .line 20
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;->getTableRow()Ljava/lang/String;

    .line 21
    .line 22
    .line 23
    move-result-object v0

    .line 24
    const/4 v1, 0x1

    .line 25
    add-int/2addr p2, v1

    .line 26
    invoke-static {p2}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p2

    .line 30
    const-string v2, "{n}"

    .line 31
    .line 32
    invoke-static {v0, v2, p2}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    const-string v0, "{content}"

    .line 37
    .line 38
    invoke-static {p2, v0, p1}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    new-instance p2, Landroid/view/View;

    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 45
    .line 46
    .line 47
    move-result-object v0

    .line 48
    invoke-direct {p2, v0}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 49
    .line 50
    .line 51
    const/4 v5, 0x0

    .line 52
    invoke-virtual {p2, v5}, Landroid/view/View;->setClickable(Z)V

    .line 53
    .line 54
    .line 55
    invoke-virtual {p2, v5}, Landroid/view/View;->setLongClickable(Z)V

    .line 56
    .line 57
    .line 58
    invoke-virtual {p2, v1}, Landroid/view/View;->setFocusable(Z)V

    .line 59
    .line 60
    .line 61
    sget-object v0, Lu63;->a:Ljava/util/WeakHashMap;

    .line 62
    .line 63
    new-instance v2, Lj63;

    .line 64
    .line 65
    const/4 v7, 0x0

    .line 66
    const v3, 0x7f090100

    .line 67
    .line 68
    .line 69
    const-class v4, Ljava/lang/Boolean;

    .line 70
    .line 71
    const/16 v6, 0x1c

    .line 72
    .line 73
    invoke-direct/range {v2 .. v7}, Lj63;-><init>(ILjava/lang/Class;IIB)V

    .line 74
    .line 75
    .line 76
    sget-object v0, Ljava/lang/Boolean;->TRUE:Ljava/lang/Boolean;

    .line 77
    .line 78
    invoke-virtual {v2, p2, v0}, Lj63;->a(Landroid/view/View;Ljava/lang/Object;)V

    .line 79
    .line 80
    .line 81
    invoke-virtual {p2, v1}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p2, p1}, Landroid/view/View;->setContentDescription(Ljava/lang/CharSequence;)V

    .line 85
    .line 86
    .line 87
    if-eqz p3, :cond_0

    .line 88
    .line 89
    new-instance v2, Lj63;

    .line 90
    .line 91
    const v3, 0x7f0900fa

    .line 92
    .line 93
    .line 94
    const/4 v7, 0x3

    .line 95
    invoke-direct/range {v2 .. v7}, Lj63;-><init>(ILjava/lang/Class;IIB)V

    .line 96
    .line 97
    .line 98
    invoke-virtual {v2, p2, v0}, Lj63;->a(Landroid/view/View;Ljava/lang/Object;)V

    .line 99
    .line 100
    .line 101
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    new-instance p3, Landroid/widget/FrameLayout$LayoutParams;

    .line 106
    .line 107
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 108
    .line 109
    float-to-double v0, v0

    .line 110
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 111
    .line 112
    .line 113
    move-result-wide v0

    .line 114
    double-to-float v0, v0

    .line 115
    float-to-int v0, v0

    .line 116
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 117
    .line 118
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 119
    .line 120
    .line 121
    move-result p0

    .line 122
    add-float/2addr p0, p5

    .line 123
    float-to-double v1, p0

    .line 124
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 125
    .line 126
    .line 127
    move-result-wide v1

    .line 128
    double-to-float p0, v1

    .line 129
    float-to-int p0, p0

    .line 130
    invoke-direct {p3, v0, p0}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 131
    .line 132
    .line 133
    iput v5, p3, Landroid/widget/FrameLayout$LayoutParams;->leftMargin:I

    .line 134
    .line 135
    float-to-double p4, p4

    .line 136
    invoke-static {p4, p5}, Ljava/lang/Math;->ceil(D)D

    .line 137
    .line 138
    .line 139
    move-result-wide p4

    .line 140
    double-to-float p0, p4

    .line 141
    float-to-int p0, p0

    .line 142
    iput p0, p3, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    .line 143
    .line 144
    invoke-virtual {p1, p2, v5, p3}, Landroid/view/ViewGroup;->addView(Landroid/view/View;ILandroid/view/ViewGroup$LayoutParams;)V

    .line 145
    .line 146
    .line 147
    return-void
.end method

.method private static final addRowAccessibilityOverlay$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getPlainText()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private final addTextToCell(Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;FF)V
    .locals 8

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellTextView;

    .line 2
    .line 3
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellTextView;-><init>(Landroid/content/Context;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 18
    .line 19
    .line 20
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 21
    .line 22
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getFontSize()F

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    invoke-virtual {v0}, Landroid/view/View;->getResources()Landroid/content/res/Resources;

    .line 27
    .line 28
    .line 29
    move-result-object v2

    .line 30
    invoke-virtual {v2}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    iget v2, v2, Landroid/util/DisplayMetrics;->scaledDensity:F

    .line 35
    .line 36
    div-float/2addr v1, v2

    .line 37
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextSize(F)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader()Z

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 45
    .line 46
    if-eqz v1, :cond_0

    .line 47
    .line 48
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableHeaderTypeface()Landroid/graphics/Typeface;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    goto :goto_0

    .line 53
    :cond_0
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableTypeface()Landroid/graphics/Typeface;

    .line 54
    .line 55
    .line 56
    move-result-object v1

    .line 57
    :goto_0
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 58
    .line 59
    .line 60
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader()Z

    .line 61
    .line 62
    .line 63
    move-result v1

    .line 64
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 65
    .line 66
    if-eqz v1, :cond_1

    .line 67
    .line 68
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderTextColor()I

    .line 69
    .line 70
    .line 71
    move-result v1

    .line 72
    goto :goto_1

    .line 73
    :cond_1
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getColor()I

    .line 74
    .line 75
    .line 76
    move-result v1

    .line 77
    :goto_1
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 78
    .line 79
    .line 80
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAlignment()Landroid/text/Layout$Alignment;

    .line 81
    .line 82
    .line 83
    move-result-object v1

    .line 84
    sget-object v2, Lcom/swmansion/enriched/markdown/segments/TableContainerView$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 85
    .line 86
    invoke-virtual {v1}, Ljava/lang/Enum;->ordinal()I

    .line 87
    .line 88
    .line 89
    move-result v1

    .line 90
    aget v1, v2, v1

    .line 91
    .line 92
    const/4 v2, 0x1

    .line 93
    if-eq v1, v2, :cond_3

    .line 94
    .line 95
    const/4 v3, 0x2

    .line 96
    if-eq v1, v3, :cond_2

    .line 97
    .line 98
    const v1, 0x800003

    .line 99
    .line 100
    .line 101
    goto :goto_2

    .line 102
    :cond_2
    const v1, 0x800005

    .line 103
    .line 104
    .line 105
    goto :goto_2

    .line 106
    :cond_3
    move v1, v2

    .line 107
    :goto_2
    invoke-virtual {v0, v1}, Landroid/widget/TextView;->setGravity(I)V

    .line 108
    .line 109
    .line 110
    new-instance v1, Lfu2;

    .line 111
    .line 112
    const/4 v3, 0x0

    .line 113
    invoke-direct {v1, p0, v3}, Lfu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;B)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v0, v1}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 117
    .line 118
    .line 119
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 120
    .line 121
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingHorizontal()F

    .line 122
    .line 123
    .line 124
    move-result v1

    .line 125
    iget-object v4, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 126
    .line 127
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getCellPaddingVertical()F

    .line 128
    .line 129
    .line 130
    move-result v4

    .line 131
    new-instance v5, Landroid/widget/FrameLayout$LayoutParams;

    .line 132
    .line 133
    const/high16 v6, 0x40000000    # 2.0f

    .line 134
    .line 135
    mul-float v7, v1, v6

    .line 136
    .line 137
    sub-float/2addr p3, v7

    .line 138
    float-to-int p3, p3

    .line 139
    if-ge p3, v2, :cond_4

    .line 140
    .line 141
    move p3, v2

    .line 142
    :cond_4
    mul-float/2addr v6, v4

    .line 143
    sub-float/2addr p4, v6

    .line 144
    float-to-int p4, p4

    .line 145
    if-ge p4, v2, :cond_5

    .line 146
    .line 147
    move p4, v2

    .line 148
    :cond_5
    invoke-direct {v5, p3, p4}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 149
    .line 150
    .line 151
    float-to-double p3, v1

    .line 152
    invoke-static {p3, p4}, Ljava/lang/Math;->ceil(D)D

    .line 153
    .line 154
    .line 155
    move-result-wide p3

    .line 156
    double-to-float p3, p3

    .line 157
    float-to-int p3, p3

    .line 158
    iput p3, v5, Landroid/widget/FrameLayout$LayoutParams;->leftMargin:I

    .line 159
    .line 160
    float-to-double p3, v4

    .line 161
    invoke-static {p3, p4}, Ljava/lang/Math;->ceil(D)D

    .line 162
    .line 163
    .line 164
    move-result-wide p3

    .line 165
    double-to-float p3, p3

    .line 166
    float-to-int p3, p3

    .line 167
    iput p3, v5, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    .line 168
    .line 169
    invoke-virtual {p1, v0, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 173
    .line 174
    .line 175
    move-result-object p1

    .line 176
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 177
    .line 178
    .line 179
    move-result-object p3

    .line 180
    invoke-interface {p3}, Ljava/lang/CharSequence;->length()I

    .line 181
    .line 182
    .line 183
    move-result p3

    .line 184
    const-class p4, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 185
    .line 186
    invoke-interface {p1, v3, p3, p4}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 187
    .line 188
    .line 189
    move-result-object p1

    .line 190
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 191
    .line 192
    .line 193
    array-length p3, p1

    .line 194
    move p4, v3

    .line 195
    :goto_3
    if-ge p4, p3, :cond_6

    .line 196
    .line 197
    aget-object v1, p1, p4

    .line 198
    .line 199
    check-cast v1, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 200
    .line 201
    new-instance v4, Lhu2;

    .line 202
    .line 203
    invoke-direct {v4, p0, v3}, Lhu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;B)V

    .line 204
    .line 205
    .line 206
    invoke-virtual {v1, v0, v4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->registerTextView(Landroid/widget/TextView;Lsy0;)V

    .line 207
    .line 208
    .line 209
    add-int/lit8 p4, p4, 0x1

    .line 210
    .line 211
    goto :goto_3

    .line 212
    :cond_6
    sget-object p1, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan;->Companion:Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;

    .line 213
    .line 214
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 215
    .line 216
    .line 217
    move-result-object p2

    .line 218
    new-instance p3, Lhu2;

    .line 219
    .line 220
    invoke-direct {p3, p0, v2}, Lhu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;B)V

    .line 221
    .line 222
    .line 223
    invoke-virtual {p1, p2, v0, p3}, Lcom/swmansion/enriched/markdown/spans/LinkPillSpan$Companion;->registerView(Ljava/lang/CharSequence;Landroid/view/View;Lsy0;)V

    .line 224
    .line 225
    .line 226
    return-void
.end method

.method private static final addTextToCell$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private static final addTextToCell$lambda$2$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scheduleImageRemeasure()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private static final addTextToCell$lambda$3(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scheduleImageRemeasure()V

    .line 2
    .line 3
    .line 4
    sget-object p0, Ln13;->a:Ln13;

    .line 5
    .line 6
    return-object p0
.end method

.method private final applyAvailableWidth(I)V
    .locals 6

    .line 1
    int-to-float p1, p1

    .line 2
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->contentWidthFor(F)F

    .line 3
    .line 4
    .line 5
    move-result p1

    .line 6
    const/4 v0, 0x0

    .line 7
    cmpg-float v0, p1, v0

    .line 8
    .line 9
    if-lez v0, :cond_3

    .line 10
    .line 11
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 12
    .line 13
    cmpg-float v0, p1, v0

    .line 14
    .line 15
    if-eqz v0, :cond_3

    .line 16
    .line 17
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 18
    .line 19
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 20
    .line 21
    .line 22
    move-result v0

    .line 23
    if-nez v0, :cond_3

    .line 24
    .line 25
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 26
    .line 27
    sget-object p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 28
    .line 29
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 30
    .line 31
    new-instance v1, Ljava/util/ArrayList;

    .line 32
    .line 33
    const/16 v2, 0xa

    .line 34
    .line 35
    invoke-static {v0, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    invoke-direct {v1, v3}, Ljava/util/ArrayList;-><init>(I)V

    .line 40
    .line 41
    .line 42
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    if-eqz v3, :cond_1

    .line 51
    .line 52
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 53
    .line 54
    .line 55
    move-result-object v3

    .line 56
    check-cast v3, Ljava/util/List;

    .line 57
    .line 58
    new-instance v4, Ljava/util/ArrayList;

    .line 59
    .line 60
    invoke-static {v3, v2}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 61
    .line 62
    .line 63
    move-result v5

    .line 64
    invoke-direct {v4, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 65
    .line 66
    .line 67
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 68
    .line 69
    .line 70
    move-result-object v3

    .line 71
    :goto_1
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 72
    .line 73
    .line 74
    move-result v5

    .line 75
    if-eqz v5, :cond_0

    .line 76
    .line 77
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 78
    .line 79
    .line 80
    move-result-object v5

    .line 81
    check-cast v5, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 82
    .line 83
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 84
    .line 85
    .line 86
    move-result-object v5

    .line 87
    invoke-interface {v4, v5}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 88
    .line 89
    .line 90
    goto :goto_1

    .line 91
    :cond_0
    invoke-interface {v1, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    goto :goto_0

    .line 95
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 96
    .line 97
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 98
    .line 99
    .line 100
    move-result-object v2

    .line 101
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 102
    .line 103
    .line 104
    iget v3, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 105
    .line 106
    invoke-static {p1, v1, v0, v2, v3}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->access$computeTableDimensions(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 107
    .line 108
    .line 109
    move-result-object p1

    .line 110
    iget-object v0, p1, Li12;->W:Ljava/lang/Object;

    .line 111
    .line 112
    check-cast v0, Ljava/util/List;

    .line 113
    .line 114
    iget-object p1, p1, Li12;->X:Ljava/lang/Object;

    .line 115
    .line 116
    check-cast p1, Ljava/util/List;

    .line 117
    .line 118
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 119
    .line 120
    invoke-static {v0, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    move-result v1

    .line 124
    if-eqz v1, :cond_2

    .line 125
    .line 126
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 127
    .line 128
    invoke-static {p1, v1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 129
    .line 130
    .line 131
    move-result v1

    .line 132
    if-nez v1, :cond_3

    .line 133
    .line 134
    :cond_2
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 135
    .line 136
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 137
    .line 138
    invoke-static {v0}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 139
    .line 140
    .line 141
    move-result p1

    .line 142
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 143
    .line 144
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 145
    .line 146
    .line 147
    move-result v0

    .line 148
    add-float/2addr v0, p1

    .line 149
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 150
    .line 151
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 152
    .line 153
    invoke-static {p1}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 154
    .line 155
    .line 156
    move-result p1

    .line 157
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 158
    .line 159
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 160
    .line 161
    .line 162
    move-result v0

    .line 163
    add-float/2addr v0, p1

    .line 164
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 165
    .line 166
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderGrid()V

    .line 167
    .line 168
    .line 169
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 170
    .line 171
    .line 172
    :cond_3
    return-void
.end method

.method public static synthetic b(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final buildMarkdownFromRows()Ljava/lang/String;
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 2
    .line 3
    new-instance v4, Lbb2;

    .line 4
    .line 5
    const/16 p0, 0xc

    .line 6
    .line 7
    invoke-direct {v4, p0}, Lbb2;-><init>(B)V

    .line 8
    .line 9
    .line 10
    const/16 v5, 0x1e

    .line 11
    .line 12
    const-string v1, ""

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    const/4 v3, 0x0

    .line 16
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method

.method private static final buildMarkdownFromRows$lambda$0(Ljava/util/List;)Ljava/lang/CharSequence;
    .locals 9

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/a;

    .line 5
    .line 6
    const/4 v6, 0x1

    .line 7
    invoke-direct {v4, v6}, Lcom/swmansion/enriched/markdown/segments/a;-><init>(B)V

    .line 8
    .line 9
    .line 10
    const/16 v5, 0x1e

    .line 11
    .line 12
    const-string v1, " | "

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    const/4 v3, 0x0

    .line 16
    move-object v0, p0

    .line 17
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    const-string v7, "| "

    .line 22
    .line 23
    const-string v8, " |\n"

    .line 24
    .line 25
    invoke-static {v7, p0, v8}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    invoke-static {v0}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    check-cast v1, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 34
    .line 35
    if-eqz v1, :cond_0

    .line 36
    .line 37
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader()Z

    .line 38
    .line 39
    .line 40
    move-result v1

    .line 41
    if-ne v1, v6, :cond_0

    .line 42
    .line 43
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/a;

    .line 44
    .line 45
    const/4 v1, 0x2

    .line 46
    invoke-direct {v4, v1}, Lcom/swmansion/enriched/markdown/segments/a;-><init>(B)V

    .line 47
    .line 48
    .line 49
    const/16 v5, 0x1e

    .line 50
    .line 51
    const-string v1, " | "

    .line 52
    .line 53
    const/4 v2, 0x0

    .line 54
    const/4 v3, 0x0

    .line 55
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 56
    .line 57
    .line 58
    move-result-object v0

    .line 59
    new-instance v1, Ljava/lang/StringBuilder;

    .line 60
    .line 61
    invoke-direct {v1, v7}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 62
    .line 63
    .line 64
    invoke-virtual {v1, v0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 65
    .line 66
    .line 67
    invoke-virtual {v1, v8}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 68
    .line 69
    .line 70
    invoke-virtual {v1}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    invoke-virtual {p0, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 75
    .line 76
    .line 77
    move-result-object p0

    .line 78
    :cond_0
    return-object p0
.end method

.method private static final buildMarkdownFromRows$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getMarkdownText()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final buildMarkdownFromRows$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 1

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAlignment()Landroid/text/Layout$Alignment;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 9
    .line 10
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 11
    .line 12
    .line 13
    move-result p0

    .line 14
    aget p0, v0, p0

    .line 15
    .line 16
    const/4 v0, 0x1

    .line 17
    if-eq p0, v0, :cond_1

    .line 18
    .line 19
    const/4 v0, 0x2

    .line 20
    if-eq p0, v0, :cond_0

    .line 21
    .line 22
    const-string p0, "---"

    .line 23
    .line 24
    return-object p0

    .line 25
    :cond_0
    const-string p0, "---:"

    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_1
    const-string p0, ":---:"

    .line 29
    .line 30
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->buildMarkdownFromRows$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final contentWidthFor(F)F
    .locals 3

    .line 1
    const/4 v0, 0x0

    .line 2
    cmpg-float v1, p1, v0

    .line 3
    .line 4
    if-gtz v1, :cond_0

    .line 5
    .line 6
    return v0

    .line 7
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 8
    .line 9
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHorizontalOverflow()F

    .line 10
    .line 11
    .line 12
    move-result p0

    .line 13
    float-to-double v1, p0

    .line 14
    invoke-static {v1, v2}, Ljava/lang/Math;->ceil(D)D

    .line 15
    .line 16
    .line 17
    move-result-wide v1

    .line 18
    double-to-int p0, v1

    .line 19
    const/4 v1, 0x0

    .line 20
    invoke-static {p0, v1}, Ljava/lang/Math;->max(II)I

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    shl-int/lit8 p0, p0, 0x1

    .line 25
    .line 26
    int-to-float p0, p0

    .line 27
    sub-float/2addr p1, p0

    .line 28
    cmpg-float p0, p1, v0

    .line 29
    .line 30
    if-gez p0, :cond_1

    .line 31
    .line 32
    return v0

    .line 33
    :cond_1
    return p1
.end method

.method public static synthetic d(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderGrid$lambda$0$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic e(Ljava/util/List;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu$lambda$0$0$0(Ljava/util/List;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final extractPlainText(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;
    .locals 7

    .line 1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    new-instance v5, Lk92;

    .line 10
    .line 11
    const/16 p1, 0x8

    .line 12
    .line 13
    invoke-direct {v5, p0, p1}, Lk92;-><init>(Ljava/lang/Object;B)V

    .line 14
    .line 15
    .line 16
    const/16 v6, 0x1e

    .line 17
    .line 18
    const-string v2, ""

    .line 19
    .line 20
    const/4 v3, 0x0

    .line 21
    const/4 v4, 0x0

    .line 22
    invoke-static/range {v1 .. v6}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    invoke-static {v0, p0}, Lo50;->x(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0
.end method

.method private static final extractPlainText$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->extractPlainText(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public static synthetic f(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addRowAccessibilityOverlay$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic g(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->buildMarkdownFromRows$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 2
    .line 3
    const/4 v0, 0x0

    .line 4
    invoke-virtual {p0, v0}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 12
    .line 13
    return-object p0
.end method

.method public static synthetic h(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private final handleNestedHorizontalTouch(Landroid/view/MotionEvent;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getActionMasked()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x1

    .line 6
    const/4 v2, 0x0

    .line 7
    if-eqz v0, :cond_2

    .line 8
    .line 9
    if-eq v0, v1, :cond_1

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    if-eq v0, v1, :cond_0

    .line 13
    .line 14
    const/4 p1, 0x3

    .line 15
    if-eq v0, p1, :cond_1

    .line 16
    .line 17
    goto :goto_0

    .line 18
    :cond_0
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->horizontalClaimed:Z

    .line 19
    .line 20
    if-eqz v0, :cond_5

    .line 21
    .line 22
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 23
    .line 24
    .line 25
    move-result v0

    .line 26
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->touchDownX:F

    .line 27
    .line 28
    sub-float/2addr v0, v1

    .line 29
    invoke-static {v0}, Ljava/lang/Math;->abs(F)F

    .line 30
    .line 31
    .line 32
    move-result v0

    .line 33
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 34
    .line 35
    .line 36
    move-result p1

    .line 37
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->touchDownY:F

    .line 38
    .line 39
    sub-float/2addr p1, v1

    .line 40
    invoke-static {p1}, Ljava/lang/Math;->abs(F)F

    .line 41
    .line 42
    .line 43
    move-result p1

    .line 44
    cmpl-float v0, p1, v0

    .line 45
    .line 46
    if-lez v0, :cond_5

    .line 47
    .line 48
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    invoke-static {v0}, Landroid/view/ViewConfiguration;->get(Landroid/content/Context;)Landroid/view/ViewConfiguration;

    .line 53
    .line 54
    .line 55
    move-result-object v0

    .line 56
    invoke-virtual {v0}, Landroid/view/ViewConfiguration;->getScaledTouchSlop()I

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    int-to-float v0, v0

    .line 61
    cmpl-float p1, p1, v0

    .line 62
    .line 63
    if-lez p1, :cond_5

    .line 64
    .line 65
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->requestNestedTouchChain(Z)V

    .line 66
    .line 67
    .line 68
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->horizontalClaimed:Z

    .line 69
    .line 70
    return-void

    .line 71
    :cond_1
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->horizontalClaimed:Z

    .line 72
    .line 73
    if-eqz p1, :cond_5

    .line 74
    .line 75
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->requestNestedTouchChain(Z)V

    .line 76
    .line 77
    .line 78
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->horizontalClaimed:Z

    .line 79
    .line 80
    return-void

    .line 81
    :cond_2
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getX()F

    .line 82
    .line 83
    .line 84
    move-result v0

    .line 85
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->touchDownX:F

    .line 86
    .line 87
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 88
    .line 89
    .line 90
    move-result p1

    .line 91
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->touchDownY:F

    .line 92
    .line 93
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 94
    .line 95
    const/4 v0, -0x1

    .line 96
    invoke-virtual {p1, v0}, Landroid/view/View;->canScrollHorizontally(I)Z

    .line 97
    .line 98
    .line 99
    move-result p1

    .line 100
    if-nez p1, :cond_3

    .line 101
    .line 102
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 103
    .line 104
    invoke-virtual {p1, v1}, Landroid/view/View;->canScrollHorizontally(I)Z

    .line 105
    .line 106
    .line 107
    move-result p1

    .line 108
    if-eqz p1, :cond_4

    .line 109
    .line 110
    :cond_3
    move v2, v1

    .line 111
    :cond_4
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->horizontalClaimed:Z

    .line 112
    .line 113
    if-eqz v2, :cond_5

    .line 114
    .line 115
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->requestNestedTouchChain(Z)V

    .line 116
    .line 117
    .line 118
    :cond_5
    :goto_0
    return-void
.end method

.method public static synthetic i(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addTextToCell$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic j(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addTextToCell$lambda$3(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic k(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p1, p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->extractPlainText$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic l(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addTextToCell$lambda$2$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic m(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu$lambda$0$0$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic n(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic o(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Landroid/text/SpannableStringBuilder;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderCellNode$lambda$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Landroid/text/SpannableStringBuilder;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic p(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)V
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scheduleImageRemeasure$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final remeasureForImageLoad()V
    .locals 7

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_3

    .line 8
    .line 9
    sget-object v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 12
    .line 13
    new-instance v2, Ljava/util/ArrayList;

    .line 14
    .line 15
    const/16 v3, 0xa

    .line 16
    .line 17
    invoke-static {v1, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 18
    .line 19
    .line 20
    move-result v4

    .line 21
    invoke-direct {v2, v4}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 29
    .line 30
    .line 31
    move-result v4

    .line 32
    if-eqz v4, :cond_1

    .line 33
    .line 34
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 35
    .line 36
    .line 37
    move-result-object v4

    .line 38
    check-cast v4, Ljava/util/List;

    .line 39
    .line 40
    new-instance v5, Ljava/util/ArrayList;

    .line 41
    .line 42
    invoke-static {v4, v3}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 43
    .line 44
    .line 45
    move-result v6

    .line 46
    invoke-direct {v5, v6}, Ljava/util/ArrayList;-><init>(I)V

    .line 47
    .line 48
    .line 49
    invoke-interface {v4}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 50
    .line 51
    .line 52
    move-result-object v4

    .line 53
    :goto_1
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 54
    .line 55
    .line 56
    move-result v6

    .line 57
    if-eqz v6, :cond_0

    .line 58
    .line 59
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object v6

    .line 63
    check-cast v6, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 64
    .line 65
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 66
    .line 67
    .line 68
    move-result-object v6

    .line 69
    invoke-interface {v5, v6}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 70
    .line 71
    .line 72
    goto :goto_1

    .line 73
    :cond_0
    invoke-interface {v2, v5}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 74
    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_1
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 78
    .line 79
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 80
    .line 81
    .line 82
    move-result-object v3

    .line 83
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 84
    .line 85
    .line 86
    iget v4, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 87
    .line 88
    invoke-static {v0, v2, v1, v3, v4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->access$computeTableDimensions(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 89
    .line 90
    .line 91
    move-result-object v0

    .line 92
    iget-object v1, v0, Li12;->W:Ljava/lang/Object;

    .line 93
    .line 94
    check-cast v1, Ljava/util/List;

    .line 95
    .line 96
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast v0, Ljava/util/List;

    .line 99
    .line 100
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 101
    .line 102
    invoke-static {v1, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 103
    .line 104
    .line 105
    move-result v2

    .line 106
    if-eqz v2, :cond_2

    .line 107
    .line 108
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 109
    .line 110
    invoke-static {v0, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 111
    .line 112
    .line 113
    move-result v2

    .line 114
    if-nez v2, :cond_3

    .line 115
    .line 116
    :cond_2
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 117
    .line 118
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 119
    .line 120
    invoke-static {v1}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 121
    .line 122
    .line 123
    move-result v0

    .line 124
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 125
    .line 126
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 127
    .line 128
    .line 129
    move-result v1

    .line 130
    add-float/2addr v1, v0

    .line 131
    iput v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 132
    .line 133
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 134
    .line 135
    invoke-static {v0}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 136
    .line 137
    .line 138
    move-result v0

    .line 139
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 140
    .line 141
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 142
    .line 143
    .line 144
    move-result v1

    .line 145
    add-float/2addr v1, v0

    .line 146
    iput v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 147
    .line 148
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderGrid()V

    .line 149
    .line 150
    .line 151
    invoke-virtual {p0}, Landroid/view/View;->requestLayout()V

    .line 152
    .line 153
    .line 154
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/common/EnrichedMarkdownAncestorUtilsKt;->findEnrichedMarkdownAncestor(Landroid/view/View;)Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 155
    .line 156
    .line 157
    move-result-object p0

    .line 158
    if-eqz p0, :cond_3

    .line 159
    .line 160
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->onImageLayoutChanged()V

    .line 161
    .line 162
    .line 163
    :cond_3
    return-void
.end method

.method private final renderCellNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;ZLandroid/text/Layout$Alignment;)Landroid/text/Spannable;
    .locals 7

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    sget-object v1, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->Paragraph:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 4
    .line 5
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 6
    .line 7
    .line 8
    move-result-object v4

    .line 9
    const/4 v5, 0x6

    .line 10
    const/4 v6, 0x0

    .line 11
    const/4 v2, 0x0

    .line 12
    const/4 v3, 0x0

    .line 13
    invoke-direct/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;-><init>(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;Ljava/lang/String;Ljava/util/Map;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 14
    .line 15
    .line 16
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 17
    .line 18
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 19
    .line 20
    invoke-virtual {p1, v1, p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->tableCellParagraphStyle(Lcom/swmansion/enriched/markdown/styles/TableStyle;Z)Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;

    .line 21
    .line 22
    .line 23
    move-result-object p1

    .line 24
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 25
    .line 26
    new-instance v2, Lr2;

    .line 27
    .line 28
    const/16 v3, 0x1c

    .line 29
    .line 30
    invoke-direct {v2, v0, p0, v3}, Lr2;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 31
    .line 32
    .line 33
    invoke-virtual {v1, p1, v2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->withParagraphOverride(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;Lsy0;)Ljava/lang/Object;

    .line 34
    .line 35
    .line 36
    move-result-object p1

    .line 37
    move-object v0, p1

    .line 38
    check-cast v0, Landroid/text/SpannableStringBuilder;

    .line 39
    .line 40
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 41
    .line 42
    .line 43
    move-result v1

    .line 44
    if-lez v1, :cond_2

    .line 45
    .line 46
    const/16 v1, 0x21

    .line 47
    .line 48
    const/4 v2, 0x0

    .line 49
    if-eqz p2, :cond_1

    .line 50
    .line 51
    new-instance p2, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion$HeaderTypefaceSpan;

    .line 52
    .line 53
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 54
    .line 55
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getTableHeaderTypeface()Landroid/graphics/Typeface;

    .line 56
    .line 57
    .line 58
    move-result-object p0

    .line 59
    if-nez p0, :cond_0

    .line 60
    .line 61
    sget-object p0, Landroid/graphics/Typeface;->DEFAULT_BOLD:Landroid/graphics/Typeface;

    .line 62
    .line 63
    :cond_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-direct {p2, p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion$HeaderTypefaceSpan;-><init>(Landroid/graphics/Typeface;)V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0}, Landroid/text/SpannableStringBuilder;->length()I

    .line 70
    .line 71
    .line 72
    move-result p0

    .line 73
    invoke-virtual {v0, p2, v2, p0, v1}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 74
    .line 75
    .line 76
    :cond_1
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 77
    .line 78
    if-eq p3, p0, :cond_2

    .line 79
    .line 80
    new-instance p0, Landroid/text/style/AlignmentSpan$Standard;

    .line 81
    .line 82
    invoke-direct {p0, p3}, Landroid/text/style/AlignmentSpan$Standard;-><init>(Landroid/text/Layout$Alignment;)V

    .line 83
    .line 84
    .line 85
    invoke-virtual {v0}, Landroid/text/SpannableStringBuilder;->length()I

    .line 86
    .line 87
    .line 88
    move-result p2

    .line 89
    invoke-virtual {v0, p0, v2, p2, v1}, Landroid/text/SpannableStringBuilder;->setSpan(Ljava/lang/Object;III)V

    .line 90
    .line 91
    .line 92
    :cond_2
    check-cast p1, Landroid/text/Spannable;

    .line 93
    .line 94
    return-object p1
.end method

.method private static final renderCellNode$lambda$0(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;Lcom/swmansion/enriched/markdown/segments/TableContainerView;)Landroid/text/SpannableStringBuilder;
    .locals 8

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/Renderer;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/renderer/Renderer;-><init>()V

    .line 4
    .line 5
    .line 6
    iget-object v1, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 7
    .line 8
    invoke-virtual {p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    const/4 v4, 0x4

    .line 16
    const/4 v5, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->configure$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;ILjava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    invoke-static {p0}, Lq20;->f(Ljava/lang/Object;)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    iget-object v2, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 26
    .line 27
    iget-object v3, p1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 28
    .line 29
    const/16 v6, 0x18

    .line 30
    .line 31
    const/4 v7, 0x0

    .line 32
    const/4 v4, 0x0

    .line 33
    const/4 v5, 0x0

    .line 34
    invoke-static/range {v0 .. v7}, Lcom/swmansion/enriched/markdown/renderer/Renderer;->renderContent$default(Lcom/swmansion/enriched/markdown/renderer/Renderer;Ljava/util/List;Lkotlin/jvm/functions/Function1;Lkotlin/jvm/functions/Function1;Lcom/swmansion/enriched/markdown/renderer/BlockquoteTextRenderer;IILjava/lang/Object;)Landroid/text/SpannableStringBuilder;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    return-object p0
.end method

.method private final renderGrid()V
    .locals 20

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 4
    .line 5
    .line 6
    move-result-object v1

    .line 7
    invoke-virtual {v1}, Landroid/view/ViewGroup;->removeAllViews()V

    .line 8
    .line 9
    .line 10
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    iget v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 15
    .line 16
    iget v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 17
    .line 18
    iget-object v4, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 19
    .line 20
    invoke-virtual {v1, v2, v3, v4}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;->configure(FFLcom/swmansion/enriched/markdown/styles/TableStyle;)V

    .line 21
    .line 22
    .line 23
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 24
    .line 25
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 26
    .line 27
    .line 28
    move-result-object v6

    .line 29
    const/4 v2, 0x0

    .line 30
    const/4 v4, 0x0

    .line 31
    const/4 v9, 0x0

    .line 32
    :goto_0
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 33
    .line 34
    .line 35
    move-result v1

    .line 36
    if-eqz v1, :cond_a

    .line 37
    .line 38
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    move-result-object v1

    .line 42
    add-int/lit8 v10, v2, 0x1

    .line 43
    .line 44
    if-ltz v2, :cond_9

    .line 45
    .line 46
    check-cast v1, Ljava/util/List;

    .line 47
    .line 48
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 49
    .line 50
    invoke-interface {v3, v2}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object v3

    .line 54
    check-cast v3, Ljava/lang/Number;

    .line 55
    .line 56
    invoke-virtual {v3}, Ljava/lang/Number;->floatValue()F

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    invoke-static {v1}, Lp20;->A(Ljava/util/List;)Ljava/lang/Object;

    .line 61
    .line 62
    .line 63
    move-result-object v3

    .line 64
    check-cast v3, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 65
    .line 66
    const/4 v11, 0x1

    .line 67
    if-eqz v3, :cond_0

    .line 68
    .line 69
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader()Z

    .line 70
    .line 71
    .line 72
    move-result v3

    .line 73
    if-ne v3, v11, :cond_0

    .line 74
    .line 75
    move v3, v11

    .line 76
    goto :goto_1

    .line 77
    :cond_0
    const/4 v3, 0x0

    .line 78
    :goto_1
    iget-object v12, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 79
    .line 80
    if-eqz v3, :cond_1

    .line 81
    .line 82
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHeaderBackgroundColor()I

    .line 83
    .line 84
    .line 85
    move-result v12

    .line 86
    goto :goto_2

    .line 87
    :cond_1
    rem-int/lit8 v13, v9, 0x2

    .line 88
    .line 89
    if-nez v13, :cond_2

    .line 90
    .line 91
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getRowEvenBackgroundColor()I

    .line 92
    .line 93
    .line 94
    move-result v12

    .line 95
    goto :goto_2

    .line 96
    :cond_2
    invoke-virtual {v12}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getRowOddBackgroundColor()I

    .line 97
    .line 98
    .line 99
    move-result v12

    .line 100
    :goto_2
    iget-boolean v13, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 101
    .line 102
    if-eqz v13, :cond_3

    .line 103
    .line 104
    iget v13, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 105
    .line 106
    iget-object v14, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 107
    .line 108
    invoke-virtual {v14}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 109
    .line 110
    .line 111
    move-result v14

    .line 112
    sub-float/2addr v13, v14

    .line 113
    goto :goto_3

    .line 114
    :cond_3
    const/4 v13, 0x0

    .line 115
    :goto_3
    iget v14, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnCount:I

    .line 116
    .line 117
    const/4 v15, 0x0

    .line 118
    :goto_4
    if-ge v15, v14, :cond_7

    .line 119
    .line 120
    iget-object v7, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 121
    .line 122
    invoke-interface {v7, v15}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 123
    .line 124
    .line 125
    move-result-object v7

    .line 126
    check-cast v7, Ljava/lang/Number;

    .line 127
    .line 128
    invoke-virtual {v7}, Ljava/lang/Number;->floatValue()F

    .line 129
    .line 130
    .line 131
    move-result v7

    .line 132
    iget-boolean v8, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 133
    .line 134
    if-eqz v8, :cond_4

    .line 135
    .line 136
    sub-float/2addr v13, v7

    .line 137
    :cond_4
    new-instance v8, Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;

    .line 138
    .line 139
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 140
    .line 141
    .line 142
    move-result-object v11

    .line 143
    invoke-virtual {v11}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 144
    .line 145
    .line 146
    invoke-direct {v8, v11}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;-><init>(Landroid/content/Context;)V

    .line 147
    .line 148
    .line 149
    iget-object v11, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 150
    .line 151
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderColor()I

    .line 152
    .line 153
    .line 154
    move-result v11

    .line 155
    move/from16 v16, v2

    .line 156
    .line 157
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 158
    .line 159
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 160
    .line 161
    .line 162
    move-result v2

    .line 163
    invoke-virtual {v8, v12, v11, v2}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;->configure(IIF)V

    .line 164
    .line 165
    .line 166
    new-instance v2, Lfu2;

    .line 167
    .line 168
    const/4 v11, 0x1

    .line 169
    invoke-direct {v2, v0, v11}, Lfu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;B)V

    .line 170
    .line 171
    .line 172
    invoke-virtual {v8, v2}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 173
    .line 174
    .line 175
    const/4 v2, 0x4

    .line 176
    invoke-virtual {v8, v2}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 177
    .line 178
    .line 179
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 180
    .line 181
    .line 182
    move-result-object v2

    .line 183
    new-instance v11, Landroid/widget/FrameLayout$LayoutParams;

    .line 184
    .line 185
    move/from16 v17, v3

    .line 186
    .line 187
    iget-object v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 188
    .line 189
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 190
    .line 191
    .line 192
    move-result v3

    .line 193
    add-float/2addr v3, v7

    .line 194
    move/from16 v18, v9

    .line 195
    .line 196
    move/from16 v19, v10

    .line 197
    .line 198
    float-to-double v9, v3

    .line 199
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 200
    .line 201
    .line 202
    move-result-wide v9

    .line 203
    double-to-float v3, v9

    .line 204
    float-to-int v3, v3

    .line 205
    iget-object v9, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 206
    .line 207
    invoke-virtual {v9}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 208
    .line 209
    .line 210
    move-result v9

    .line 211
    add-float/2addr v9, v5

    .line 212
    float-to-double v9, v9

    .line 213
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 214
    .line 215
    .line 216
    move-result-wide v9

    .line 217
    double-to-float v9, v9

    .line 218
    float-to-int v9, v9

    .line 219
    invoke-direct {v11, v3, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 220
    .line 221
    .line 222
    float-to-double v9, v13

    .line 223
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 224
    .line 225
    .line 226
    move-result-wide v9

    .line 227
    double-to-float v3, v9

    .line 228
    float-to-int v3, v3

    .line 229
    iput v3, v11, Landroid/widget/FrameLayout$LayoutParams;->leftMargin:I

    .line 230
    .line 231
    float-to-double v9, v4

    .line 232
    invoke-static {v9, v10}, Ljava/lang/Math;->ceil(D)D

    .line 233
    .line 234
    .line 235
    move-result-wide v9

    .line 236
    double-to-float v3, v9

    .line 237
    float-to-int v3, v3

    .line 238
    iput v3, v11, Landroid/widget/FrameLayout$LayoutParams;->topMargin:I

    .line 239
    .line 240
    invoke-virtual {v2, v8, v11}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 241
    .line 242
    .line 243
    invoke-interface {v1}, Ljava/util/List;->size()I

    .line 244
    .line 245
    .line 246
    move-result v2

    .line 247
    if-ge v15, v2, :cond_5

    .line 248
    .line 249
    invoke-interface {v1, v15}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 250
    .line 251
    .line 252
    move-result-object v2

    .line 253
    check-cast v2, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 254
    .line 255
    invoke-direct {v0, v8, v2, v7, v5}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addTextToCell(Lcom/swmansion/enriched/markdown/segments/TableContainerView$CellBackgroundView;Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;FF)V

    .line 256
    .line 257
    .line 258
    :cond_5
    iget-boolean v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 259
    .line 260
    if-nez v2, :cond_6

    .line 261
    .line 262
    add-float/2addr v13, v7

    .line 263
    :cond_6
    add-int/lit8 v15, v15, 0x1

    .line 264
    .line 265
    move/from16 v2, v16

    .line 266
    .line 267
    move/from16 v3, v17

    .line 268
    .line 269
    move/from16 v9, v18

    .line 270
    .line 271
    move/from16 v10, v19

    .line 272
    .line 273
    goto/16 :goto_4

    .line 274
    .line 275
    :cond_7
    move/from16 v18, v9

    .line 276
    .line 277
    move/from16 v19, v10

    .line 278
    .line 279
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->addRowAccessibilityOverlay(Ljava/util/List;IZFF)V

    .line 280
    .line 281
    .line 282
    if-nez v3, :cond_8

    .line 283
    .line 284
    add-int/lit8 v9, v18, 0x1

    .line 285
    .line 286
    goto :goto_5

    .line 287
    :cond_8
    move/from16 v9, v18

    .line 288
    .line 289
    :goto_5
    add-float/2addr v4, v5

    .line 290
    move/from16 v2, v19

    .line 291
    .line 292
    goto/16 :goto_0

    .line 293
    .line 294
    :cond_9
    invoke-static {}, Lq20;->l()V

    .line 295
    .line 296
    .line 297
    const/4 v0, 0x0

    .line 298
    throw v0

    .line 299
    :cond_a
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 300
    .line 301
    .line 302
    move-result-object v1

    .line 303
    new-instance v2, Landroid/widget/FrameLayout$LayoutParams;

    .line 304
    .line 305
    iget v3, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 306
    .line 307
    float-to-double v3, v3

    .line 308
    invoke-static {v3, v4}, Ljava/lang/Math;->ceil(D)D

    .line 309
    .line 310
    .line 311
    move-result-wide v3

    .line 312
    double-to-float v3, v3

    .line 313
    float-to-int v3, v3

    .line 314
    iget v0, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 315
    .line 316
    float-to-double v4, v0

    .line 317
    invoke-static {v4, v5}, Ljava/lang/Math;->ceil(D)D

    .line 318
    .line 319
    .line 320
    move-result-wide v4

    .line 321
    double-to-float v0, v4

    .line 322
    float-to-int v0, v0

    .line 323
    invoke-direct {v2, v3, v0}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 324
    .line 325
    .line 326
    invoke-virtual {v1, v2}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 327
    .line 328
    .line 329
    return-void
.end method

.method private static final renderGrid$lambda$0$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private final requestNestedTouchChain(Z)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_0

    .line 6
    .line 7
    invoke-interface {p0, p1}, Landroid/view/ViewParent;->requestDisallowInterceptTouchEvent(Z)V

    .line 8
    .line 9
    .line 10
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    goto :goto_0

    .line 15
    :cond_0
    return-void
.end method

.method private final scheduleImageRemeasure()V
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->imageRemeasurePending:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    return-void

    .line 6
    :cond_0
    const/4 v0, 0x1

    .line 7
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->imageRemeasurePending:Z

    .line 8
    .line 9
    new-instance v0, Lpm2;

    .line 10
    .line 11
    const/16 v1, 0x9

    .line 12
    .line 13
    invoke-direct {v0, p0, v1}, Lpm2;-><init>(Ljava/lang/Object;B)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {p0, v0}, Landroid/view/View;->post(Ljava/lang/Runnable;)Z

    .line 17
    .line 18
    .line 19
    return-void
.end method

.method private static final scheduleImageRemeasure$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->imageRemeasurePending:Z

    .line 3
    .line 4
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->remeasureForImageLoad()V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method private final showContextMenu(Landroid/view/View;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getEnableBlockContextMenu()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    const/4 p0, 0x0

    .line 10
    return p0

    .line 11
    :cond_0
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    const-string v1, "clipboard"

    .line 16
    .line 17
    invoke-virtual {v0, v1}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    check-cast v0, Landroid/content/ClipboardManager;

    .line 25
    .line 26
    sget-object v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 27
    .line 28
    new-instance v2, Lpj;

    .line 29
    .line 30
    const/16 v3, 0x13

    .line 31
    .line 32
    invoke-direct {v2, p0, v0, v3}, Lpj;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {v1, p1, p0, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->show(Landroid/view/View;Landroid/view/View;Lkotlin/jvm/functions/Function1;)V

    .line 36
    .line 37
    .line 38
    const/4 p0, 0x1

    .line 39
    return p0
.end method

.method private static final showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->COPY:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 7
    .line 8
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyLabel()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Lgu2;

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-direct {v2, p0, p1, v3}, Lgu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;B)V

    .line 16
    .line 17
    .line 18
    invoke-virtual {p2, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 19
    .line 20
    .line 21
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->DOCUMENT:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 22
    .line 23
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 24
    .line 25
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    new-instance v2, Lgu2;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    invoke-direct {v2, p0, p1, v3}, Lgu2;-><init>(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;B)V

    .line 33
    .line 34
    .line 35
    invoke-virtual {p2, v0, v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->item(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;Ljava/lang/String;Lsy0;)V

    .line 36
    .line 37
    .line 38
    sget-object p0, Ln13;->a:Ln13;

    .line 39
    .line 40
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 11

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 2
    .line 3
    new-instance v4, Lbb2;

    .line 4
    .line 5
    const/16 v1, 0xb

    .line 6
    .line 7
    invoke-direct {v4, v1}, Lbb2;-><init>(B)V

    .line 8
    .line 9
    .line 10
    const/16 v5, 0x1e

    .line 11
    .line 12
    const-string v1, "\n"

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    const/4 v3, 0x0

    .line 16
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    invoke-virtual {v0}, Ljava/lang/String;->length()I

    .line 21
    .line 22
    .line 23
    move-result v1

    .line 24
    if-lez v1, :cond_2

    .line 25
    .line 26
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 27
    .line 28
    .line 29
    move-result-object v1

    .line 30
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 31
    .line 32
    .line 33
    move-result-object v1

    .line 34
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 35
    .line 36
    .line 37
    move-result-object v1

    .line 38
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 39
    .line 40
    new-instance v3, Ljava/util/ArrayList;

    .line 41
    .line 42
    const/16 v4, 0xa

    .line 43
    .line 44
    invoke-static {v2, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 45
    .line 46
    .line 47
    move-result v5

    .line 48
    invoke-direct {v3, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 49
    .line 50
    .line 51
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 52
    .line 53
    .line 54
    move-result-object v2

    .line 55
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 56
    .line 57
    .line 58
    move-result v5

    .line 59
    if-eqz v5, :cond_1

    .line 60
    .line 61
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 62
    .line 63
    .line 64
    move-result-object v5

    .line 65
    check-cast v5, Ljava/util/List;

    .line 66
    .line 67
    new-instance v6, Ljava/util/ArrayList;

    .line 68
    .line 69
    invoke-static {v5, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 70
    .line 71
    .line 72
    move-result v7

    .line 73
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 74
    .line 75
    .line 76
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 77
    .line 78
    .line 79
    move-result-object v5

    .line 80
    :goto_1
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 81
    .line 82
    .line 83
    move-result v7

    .line 84
    if-eqz v7, :cond_0

    .line 85
    .line 86
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 87
    .line 88
    .line 89
    move-result-object v7

    .line 90
    check-cast v7, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 91
    .line 92
    new-instance v8, Lyz2;

    .line 93
    .line 94
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 95
    .line 96
    .line 97
    move-result-object v9

    .line 98
    invoke-virtual {v9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 99
    .line 100
    .line 101
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->isHeader()Z

    .line 102
    .line 103
    .line 104
    move-result v10

    .line 105
    invoke-static {v10}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 106
    .line 107
    .line 108
    move-result-object v10

    .line 109
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAlignment()Landroid/text/Layout$Alignment;

    .line 110
    .line 111
    .line 112
    move-result-object v7

    .line 113
    invoke-direct {v8, v9, v10, v7}, Lyz2;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/io/Serializable;)V

    .line 114
    .line 115
    .line 116
    invoke-virtual {v6, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 117
    .line 118
    .line 119
    goto :goto_1

    .line 120
    :cond_0
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 121
    .line 122
    .line 123
    goto :goto_0

    .line 124
    :cond_1
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

    .line 125
    .line 126
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 127
    .line 128
    iget v4, v1, Landroid/util/DisplayMetrics;->scaledDensity:F

    .line 129
    .line 130
    iget v1, v1, Landroid/util/DisplayMetrics;->density:F

    .line 131
    .line 132
    invoke-virtual {v2, v3, p0, v4, v1}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateTableHTML(Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FF)Ljava/lang/String;

    .line 133
    .line 134
    .line 135
    move-result-object p0

    .line 136
    const-string v1, "Table"

    .line 137
    .line 138
    invoke-static {v1, v0, p0}, Landroid/content/ClipData;->newHtmlText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;Ljava/lang/String;)Landroid/content/ClipData;

    .line 139
    .line 140
    .line 141
    move-result-object p0

    .line 142
    invoke-virtual {p1, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 143
    .line 144
    .line 145
    :cond_2
    sget-object p0, Ln13;->a:Ln13;

    .line 146
    .line 147
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$0$0(Ljava/util/List;)Ljava/lang/CharSequence;
    .locals 6

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/a;

    .line 5
    .line 6
    const/4 v0, 0x3

    .line 7
    invoke-direct {v4, v0}, Lcom/swmansion/enriched/markdown/segments/a;-><init>(B)V

    .line 8
    .line 9
    .line 10
    const/16 v5, 0x1e

    .line 11
    .line 12
    const-string v1, "\t"

    .line 13
    .line 14
    const/4 v2, 0x0

    .line 15
    const/4 v3, 0x0

    .line 16
    move-object v0, p0

    .line 17
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$0$0$0(Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;)Ljava/lang/CharSequence;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getPlainText()Ljava/lang/String;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$1(Lcom/swmansion/enriched/markdown/segments/TableContainerView;Landroid/content/ClipboardManager;)Ln13;
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableMarkdown:Ljava/lang/String;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/lang/CharSequence;->length()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-lez v0, :cond_0

    .line 8
    .line 9
    const-string v0, "Table"

    .line 10
    .line 11
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableMarkdown:Ljava/lang/String;

    .line 12
    .line 13
    invoke-static {v0, p0}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p1, p0}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 18
    .line 19
    .line 20
    :cond_0
    sget-object p0, Ln13;->a:Ln13;

    .line 21
    .line 22
    return-object p0
.end method

.method private final textAlignmentFromString(Ljava/lang/String;)Landroid/text/Layout$Alignment;
    .locals 2

    .line 1
    if-eqz p1, :cond_4

    .line 2
    .line 3
    invoke-virtual {p1}, Ljava/lang/String;->hashCode()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    const v1, -0x514d33ab

    .line 8
    .line 9
    .line 10
    if-eq v0, v1, :cond_3

    .line 11
    .line 12
    const v1, 0x32a007

    .line 13
    .line 14
    .line 15
    if-eq v0, v1, :cond_1

    .line 16
    .line 17
    const v1, 0x677c21c

    .line 18
    .line 19
    .line 20
    if-ne v0, v1, :cond_4

    .line 21
    .line 22
    const-string v0, "right"

    .line 23
    .line 24
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 25
    .line 26
    .line 27
    move-result p1

    .line 28
    if-eqz p1, :cond_4

    .line 29
    .line 30
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 31
    .line 32
    if-eqz p0, :cond_0

    .line 33
    .line 34
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 35
    .line 36
    return-object p0

    .line 37
    :cond_0
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 38
    .line 39
    return-object p0

    .line 40
    :cond_1
    const-string v0, "left"

    .line 41
    .line 42
    invoke-virtual {p1, v0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 43
    .line 44
    .line 45
    move-result p1

    .line 46
    if-eqz p1, :cond_4

    .line 47
    .line 48
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 49
    .line 50
    if-eqz p0, :cond_2

    .line 51
    .line 52
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_OPPOSITE:Landroid/text/Layout$Alignment;

    .line 53
    .line 54
    return-object p0

    .line 55
    :cond_2
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 56
    .line 57
    return-object p0

    .line 58
    :cond_3
    const-string p0, "center"

    .line 59
    .line 60
    invoke-virtual {p1, p0}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 61
    .line 62
    .line 63
    move-result p0

    .line 64
    if-eqz p0, :cond_4

    .line 65
    .line 66
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_CENTER:Landroid/text/Layout$Alignment;

    .line 67
    .line 68
    return-object p0

    .line 69
    :cond_4
    sget-object p0, Landroid/text/Layout$Alignment;->ALIGN_NORMAL:Landroid/text/Layout$Alignment;

    .line 70
    .line 71
    return-object p0
.end method


# virtual methods
.method public final animateNewRows(IJ)V
    .locals 3

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getRowCount()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    if-le v0, p1, :cond_1

    .line 6
    .line 7
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    invoke-virtual {v0}, Landroid/view/ViewGroup;->getChildCount()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getRowCount()I

    .line 18
    .line 19
    .line 20
    move-result v2

    .line 21
    if-eqz v2, :cond_1

    .line 22
    .line 23
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getRowCount()I

    .line 24
    .line 25
    .line 26
    move-result p0

    .line 27
    div-int p0, v1, p0

    .line 28
    .line 29
    if-eqz p0, :cond_1

    .line 30
    .line 31
    mul-int/2addr p1, p0

    .line 32
    :goto_0
    if-ge p1, v1, :cond_1

    .line 33
    .line 34
    invoke-virtual {v0, p1}, Landroid/view/ViewGroup;->getChildAt(I)Landroid/view/View;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    if-eqz p0, :cond_0

    .line 39
    .line 40
    const/4 v2, 0x0

    .line 41
    invoke-virtual {p0, v2}, Landroid/view/View;->setAlpha(F)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0}, Landroid/view/View;->animate()Landroid/view/ViewPropertyAnimator;

    .line 45
    .line 46
    .line 47
    move-result-object p0

    .line 48
    const/high16 v2, 0x3f800000    # 1.0f

    .line 49
    .line 50
    invoke-virtual {p0, v2}, Landroid/view/ViewPropertyAnimator;->alpha(F)Landroid/view/ViewPropertyAnimator;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {p0, p2, p3}, Landroid/view/ViewPropertyAnimator;->setDuration(J)Landroid/view/ViewPropertyAnimator;

    .line 55
    .line 56
    .line 57
    move-result-object p0

    .line 58
    invoke-virtual {p0}, Landroid/view/ViewPropertyAnimator;->start()V

    .line 59
    .line 60
    .line 61
    :cond_0
    add-int/lit8 p1, p1, 0x1

    .line 62
    .line 63
    goto :goto_0

    .line 64
    :cond_1
    return-void
.end method

.method public final applyTableNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)V
    .locals 22

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    invoke-virtual/range {p1 .. p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    invoke-virtual/range {p1 .. p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    new-instance v2, Ljava/util/ArrayList;

    .line 11
    .line 12
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 13
    .line 14
    .line 15
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    const/16 v4, 0xa

    .line 24
    .line 25
    if-eqz v3, :cond_6

    .line 26
    .line 27
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object v3

    .line 31
    check-cast v3, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 32
    .line 33
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 34
    .line 35
    .line 36
    move-result-object v6

    .line 37
    sget-object v7, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableHead:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 38
    .line 39
    const/4 v8, 0x1

    .line 40
    if-ne v6, v7, :cond_0

    .line 41
    .line 42
    move v6, v8

    .line 43
    goto :goto_1

    .line 44
    :cond_0
    const/4 v6, 0x0

    .line 45
    :goto_1
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 46
    .line 47
    .line 48
    move-result-object v3

    .line 49
    new-instance v7, Ljava/util/ArrayList;

    .line 50
    .line 51
    invoke-direct {v7}, Ljava/util/ArrayList;-><init>()V

    .line 52
    .line 53
    .line 54
    invoke-interface {v3}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 55
    .line 56
    .line 57
    move-result-object v3

    .line 58
    :cond_1
    :goto_2
    invoke-interface {v3}, Ljava/util/Iterator;->hasNext()Z

    .line 59
    .line 60
    .line 61
    move-result v9

    .line 62
    if-eqz v9, :cond_2

    .line 63
    .line 64
    invoke-interface {v3}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v9

    .line 68
    move-object v10, v9

    .line 69
    check-cast v10, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 70
    .line 71
    invoke-virtual {v10}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 72
    .line 73
    .line 74
    move-result-object v10

    .line 75
    sget-object v11, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableRow:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 76
    .line 77
    if-ne v10, v11, :cond_1

    .line 78
    .line 79
    invoke-virtual {v7, v9}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 80
    .line 81
    .line 82
    goto :goto_2

    .line 83
    :cond_2
    new-instance v3, Ljava/util/ArrayList;

    .line 84
    .line 85
    invoke-static {v7, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 86
    .line 87
    .line 88
    move-result v9

    .line 89
    invoke-direct {v3, v9}, Ljava/util/ArrayList;-><init>(I)V

    .line 90
    .line 91
    .line 92
    invoke-virtual {v7}, Ljava/util/ArrayList;->size()I

    .line 93
    .line 94
    .line 95
    move-result v9

    .line 96
    const/4 v10, 0x0

    .line 97
    :goto_3
    if-ge v10, v9, :cond_5

    .line 98
    .line 99
    invoke-virtual {v7, v10}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 100
    .line 101
    .line 102
    move-result-object v11

    .line 103
    add-int/lit8 v10, v10, 0x1

    .line 104
    .line 105
    check-cast v11, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 106
    .line 107
    invoke-virtual {v11}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 108
    .line 109
    .line 110
    move-result-object v11

    .line 111
    new-instance v12, Ljava/util/ArrayList;

    .line 112
    .line 113
    invoke-static {v11, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 114
    .line 115
    .line 116
    move-result v13

    .line 117
    invoke-direct {v12, v13}, Ljava/util/ArrayList;-><init>(I)V

    .line 118
    .line 119
    .line 120
    invoke-interface {v11}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 121
    .line 122
    .line 123
    move-result-object v11

    .line 124
    :goto_4
    invoke-interface {v11}, Ljava/util/Iterator;->hasNext()Z

    .line 125
    .line 126
    .line 127
    move-result v13

    .line 128
    if-eqz v13, :cond_4

    .line 129
    .line 130
    invoke-interface {v11}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    move-result-object v13

    .line 134
    check-cast v13, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 135
    .line 136
    if-nez v6, :cond_3

    .line 137
    .line 138
    invoke-virtual {v13}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 139
    .line 140
    .line 141
    move-result-object v14

    .line 142
    sget-object v15, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;->TableHeaderCell:Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 143
    .line 144
    if-eq v14, v15, :cond_3

    .line 145
    .line 146
    const/4 v14, 0x0

    .line 147
    goto :goto_5

    .line 148
    :cond_3
    move v14, v8

    .line 149
    :goto_5
    const-string v15, "align"

    .line 150
    .line 151
    invoke-virtual {v13, v15}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttribute(Ljava/lang/String;)Ljava/lang/String;

    .line 152
    .line 153
    .line 154
    move-result-object v15

    .line 155
    invoke-direct {v0, v15}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->textAlignmentFromString(Ljava/lang/String;)Landroid/text/Layout$Alignment;

    .line 156
    .line 157
    .line 158
    move-result-object v15

    .line 159
    new-instance v16, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 160
    .line 161
    invoke-direct {v0, v13, v14, v15}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderCellNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;ZLandroid/text/Layout$Alignment;)Landroid/text/Spannable;

    .line 162
    .line 163
    .line 164
    move-result-object v17

    .line 165
    invoke-direct {v0, v13}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->extractPlainText(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 166
    .line 167
    .line 168
    move-result-object v18

    .line 169
    sget-object v5, Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;

    .line 170
    .line 171
    invoke-virtual {v5, v13}, Lcom/swmansion/enriched/markdown/utils/common/serialization/MarkdownASTSerializer;->serializeChildren(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)Ljava/lang/String;

    .line 172
    .line 173
    .line 174
    move-result-object v19

    .line 175
    move/from16 v20, v14

    .line 176
    .line 177
    move-object/from16 v21, v15

    .line 178
    .line 179
    invoke-direct/range {v16 .. v21}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;-><init>(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;ZLandroid/text/Layout$Alignment;)V

    .line 180
    .line 181
    .line 182
    move-object/from16 v5, v16

    .line 183
    .line 184
    invoke-virtual {v12, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 185
    .line 186
    .line 187
    goto :goto_4

    .line 188
    :cond_4
    invoke-virtual {v3, v12}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 189
    .line 190
    .line 191
    goto :goto_3

    .line 192
    :cond_5
    invoke-static {v3, v2}, Lv20;->o(Ljava/lang/Iterable;Ljava/util/AbstractCollection;)V

    .line 193
    .line 194
    .line 195
    goto/16 :goto_0

    .line 196
    .line 197
    :cond_6
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 198
    .line 199
    invoke-virtual {v2}, Ljava/util/ArrayList;->iterator()Ljava/util/Iterator;

    .line 200
    .line 201
    .line 202
    move-result-object v1

    .line 203
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 204
    .line 205
    .line 206
    move-result v2

    .line 207
    if-nez v2, :cond_7

    .line 208
    .line 209
    const/4 v1, 0x0

    .line 210
    goto :goto_7

    .line 211
    :cond_7
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 212
    .line 213
    .line 214
    move-result-object v2

    .line 215
    check-cast v2, Ljava/util/List;

    .line 216
    .line 217
    invoke-interface {v2}, Ljava/util/List;->size()I

    .line 218
    .line 219
    .line 220
    move-result v2

    .line 221
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 222
    .line 223
    .line 224
    move-result-object v2

    .line 225
    :cond_8
    :goto_6
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 226
    .line 227
    .line 228
    move-result v3

    .line 229
    if-eqz v3, :cond_9

    .line 230
    .line 231
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 232
    .line 233
    .line 234
    move-result-object v3

    .line 235
    check-cast v3, Ljava/util/List;

    .line 236
    .line 237
    invoke-interface {v3}, Ljava/util/List;->size()I

    .line 238
    .line 239
    .line 240
    move-result v3

    .line 241
    invoke-static {v3}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 242
    .line 243
    .line 244
    move-result-object v3

    .line 245
    invoke-virtual {v2, v3}, Ljava/lang/Integer;->compareTo(Ljava/lang/Object;)I

    .line 246
    .line 247
    .line 248
    move-result v5

    .line 249
    if-gez v5, :cond_8

    .line 250
    .line 251
    move-object v2, v3

    .line 252
    goto :goto_6

    .line 253
    :cond_9
    move-object v1, v2

    .line 254
    :goto_7
    if-eqz v1, :cond_a

    .line 255
    .line 256
    invoke-virtual {v1}, Ljava/lang/Integer;->intValue()I

    .line 257
    .line 258
    .line 259
    move-result v5

    .line 260
    goto :goto_8

    .line 261
    :cond_a
    const/4 v5, 0x0

    .line 262
    :goto_8
    iput v5, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnCount:I

    .line 263
    .line 264
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->buildMarkdownFromRows()Ljava/lang/String;

    .line 265
    .line 266
    .line 267
    move-result-object v1

    .line 268
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableMarkdown:Ljava/lang/String;

    .line 269
    .line 270
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 271
    .line 272
    .line 273
    move-result v1

    .line 274
    if-lez v1, :cond_b

    .line 275
    .line 276
    invoke-virtual {v0}, Landroid/view/View;->getWidth()I

    .line 277
    .line 278
    .line 279
    move-result v1

    .line 280
    int-to-float v1, v1

    .line 281
    goto :goto_9

    .line 282
    :cond_b
    const/4 v1, 0x0

    .line 283
    :goto_9
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->contentWidthFor(F)F

    .line 284
    .line 285
    .line 286
    move-result v1

    .line 287
    iput v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 288
    .line 289
    sget-object v1, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;

    .line 290
    .line 291
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 292
    .line 293
    new-instance v3, Ljava/util/ArrayList;

    .line 294
    .line 295
    invoke-static {v2, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 296
    .line 297
    .line 298
    move-result v5

    .line 299
    invoke-direct {v3, v5}, Ljava/util/ArrayList;-><init>(I)V

    .line 300
    .line 301
    .line 302
    invoke-interface {v2}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 303
    .line 304
    .line 305
    move-result-object v2

    .line 306
    :goto_a
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 307
    .line 308
    .line 309
    move-result v5

    .line 310
    if-eqz v5, :cond_d

    .line 311
    .line 312
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 313
    .line 314
    .line 315
    move-result-object v5

    .line 316
    check-cast v5, Ljava/util/List;

    .line 317
    .line 318
    new-instance v6, Ljava/util/ArrayList;

    .line 319
    .line 320
    invoke-static {v5, v4}, Lr20;->m(Ljava/lang/Iterable;I)I

    .line 321
    .line 322
    .line 323
    move-result v7

    .line 324
    invoke-direct {v6, v7}, Ljava/util/ArrayList;-><init>(I)V

    .line 325
    .line 326
    .line 327
    invoke-interface {v5}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 328
    .line 329
    .line 330
    move-result-object v5

    .line 331
    :goto_b
    invoke-interface {v5}, Ljava/util/Iterator;->hasNext()Z

    .line 332
    .line 333
    .line 334
    move-result v7

    .line 335
    if-eqz v7, :cond_c

    .line 336
    .line 337
    invoke-interface {v5}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 338
    .line 339
    .line 340
    move-result-object v7

    .line 341
    check-cast v7, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;

    .line 342
    .line 343
    invoke-virtual {v7}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$TableCellData;->getAttributedText()Landroid/text/Spannable;

    .line 344
    .line 345
    .line 346
    move-result-object v7

    .line 347
    invoke-virtual {v6, v7}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 348
    .line 349
    .line 350
    goto :goto_b

    .line 351
    :cond_c
    invoke-virtual {v3, v6}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 352
    .line 353
    .line 354
    goto :goto_a

    .line 355
    :cond_d
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->styleConfig:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 356
    .line 357
    invoke-virtual {v0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 358
    .line 359
    .line 360
    move-result-object v4

    .line 361
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 362
    .line 363
    .line 364
    iget v5, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->availableWidth:F

    .line 365
    .line 366
    invoke-static {v1, v3, v2, v4, v5}, Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;->access$computeTableDimensions(Lcom/swmansion/enriched/markdown/segments/TableContainerView$Companion;Ljava/util/List;Lcom/swmansion/enriched/markdown/styles/StyleConfig;Landroid/content/Context;F)Li12;

    .line 367
    .line 368
    .line 369
    move-result-object v1

    .line 370
    iget-object v2, v1, Li12;->W:Ljava/lang/Object;

    .line 371
    .line 372
    check-cast v2, Ljava/util/List;

    .line 373
    .line 374
    iget-object v1, v1, Li12;->X:Ljava/lang/Object;

    .line 375
    .line 376
    check-cast v1, Ljava/util/List;

    .line 377
    .line 378
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->columnWidths:Ljava/util/List;

    .line 379
    .line 380
    iput-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 381
    .line 382
    invoke-static {v2}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 383
    .line 384
    .line 385
    move-result v1

    .line 386
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 387
    .line 388
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 389
    .line 390
    .line 391
    move-result v2

    .line 392
    add-float/2addr v2, v1

    .line 393
    iput v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 394
    .line 395
    iget-object v1, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rowHeights:Ljava/util/List;

    .line 396
    .line 397
    invoke-static {v1}, Lp20;->R(Ljava/lang/Iterable;)F

    .line 398
    .line 399
    .line 400
    move-result v1

    .line 401
    iget-object v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 402
    .line 403
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getBorderWidth()F

    .line 404
    .line 405
    .line 406
    move-result v2

    .line 407
    add-float/2addr v2, v1

    .line 408
    iput v2, v0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 409
    .line 410
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderGrid()V

    .line 411
    .line 412
    .line 413
    return-void
.end method

.method public dispatchTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->handleNestedHorizontalTouch(Landroid/view/MotionEvent;)V

    .line 5
    .line 6
    .line 7
    invoke-super {p0, p1}, Landroid/view/View;->dispatchTouchEvent(Landroid/view/MotionEvent;)Z

    .line 8
    .line 9
    .line 10
    move-result p0

    .line 11
    return p0
.end method

.method public final getAccessibilityLabels()Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getAllowFontScaling()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->allowFontScaling:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMaxFontSizeMultiplier()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return p0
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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getRowCount()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->rows:Ljava/util/List;

    .line 2
    .line 3
    invoke-interface {p0}, Ljava/util/List;->size()I

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    return p0
.end method

.method public getSegmentMarginBottom()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getMarginBottom()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    float-to-int p0, p0

    .line 8
    return p0
.end method

.method public getSegmentMarginTop()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getMarginTop()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    float-to-int p0, p0

    .line 8
    return p0
.end method

.method public final getTableStyle$com_dsh_mobile_react_native_enriched_markdown_release()Lcom/swmansion/enriched/markdown/styles/TableStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public onLayout(ZIIII)V
    .locals 5

    .line 1
    sub-int/2addr p4, p2

    .line 2
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 3
    .line 4
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getHorizontalOverflow()F

    .line 5
    .line 6
    .line 7
    move-result p1

    .line 8
    float-to-double p1, p1

    .line 9
    invoke-static {p1, p2}, Ljava/lang/Math;->ceil(D)D

    .line 10
    .line 11
    .line 12
    move-result-wide p1

    .line 13
    double-to-int p1, p1

    .line 14
    const/4 p2, 0x0

    .line 15
    invoke-static {p1, p2}, Ljava/lang/Math;->max(II)I

    .line 16
    .line 17
    .line 18
    move-result p1

    .line 19
    shl-int/lit8 v0, p1, 0x1

    .line 20
    .line 21
    sub-int v0, p4, v0

    .line 22
    .line 23
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 24
    .line 25
    int-to-float v0, v0

    .line 26
    cmpl-float v1, v1, v0

    .line 27
    .line 28
    if-lez v1, :cond_0

    .line 29
    .line 30
    const/4 v1, 0x1

    .line 31
    goto :goto_0

    .line 32
    :cond_0
    move v1, p2

    .line 33
    :goto_0
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 34
    .line 35
    invoke-virtual {v2, p1, p2, p1, p2}, Landroid/view/View;->setPadding(IIII)V

    .line 36
    .line 37
    .line 38
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 39
    .line 40
    xor-int/lit8 v3, v1, 0x1

    .line 41
    .line 42
    invoke-virtual {v2, v3}, Landroid/view/ViewGroup;->setClipToPadding(Z)V

    .line 43
    .line 44
    .line 45
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 46
    .line 47
    invoke-virtual {v2, v1}, Landroid/view/View;->setHorizontalScrollBarEnabled(Z)V

    .line 48
    .line 49
    .line 50
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 51
    .line 52
    sub-int/2addr p5, p3

    .line 53
    invoke-virtual {v2, p2, p2, p4, p5}, Landroid/view/View;->layout(IIII)V

    .line 54
    .line 55
    .line 56
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 57
    .line 58
    .line 59
    move-result-object p3

    .line 60
    iget-object p5, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 61
    .line 62
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getAlign()Ljava/lang/String;

    .line 63
    .line 64
    .line 65
    move-result-object p5

    .line 66
    invoke-interface {p5}, Ljava/lang/CharSequence;->length()I

    .line 67
    .line 68
    .line 69
    move-result p5

    .line 70
    const/4 v2, 0x0

    .line 71
    if-lez p5, :cond_3

    .line 72
    .line 73
    if-nez v1, :cond_3

    .line 74
    .line 75
    iget p5, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 76
    .line 77
    sub-float p5, v0, p5

    .line 78
    .line 79
    invoke-static {p5, v2}, Ljava/lang/Math;->max(FF)F

    .line 80
    .line 81
    .line 82
    move-result p5

    .line 83
    int-to-float p1, p1

    .line 84
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->tableStyle:Lcom/swmansion/enriched/markdown/styles/TableStyle;

    .line 85
    .line 86
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/TableStyle;->getAlign()Ljava/lang/String;

    .line 87
    .line 88
    .line 89
    move-result-object v3

    .line 90
    const-string v4, "center"

    .line 91
    .line 92
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 93
    .line 94
    .line 95
    move-result v4

    .line 96
    if-eqz v4, :cond_1

    .line 97
    .line 98
    const/high16 v2, 0x40000000    # 2.0f

    .line 99
    .line 100
    div-float v2, p5, v2

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_1
    const-string v4, "right"

    .line 104
    .line 105
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 106
    .line 107
    .line 108
    move-result v3

    .line 109
    if-eqz v3, :cond_2

    .line 110
    .line 111
    move v2, p5

    .line 112
    :cond_2
    :goto_1
    add-float/2addr p1, v2

    .line 113
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 114
    .line 115
    .line 116
    move-result-object p5

    .line 117
    invoke-virtual {p5}, Landroid/view/View;->getLeft()I

    .line 118
    .line 119
    .line 120
    move-result p5

    .line 121
    int-to-float p5, p5

    .line 122
    sub-float v2, p1, p5

    .line 123
    .line 124
    :cond_3
    invoke-virtual {p3, v2}, Landroid/view/View;->setTranslationX(F)V

    .line 125
    .line 126
    .line 127
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->isRtl:Z

    .line 128
    .line 129
    if-eqz p1, :cond_5

    .line 130
    .line 131
    if-nez v1, :cond_4

    .line 132
    .line 133
    int-to-float v0, p4

    .line 134
    :cond_4
    iget p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 135
    .line 136
    cmpl-float p3, p1, v0

    .line 137
    .line 138
    if-lez p3, :cond_5

    .line 139
    .line 140
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 141
    .line 142
    sub-float/2addr p1, v0

    .line 143
    float-to-int p1, p1

    .line 144
    invoke-virtual {p0, p1, p2}, Landroid/widget/HorizontalScrollView;->scrollTo(II)V

    .line 145
    .line 146
    .line 147
    :cond_5
    return-void
.end method

.method public onMeasure(II)V
    .locals 3

    .line 1
    invoke-static {p1}, Landroid/view/View$MeasureSpec;->getSize(I)I

    .line 2
    .line 3
    .line 4
    move-result p1

    .line 5
    iget p2, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableHeight:F

    .line 6
    .line 7
    float-to-double v0, p2

    .line 8
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 9
    .line 10
    .line 11
    move-result-wide v0

    .line 12
    double-to-float p2, v0

    .line 13
    float-to-int p2, p2

    .line 14
    iget v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->totalTableWidth:F

    .line 15
    .line 16
    float-to-double v0, v0

    .line 17
    invoke-static {v0, v1}, Ljava/lang/Math;->ceil(D)D

    .line 18
    .line 19
    .line 20
    move-result-wide v0

    .line 21
    double-to-float v0, v0

    .line 22
    float-to-int v0, v0

    .line 23
    const/4 v1, 0x1

    .line 24
    if-ge v0, v1, :cond_0

    .line 25
    .line 26
    move v0, v1

    .line 27
    :cond_0
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 28
    .line 29
    .line 30
    move-result-object v1

    .line 31
    invoke-virtual {v1}, Landroid/view/View;->getLayoutParams()Landroid/view/ViewGroup$LayoutParams;

    .line 32
    .line 33
    .line 34
    move-result-object v1

    .line 35
    iget v2, v1, Landroid/view/ViewGroup$LayoutParams;->width:I

    .line 36
    .line 37
    if-ne v2, v0, :cond_1

    .line 38
    .line 39
    iget v1, v1, Landroid/view/ViewGroup$LayoutParams;->height:I

    .line 40
    .line 41
    if-eq v1, p2, :cond_2

    .line 42
    .line 43
    :cond_1
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getGridContainer()Lcom/swmansion/enriched/markdown/segments/TableContainerView$GridContainerView;

    .line 44
    .line 45
    .line 46
    move-result-object v1

    .line 47
    new-instance v2, Landroid/widget/FrameLayout$LayoutParams;

    .line 48
    .line 49
    invoke-direct {v2, v0, p2}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 50
    .line 51
    .line 52
    invoke-virtual {v1, v2}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 53
    .line 54
    .line 55
    :cond_2
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 56
    .line 57
    const/high16 v1, 0x40000000    # 2.0f

    .line 58
    .line 59
    invoke-static {p1, v1}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 60
    .line 61
    .line 62
    move-result v2

    .line 63
    invoke-static {p2, v1}, Landroid/view/View$MeasureSpec;->makeMeasureSpec(II)I

    .line 64
    .line 65
    .line 66
    move-result v1

    .line 67
    invoke-virtual {v0, v2, v1}, Landroid/view/View;->measure(II)V

    .line 68
    .line 69
    .line 70
    invoke-virtual {p0, p1, p2}, Landroid/view/View;->setMeasuredDimension(II)V

    .line 71
    .line 72
    .line 73
    return-void
.end method

.method public onSizeChanged(IIII)V
    .locals 0

    .line 1
    invoke-super {p0, p1, p2, p3, p4}, Landroid/view/View;->onSizeChanged(IIII)V

    .line 2
    .line 3
    .line 4
    if-ne p1, p3, :cond_0

    .line 5
    .line 6
    return-void

    .line 7
    :cond_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->applyAvailableWidth(I)V

    .line 8
    .line 9
    .line 10
    return-void
.end method

.method public final setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-static {v0, p1}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 13
    .line 14
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->getRowCount()I

    .line 15
    .line 16
    .line 17
    move-result p1

    .line 18
    if-lez p1, :cond_0

    .line 19
    .line 20
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->renderGrid()V

    .line 21
    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final setAllowFontScaling(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->allowFontScaling:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setDynamicProps(Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 5
    .line 6
    return-void
.end method

.method public final setMaxFontSizeMultiplier(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->maxFontSizeMultiplier:F

    .line 2
    .line 3
    return-void
.end method

.method public final setOnLinkLongPress(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkLongPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method

.method public final setOnLinkPress(Lkotlin/jvm/functions/Function1;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/TableContainerView;->onLinkPress:Lkotlin/jvm/functions/Function1;

    .line 2
    .line 3
    return-void
.end method
