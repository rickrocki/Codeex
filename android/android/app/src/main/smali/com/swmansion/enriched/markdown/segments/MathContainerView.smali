.class public final Lcom/swmansion/enriched/markdown/segments/MathContainerView;
.super Landroid/widget/FrameLayout;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/segments/BlockSegmentView;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;,
        Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;

.field private static final TAG:Ljava/lang/String; = "MathContainerView"


# instance fields
.field private accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

.field private cachedLatex:Ljava/lang/String;

.field private dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

.field private horizontalClaimed:Z

.field private final mathGravity:I

.field private final mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

.field private final mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

.field private onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

.field private final scrollView:Landroid/widget/HorizontalScrollView;

.field private touchDownX:F

.field private touchDownY:F


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->Companion:Lcom/swmansion/enriched/markdown/segments/MathContainerView$Companion;

    .line 8
    .line 9
    return-void
.end method

.method public constructor <init>(Landroid/content/Context;Lcom/swmansion/enriched/markdown/styles/StyleConfig;)V
    .locals 21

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
    invoke-virtual/range {p2 .. p2}, Lcom/swmansion/enriched/markdown/styles/StyleConfig;->getMathStyle()Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 15
    .line 16
    .line 17
    move-result-object v2

    .line 18
    iput-object v2, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 19
    .line 20
    new-instance v3, Landroid/widget/HorizontalScrollView;

    .line 21
    .line 22
    invoke-direct {v3, v1}, Landroid/widget/HorizontalScrollView;-><init>(Landroid/content/Context;)V

    .line 23
    .line 24
    .line 25
    iput-object v3, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

    .line 26
    .line 27
    const-string v4, ""

    .line 28
    .line 29
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->cachedLatex:Ljava/lang/String;

    .line 30
    .line 31
    new-instance v5, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 32
    .line 33
    const/16 v19, 0x1fff

    .line 34
    .line 35
    const/16 v20, 0x0

    .line 36
    .line 37
    const/4 v6, 0x0

    .line 38
    const/4 v7, 0x0

    .line 39
    const/4 v8, 0x0

    .line 40
    const/4 v9, 0x0

    .line 41
    const/4 v10, 0x0

    .line 42
    const/4 v11, 0x0

    .line 43
    const/4 v12, 0x0

    .line 44
    const/4 v13, 0x0

    .line 45
    const/4 v14, 0x0

    .line 46
    const/4 v15, 0x0

    .line 47
    const/16 v16, 0x0

    .line 48
    .line 49
    const/16 v17, 0x0

    .line 50
    .line 51
    const/16 v18, 0x0

    .line 52
    .line 53
    invoke-direct/range {v5 .. v20}, Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;-><init>(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 54
    .line 55
    .line 56
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 57
    .line 58
    new-instance v4, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 59
    .line 60
    invoke-direct {v4}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;-><init>()V

    .line 61
    .line 62
    .line 63
    iput-object v4, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 64
    .line 65
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getTextAlign()Ljava/lang/String;

    .line 66
    .line 67
    .line 68
    move-result-object v4

    .line 69
    const-string v5, "left"

    .line 70
    .line 71
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 72
    .line 73
    .line 74
    move-result v5

    .line 75
    const/4 v6, 0x1

    .line 76
    if-eqz v5, :cond_0

    .line 77
    .line 78
    const v4, 0x800003

    .line 79
    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_0
    const-string v5, "right"

    .line 83
    .line 84
    invoke-static {v4, v5}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 85
    .line 86
    .line 87
    move-result v4

    .line 88
    if-eqz v4, :cond_1

    .line 89
    .line 90
    const v4, 0x800005

    .line 91
    .line 92
    .line 93
    goto :goto_0

    .line 94
    :cond_1
    move v4, v6

    .line 95
    :goto_0
    iput v4, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathGravity:I

    .line 96
    .line 97
    new-instance v5, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 98
    .line 99
    invoke-direct {v5, v1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;-><init>(Landroid/content/Context;)V

    .line 100
    .line 101
    .line 102
    iput-object v5, v0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 103
    .line 104
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getBackgroundColor()I

    .line 105
    .line 106
    .line 107
    move-result v7

    .line 108
    invoke-virtual {v0, v7}, Landroid/view/View;->setBackgroundColor(I)V

    .line 109
    .line 110
    .line 111
    invoke-virtual {v2}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getPadding()F

    .line 112
    .line 113
    .line 114
    move-result v2

    .line 115
    float-to-int v2, v2

    .line 116
    const/4 v7, 0x0

    .line 117
    const/4 v8, 0x2

    .line 118
    invoke-static {v1, v7, v8, v7}, Lio/ratex/RaTeXFontLoader;->ensureLoaded$default(Landroid/content/Context;Ljava/lang/String;ILjava/lang/Object;)I

    .line 119
    .line 120
    .line 121
    new-instance v7, Landroid/widget/FrameLayout$LayoutParams;

    .line 122
    .line 123
    const/4 v9, -0x2

    .line 124
    invoke-direct {v7, v9, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 125
    .line 126
    .line 127
    iput v4, v7, Landroid/widget/FrameLayout$LayoutParams;->gravity:I

    .line 128
    .line 129
    new-instance v4, Landroid/widget/FrameLayout;

    .line 130
    .line 131
    invoke-direct {v4, v1}, Landroid/widget/FrameLayout;-><init>(Landroid/content/Context;)V

    .line 132
    .line 133
    .line 134
    invoke-virtual {v4, v2, v2, v2, v2}, Landroid/view/View;->setPadding(IIII)V

    .line 135
    .line 136
    .line 137
    invoke-virtual {v4, v5, v7}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 138
    .line 139
    .line 140
    invoke-virtual {v3, v6}, Landroid/view/View;->setHorizontalScrollBarEnabled(Z)V

    .line 141
    .line 142
    .line 143
    invoke-virtual {v3, v8}, Landroid/view/View;->setOverScrollMode(I)V

    .line 144
    .line 145
    .line 146
    invoke-virtual {v3, v6}, Landroid/widget/HorizontalScrollView;->setFillViewport(Z)V

    .line 147
    .line 148
    .line 149
    const/4 v1, 0x4

    .line 150
    invoke-virtual {v3, v1}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 151
    .line 152
    .line 153
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 154
    .line 155
    invoke-direct {v1, v9, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 156
    .line 157
    .line 158
    invoke-virtual {v3, v4, v1}, Landroid/widget/HorizontalScrollView;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 159
    .line 160
    .line 161
    new-instance v1, Landroid/widget/FrameLayout$LayoutParams;

    .line 162
    .line 163
    const/4 v2, -0x1

    .line 164
    invoke-direct {v1, v2, v9}, Landroid/widget/FrameLayout$LayoutParams;-><init>(II)V

    .line 165
    .line 166
    .line 167
    invoke-virtual {v0, v3, v1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 168
    .line 169
    .line 170
    invoke-virtual {v0, v6}, Landroid/view/View;->setFocusable(Z)V

    .line 171
    .line 172
    .line 173
    invoke-static {v0}, Ljk;->u(Lcom/swmansion/enriched/markdown/segments/MathContainerView;)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v0, v6}, Landroid/view/View;->setImportantForAccessibility(I)V

    .line 177
    .line 178
    .line 179
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->updateAccessibilityLabel()V

    .line 180
    .line 181
    .line 182
    new-instance v1, Lkp1;

    .line 183
    .line 184
    const/4 v2, 0x0

    .line 185
    invoke-direct {v1, v0, v2}, Lkp1;-><init>(Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V

    .line 186
    .line 187
    .line 188
    invoke-virtual {v0, v1}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 189
    .line 190
    .line 191
    new-instance v1, Lkp1;

    .line 192
    .line 193
    invoke-direct {v1, v0, v6}, Lkp1;-><init>(Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V

    .line 194
    .line 195
    .line 196
    invoke-virtual {v5, v1}, Landroid/view/View;->setOnLongClickListener(Landroid/view/View$OnLongClickListener;)V

    .line 197
    .line 198
    .line 199
    return-void
.end method

.method private static final _init_$lambda$3(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private static final _init_$lambda$4(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->showContextMenu(Landroid/view/View;)Z

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method public static synthetic a(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->_init_$lambda$3(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method private static final applyLatex$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-static {p0}, Lio/ratex/RaTeXFontLoader;->getTypeface(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 5
    .line 6
    .line 7
    move-result-object p0

    .line 8
    return-object p0
.end method

.method public static synthetic b(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->showContextMenu$lambda$0$1(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic c(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->_init_$lambda$4(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/view/View;)Z

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic d(Ljava/lang/String;)Landroid/graphics/Typeface;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->applyLatex$lambda$0(Ljava/lang/String;)Landroid/graphics/Typeface;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic e(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1, p2}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic f(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->showContextMenu$lambda$0$0(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;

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
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->horizontalClaimed:Z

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->touchDownX:F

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
    iget v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->touchDownY:F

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
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->requestNestedTouchChain(Z)V

    .line 66
    .line 67
    .line 68
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->horizontalClaimed:Z

    .line 69
    .line 70
    return-void

    .line 71
    :cond_1
    iget-boolean p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->horizontalClaimed:Z

    .line 72
    .line 73
    if-eqz p1, :cond_5

    .line 74
    .line 75
    invoke-direct {p0, v2}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->requestNestedTouchChain(Z)V

    .line 76
    .line 77
    .line 78
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->horizontalClaimed:Z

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
    iput v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->touchDownX:F

    .line 86
    .line 87
    invoke-virtual {p1}, Landroid/view/MotionEvent;->getY()F

    .line 88
    .line 89
    .line 90
    move-result p1

    .line 91
    iput p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->touchDownY:F

    .line 92
    .line 93
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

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
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->scrollView:Landroid/widget/HorizontalScrollView;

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
    iput-boolean v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->horizontalClaimed:Z

    .line 112
    .line 113
    if-eqz v2, :cond_5

    .line 114
    .line 115
    invoke-direct {p0, v1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->requestNestedTouchChain(Z)V

    .line 116
    .line 117
    .line 118
    :cond_5
    :goto_0
    return-void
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

.method private final showContextMenu(Landroid/view/View;)Z
    .locals 4

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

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
    const/16 v3, 0xc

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

.method private static final showContextMenu$lambda$0(Lcom/swmansion/enriched/markdown/segments/MathContainerView;Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;)Ln13;
    .locals 4

    .line 1
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;->COPY:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 5
    .line 6
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 7
    .line 8
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyLabel()Ljava/lang/String;

    .line 9
    .line 10
    .line 11
    move-result-object v1

    .line 12
    new-instance v2, Llp1;

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-direct {v2, p1, p0, v3}, Llp1;-><init>(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V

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
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 24
    .line 25
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;->getCopyAsMarkdownLabel()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    new-instance v2, Llp1;

    .line 30
    .line 31
    const/4 v3, 0x1

    .line 32
    invoke-direct {v2, p1, p0, v3}, Llp1;-><init>(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;B)V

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

.method private static final showContextMenu$lambda$0$0(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;
    .locals 1

    .line 1
    const-string v0, "Math"

    .line 2
    .line 3
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->cachedLatex:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {v0, p1}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 6
    .line 7
    .line 8
    move-result-object p1

    .line 9
    invoke-virtual {p0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 10
    .line 11
    .line 12
    sget-object p0, Ln13;->a:Ln13;

    .line 13
    .line 14
    return-object p0
.end method

.method private static final showContextMenu$lambda$0$1(Landroid/content/ClipboardManager;Lcom/swmansion/enriched/markdown/segments/MathContainerView;)Ln13;
    .locals 2

    .line 1
    iget-object p1, p1, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->cachedLatex:Ljava/lang/String;

    .line 2
    .line 3
    new-instance v0, Ljava/lang/StringBuilder;

    .line 4
    .line 5
    const-string v1, "$$\n"

    .line 6
    .line 7
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 8
    .line 9
    .line 10
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string p1, "\n$$"

    .line 14
    .line 15
    invoke-virtual {v0, p1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object p1

    .line 22
    const-string v0, "Math"

    .line 23
    .line 24
    invoke-static {v0, p1}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 25
    .line 26
    .line 27
    move-result-object p1

    .line 28
    invoke-virtual {p0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V

    .line 29
    .line 30
    .line 31
    sget-object p0, Ln13;->a:Ln13;

    .line 32
    .line 33
    return-object p0
.end method

.method private final updateAccessibilityLabel()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->cachedLatex:Ljava/lang/String;

    .line 4
    .line 5
    invoke-static {v0, v1}, Lcom/swmansion/enriched/markdown/math/LatexSpeechKt;->mathLabel(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;Ljava/lang/String;)Ljava/lang/String;

    .line 6
    .line 7
    .line 8
    move-result-object v0

    .line 9
    invoke-virtual {p0, v0}, Landroid/view/View;->setContentDescription(Ljava/lang/CharSequence;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final applyLatex(Ljava/lang/String;)V
    .locals 8

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->cachedLatex:Ljava/lang/String;

    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    const/4 v1, 0x1

    .line 8
    :try_start_0
    sget-object v2, Lio/ratex/RaTeXEngine;->INSTANCE:Lio/ratex/RaTeXEngine;

    .line 9
    .line 10
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 11
    .line 12
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getColor()I

    .line 13
    .line 14
    .line 15
    move-result v3

    .line 16
    invoke-virtual {v2, p1, v1, v3}, Lio/ratex/RaTeXEngine;->parseBlocking(Ljava/lang/String;ZI)Lio/ratex/DisplayList;

    .line 17
    .line 18
    .line 19
    move-result-object v2

    .line 20
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 21
    .line 22
    new-instance v4, Lio/ratex/RaTeXRenderer;

    .line 23
    .line 24
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 25
    .line 26
    invoke-virtual {v5}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 27
    .line 28
    .line 29
    move-result v5

    .line 30
    new-instance v6, Lcf1;

    .line 31
    .line 32
    const/16 v7, 0x8

    .line 33
    .line 34
    invoke-direct {v6, v7}, Lcf1;-><init>(B)V

    .line 35
    .line 36
    .line 37
    invoke-direct {v4, v2, v5, v6}, Lio/ratex/RaTeXRenderer;-><init>(Lio/ratex/DisplayList;FLkotlin/jvm/functions/Function1;)V

    .line 38
    .line 39
    .line 40
    invoke-virtual {v3, v4}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setRenderer(Lio/ratex/RaTeXRenderer;)V

    .line 41
    .line 42
    .line 43
    iget-object v2, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 44
    .line 45
    invoke-virtual {v2, v0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setFallbackText(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 46
    .line 47
    .line 48
    goto :goto_0

    .line 49
    :catch_0
    move-exception v2

    .line 50
    const-string v3, "MathContainerView"

    .line 51
    .line 52
    const-string v4, "Failed to render LaTeX"

    .line 53
    .line 54
    invoke-static {v3, v4, v2}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 55
    .line 56
    .line 57
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 58
    .line 59
    invoke-virtual {v3, v0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setRenderer(Lio/ratex/RaTeXRenderer;)V

    .line 60
    .line 61
    .line 62
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 63
    .line 64
    const-string v3, "$$"

    .line 65
    .line 66
    invoke-static {v3, p1, v3}, Lc70;->l(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 67
    .line 68
    .line 69
    move-result-object v3

    .line 70
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setFallbackText(Ljava/lang/String;)V

    .line 71
    .line 72
    .line 73
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 74
    .line 75
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 76
    .line 77
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getColor()I

    .line 78
    .line 79
    .line 80
    move-result v3

    .line 81
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setFallbackColor(I)V

    .line 82
    .line 83
    .line 84
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 85
    .line 86
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 87
    .line 88
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getFontSize()F

    .line 89
    .line 90
    .line 91
    move-result v3

    .line 92
    invoke-virtual {v0, v3}, Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;->setFallbackFontSize(F)V

    .line 93
    .line 94
    .line 95
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 96
    .line 97
    if-eqz v0, :cond_0

    .line 98
    .line 99
    invoke-virtual {v2}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 100
    .line 101
    .line 102
    move-result-object v2

    .line 103
    invoke-interface {v0, p1, v2, v1}, Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;->report(Ljava/lang/String;Ljava/lang/String;Z)V

    .line 104
    .line 105
    .line 106
    :cond_0
    :goto_0
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 107
    .line 108
    invoke-virtual {p1}, Landroid/view/View;->requestLayout()V

    .line 109
    .line 110
    .line 111
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathView:Lcom/swmansion/enriched/markdown/segments/MathContainerView$RaTeXCanvasView;

    .line 112
    .line 113
    invoke-virtual {p1}, Landroid/view/View;->invalidate()V

    .line 114
    .line 115
    .line 116
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->updateAccessibilityLabel()V

    .line 117
    .line 118
    .line 119
    return-void
.end method

.method public dispatchTouchEvent(Landroid/view/MotionEvent;)Z
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->handleNestedHorizontalTouch(Landroid/view/MotionEvent;)V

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getDynamicProps()Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getOnLatexError()Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 2
    .line 3
    return-object p0
.end method

.method public getSegmentMarginBottom()I
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getMarginBottom()F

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
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->mathStyle:Lcom/swmansion/enriched/markdown/styles/MathStyle;

    .line 2
    .line 3
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/styles/MathStyle;->getMarginTop()F

    .line 4
    .line 5
    .line 6
    move-result p0

    .line 7
    float-to-int p0, p0

    .line 8
    return p0
.end method

.method public final setAccessibilityLabels(Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->accessibilityLabels:Lcom/swmansion/enriched/markdown/accessibility/AccessibilityLabels;

    .line 5
    .line 6
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->updateAccessibilityLabel()V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setDynamicProps(Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->dynamicProps:Lcom/swmansion/enriched/markdown/segments/DynamicBlockProps;

    .line 5
    .line 6
    return-void
.end method

.method public final setOnLatexError(Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/segments/MathContainerView;->onLatexError:Lcom/swmansion/enriched/markdown/math/LatexErrorReporter;

    .line 2
    .line 3
    return-void
.end method
