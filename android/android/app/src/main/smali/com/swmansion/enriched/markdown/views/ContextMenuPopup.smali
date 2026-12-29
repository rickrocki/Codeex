.class public final Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;,
        Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;,
        Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;
    }
.end annotation


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

.field private static activePopup:Landroid/widget/PopupWindow;

.field private static density:F


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 7
    .line 8
    const/high16 v0, 0x3f800000    # 1.0f

    .line 9
    .line 10
    sput v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->density:F

    .line 11
    .line 12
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

.method public static synthetic a(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->createMenuItemView$lambda$0$3(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;Landroid/view/View;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method public static final synthetic access$getDensity$p()F
    .locals 1

    .line 1
    sget v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->density:F

    .line 2
    .line 3
    return v0
.end method

.method public static final synthetic access$getDp(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;F)I
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    return p0
.end method

.method public static synthetic b()V
    .locals 0

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->show$lambda$2$0()V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final createDivider(Landroid/content/Context;)Landroid/view/View;
    .locals 3

    .line 1
    new-instance p0, Landroid/view/View;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Landroid/view/View;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    const p1, -0x1a1a16

    .line 7
    .line 8
    .line 9
    invoke-virtual {p0, p1}, Landroid/view/View;->setBackgroundColor(I)V

    .line 10
    .line 11
    .line 12
    new-instance p1, Landroid/widget/LinearLayout$LayoutParams;

    .line 13
    .line 14
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 15
    .line 16
    const/high16 v1, 0x3f800000    # 1.0f

    .line 17
    .line 18
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 19
    .line 20
    .line 21
    move-result v1

    .line 22
    const/4 v2, 0x1

    .line 23
    if-ge v1, v2, :cond_0

    .line 24
    .line 25
    move v1, v2

    .line 26
    :cond_0
    const/4 v2, -0x1

    .line 27
    invoke-direct {p1, v2, v1}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 28
    .line 29
    .line 30
    const/high16 v1, 0x41800000    # 16.0f

    .line 31
    .line 32
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 33
    .line 34
    .line 35
    move-result v2

    .line 36
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 37
    .line 38
    .line 39
    move-result v0

    .line 40
    const/4 v1, 0x0

    .line 41
    invoke-virtual {p1, v2, v1, v0, v1}, Landroid/view/ViewGroup$MarginLayoutParams;->setMargins(IIII)V

    .line 42
    .line 43
    .line 44
    invoke-virtual {p0, p1}, Landroid/view/View;->setLayoutParams(Landroid/view/ViewGroup$LayoutParams;)V

    .line 45
    .line 46
    .line 47
    return-object p0
.end method

.method private final createIconDrawable(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;)Landroid/graphics/drawable/Drawable;
    .locals 0

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$createIconDrawable$1;-><init>(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;)V

    .line 4
    .line 5
    .line 6
    return-object p0
.end method

.method private final createMenuItemView(Landroid/content/Context;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;)Landroid/widget/LinearLayout;
    .locals 8

    .line 1
    new-instance p0, Landroid/widget/LinearLayout;

    .line 2
    .line 3
    invoke-direct {p0, p1}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 4
    .line 5
    .line 6
    const/4 v0, 0x0

    .line 7
    invoke-virtual {p0, v0}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 8
    .line 9
    .line 10
    const/16 v1, 0x10

    .line 11
    .line 12
    invoke-virtual {p0, v1}, Landroid/widget/LinearLayout;->setGravity(I)V

    .line 13
    .line 14
    .line 15
    sget-object v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 16
    .line 17
    const/high16 v2, 0x41800000    # 16.0f

    .line 18
    .line 19
    invoke-direct {v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 20
    .line 21
    .line 22
    move-result v3

    .line 23
    invoke-direct {v1, v2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 24
    .line 25
    .line 26
    move-result v4

    .line 27
    invoke-virtual {p0, v3, v0, v4, v0}, Landroid/view/View;->setPadding(IIII)V

    .line 28
    .line 29
    .line 30
    const/high16 v3, 0x42400000    # 48.0f

    .line 31
    .line 32
    invoke-direct {v1, v3}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 33
    .line 34
    .line 35
    move-result v3

    .line 36
    invoke-virtual {p0, v3}, Landroid/view/View;->setMinimumHeight(I)V

    .line 37
    .line 38
    .line 39
    const/4 v3, 0x1

    .line 40
    invoke-virtual {p0, v3}, Landroid/view/View;->setClickable(Z)V

    .line 41
    .line 42
    .line 43
    invoke-virtual {p0, v3}, Landroid/view/View;->setFocusable(Z)V

    .line 44
    .line 45
    .line 46
    new-instance v4, Landroid/util/TypedValue;

    .line 47
    .line 48
    invoke-direct {v4}, Landroid/util/TypedValue;-><init>()V

    .line 49
    .line 50
    .line 51
    invoke-virtual {p1}, Landroid/content/Context;->getTheme()Landroid/content/res/Resources$Theme;

    .line 52
    .line 53
    .line 54
    move-result-object v5

    .line 55
    const v6, 0x101030e

    .line 56
    .line 57
    .line 58
    invoke-virtual {v5, v6, v4, v3}, Landroid/content/res/Resources$Theme;->resolveAttribute(ILandroid/util/TypedValue;Z)Z

    .line 59
    .line 60
    .line 61
    iget v4, v4, Landroid/util/TypedValue;->resourceId:I

    .line 62
    .line 63
    invoke-virtual {p1, v4}, Landroid/content/Context;->getDrawable(I)Landroid/graphics/drawable/Drawable;

    .line 64
    .line 65
    .line 66
    move-result-object v4

    .line 67
    invoke-virtual {p0, v4}, Landroid/view/View;->setForeground(Landroid/graphics/drawable/Drawable;)V

    .line 68
    .line 69
    .line 70
    new-instance v4, Landroid/widget/ImageView;

    .line 71
    .line 72
    invoke-direct {v4, p1}, Landroid/widget/ImageView;-><init>(Landroid/content/Context;)V

    .line 73
    .line 74
    .line 75
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->getIcon()Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;

    .line 76
    .line 77
    .line 78
    move-result-object v5

    .line 79
    invoke-direct {v1, v5}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->createIconDrawable(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Icon;)Landroid/graphics/drawable/Drawable;

    .line 80
    .line 81
    .line 82
    move-result-object v5

    .line 83
    invoke-virtual {v4, v5}, Landroid/widget/ImageView;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 84
    .line 85
    .line 86
    const v5, -0xcccccd

    .line 87
    .line 88
    .line 89
    invoke-virtual {v4, v5}, Landroid/widget/ImageView;->setColorFilter(I)V

    .line 90
    .line 91
    .line 92
    new-instance v5, Landroid/widget/LinearLayout$LayoutParams;

    .line 93
    .line 94
    const/high16 v6, 0x41a00000    # 20.0f

    .line 95
    .line 96
    invoke-direct {v1, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 97
    .line 98
    .line 99
    move-result v7

    .line 100
    invoke-direct {v1, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 101
    .line 102
    .line 103
    move-result v6

    .line 104
    invoke-direct {v5, v7, v6}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 105
    .line 106
    .line 107
    invoke-virtual {p0, v4, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 108
    .line 109
    .line 110
    new-instance v4, Landroid/widget/TextView;

    .line 111
    .line 112
    invoke-direct {v4, p1}, Landroid/widget/TextView;-><init>(Landroid/content/Context;)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->getLabel()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p1

    .line 119
    invoke-virtual {v4, p1}, Landroid/widget/TextView;->setText(Ljava/lang/CharSequence;)V

    .line 120
    .line 121
    .line 122
    invoke-virtual {v4, v2}, Landroid/widget/TextView;->setTextSize(F)V

    .line 123
    .line 124
    .line 125
    const p1, -0xe3e3e2

    .line 126
    .line 127
    .line 128
    invoke-virtual {v4, p1}, Landroid/widget/TextView;->setTextColor(I)V

    .line 129
    .line 130
    .line 131
    const-string p1, "sans-serif-medium"

    .line 132
    .line 133
    invoke-static {p1, v0}, Landroid/graphics/Typeface;->create(Ljava/lang/String;I)Landroid/graphics/Typeface;

    .line 134
    .line 135
    .line 136
    move-result-object p1

    .line 137
    invoke-virtual {v4, p1}, Landroid/widget/TextView;->setTypeface(Landroid/graphics/Typeface;)V

    .line 138
    .line 139
    .line 140
    new-instance p1, Landroid/widget/LinearLayout$LayoutParams;

    .line 141
    .line 142
    const/4 v0, -0x2

    .line 143
    invoke-direct {p1, v0, v0}, Landroid/widget/LinearLayout$LayoutParams;-><init>(II)V

    .line 144
    .line 145
    .line 146
    const/high16 v0, 0x41400000    # 12.0f

    .line 147
    .line 148
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 149
    .line 150
    .line 151
    move-result v0

    .line 152
    invoke-virtual {p1, v0}, Landroid/view/ViewGroup$MarginLayoutParams;->setMarginStart(I)V

    .line 153
    .line 154
    .line 155
    invoke-virtual {p0, v4, p1}, Landroid/view/ViewGroup;->addView(Landroid/view/View;Landroid/view/ViewGroup$LayoutParams;)V

    .line 156
    .line 157
    .line 158
    new-instance p1, Lyz;

    .line 159
    .line 160
    invoke-direct {p1, p2, v3}, Lyz;-><init>(Ljava/lang/Object;B)V

    .line 161
    .line 162
    .line 163
    invoke-virtual {p0, p1}, Landroid/view/View;->setOnClickListener(Landroid/view/View$OnClickListener;)V

    .line 164
    .line 165
    .line 166
    return-object p0
.end method

.method private static final createMenuItemView$lambda$0$3(Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;Landroid/view/View;)V
    .locals 0

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;->getOnClick()Lsy0;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 6
    .line 7
    .line 8
    sget-object p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 9
    .line 10
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->dismiss()V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method private final getDp(F)I
    .locals 0

    .line 1
    sget p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->density:F

    .line 2
    .line 3
    mul-float/2addr p1, p0

    .line 4
    invoke-static {p1}, Lhj3;->b(F)I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    return p0
.end method

.method private static final show$lambda$2$0()V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    sput-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->activePopup:Landroid/widget/PopupWindow;

    .line 3
    .line 4
    return-void
.end method


# virtual methods
.method public final dismiss()V
    .locals 0

    .line 1
    sget-object p0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->activePopup:Landroid/widget/PopupWindow;

    .line 2
    .line 3
    if-eqz p0, :cond_0

    .line 4
    .line 5
    invoke-virtual {p0}, Landroid/widget/PopupWindow;->dismiss()V

    .line 6
    .line 7
    .line 8
    :cond_0
    return-void
.end method

.method public final popupPosition$com_dsh_mobile_react_native_enriched_markdown_release(IIIIII)Li12;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(IIIIII)",
            "Li12;"
        }
    .end annotation

    .line 1
    div-int/lit8 p0, p3, 0x2

    .line 2
    .line 3
    sub-int/2addr p1, p0

    .line 4
    sub-int/2addr p5, p3

    .line 5
    sub-int/2addr p5, p6

    .line 6
    if-le p1, p5, :cond_0

    .line 7
    .line 8
    move p1, p5

    .line 9
    :cond_0
    if-ge p1, p6, :cond_1

    .line 10
    .line 11
    move p1, p6

    .line 12
    :cond_1
    sub-int/2addr p2, p4

    .line 13
    sub-int/2addr p2, p6

    .line 14
    if-lt p2, p6, :cond_2

    .line 15
    .line 16
    move p6, p2

    .line 17
    :cond_2
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-static {p6}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    new-instance p2, Li12;

    .line 26
    .line 27
    invoke-direct {p2, p0, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 28
    .line 29
    .line 30
    return-object p2
.end method

.method public final show(Landroid/view/View;Landroid/view/View;Lkotlin/jvm/functions/Function1;)V
    .locals 16
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/view/View;",
            "Landroid/view/View;",
            "Lkotlin/jvm/functions/Function1;",
            ")V"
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
    invoke-virtual/range {p3 .. p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    sget-object v0, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->activePopup:Landroid/widget/PopupWindow;

    .line 11
    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    invoke-virtual {v0}, Landroid/widget/PopupWindow;->dismiss()V

    .line 15
    .line 16
    .line 17
    :cond_0
    invoke-virtual/range {p1 .. p1}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 22
    .line 23
    .line 24
    move-result-object v1

    .line 25
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    iget v1, v1, Landroid/util/DisplayMetrics;->density:F

    .line 30
    .line 31
    sput v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->density:F

    .line 32
    .line 33
    new-instance v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;

    .line 34
    .line 35
    invoke-direct {v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;-><init>()V

    .line 36
    .line 37
    .line 38
    move-object/from16 v2, p3

    .line 39
    .line 40
    invoke-interface {v2, v1}, Lkotlin/jvm/functions/Function1;->invoke(Ljava/lang/Object;)Ljava/lang/Object;

    .line 41
    .line 42
    .line 43
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->getItems$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/List;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-interface {v2}, Ljava/util/List;->isEmpty()Z

    .line 48
    .line 49
    .line 50
    move-result v2

    .line 51
    if-eqz v2, :cond_1

    .line 52
    .line 53
    return-void

    .line 54
    :cond_1
    new-instance v2, Landroid/widget/LinearLayout;

    .line 55
    .line 56
    invoke-direct {v2, v0}, Landroid/widget/LinearLayout;-><init>(Landroid/content/Context;)V

    .line 57
    .line 58
    .line 59
    const/4 v3, 0x1

    .line 60
    invoke-virtual {v2, v3}, Landroid/widget/LinearLayout;->setOrientation(I)V

    .line 61
    .line 62
    .line 63
    sget-object v4, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 64
    .line 65
    const/high16 v5, 0x41400000    # 12.0f

    .line 66
    .line 67
    invoke-direct {v4, v5}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 68
    .line 69
    .line 70
    move-result v6

    .line 71
    int-to-float v6, v6

    .line 72
    invoke-virtual {v2, v6}, Landroid/view/View;->setElevation(F)V

    .line 73
    .line 74
    .line 75
    const/high16 v6, 0x40800000    # 4.0f

    .line 76
    .line 77
    invoke-direct {v4, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 78
    .line 79
    .line 80
    move-result v7

    .line 81
    invoke-direct {v4, v5}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 82
    .line 83
    .line 84
    move-result v8

    .line 85
    invoke-direct {v4, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 86
    .line 87
    .line 88
    move-result v6

    .line 89
    invoke-direct {v4, v5}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    invoke-virtual {v2, v7, v8, v6, v5}, Landroid/view/View;->setPadding(IIII)V

    .line 94
    .line 95
    .line 96
    new-instance v5, Landroid/graphics/drawable/GradientDrawable;

    .line 97
    .line 98
    invoke-direct {v5}, Landroid/graphics/drawable/GradientDrawable;-><init>()V

    .line 99
    .line 100
    .line 101
    const/4 v6, -0x1

    .line 102
    invoke-virtual {v5, v6}, Landroid/graphics/drawable/GradientDrawable;->setColor(I)V

    .line 103
    .line 104
    .line 105
    const/high16 v6, 0x41600000    # 14.0f

    .line 106
    .line 107
    invoke-direct {v4, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 108
    .line 109
    .line 110
    move-result v4

    .line 111
    int-to-float v4, v4

    .line 112
    invoke-virtual {v5, v4}, Landroid/graphics/drawable/GradientDrawable;->setCornerRadius(F)V

    .line 113
    .line 114
    .line 115
    invoke-virtual {v2, v5}, Landroid/view/View;->setBackground(Landroid/graphics/drawable/Drawable;)V

    .line 116
    .line 117
    .line 118
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$Builder;->getItems$com_dsh_mobile_react_native_enriched_markdown_release()Ljava/util/List;

    .line 119
    .line 120
    .line 121
    move-result-object v1

    .line 122
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 123
    .line 124
    .line 125
    move-result-object v1

    .line 126
    const/4 v4, 0x0

    .line 127
    move v5, v4

    .line 128
    :goto_0
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 129
    .line 130
    .line 131
    move-result v6

    .line 132
    if-eqz v6, :cond_4

    .line 133
    .line 134
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 135
    .line 136
    .line 137
    move-result-object v6

    .line 138
    add-int/lit8 v7, v5, 0x1

    .line 139
    .line 140
    if-ltz v5, :cond_3

    .line 141
    .line 142
    check-cast v6, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;

    .line 143
    .line 144
    if-lez v5, :cond_2

    .line 145
    .line 146
    sget-object v5, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 147
    .line 148
    invoke-direct {v5, v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->createDivider(Landroid/content/Context;)Landroid/view/View;

    .line 149
    .line 150
    .line 151
    move-result-object v5

    .line 152
    invoke-virtual {v2, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 153
    .line 154
    .line 155
    :cond_2
    sget-object v5, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 156
    .line 157
    invoke-direct {v5, v0, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->createMenuItemView(Landroid/content/Context;Lcom/swmansion/enriched/markdown/views/ContextMenuPopup$MenuItem;)Landroid/widget/LinearLayout;

    .line 158
    .line 159
    .line 160
    move-result-object v5

    .line 161
    invoke-virtual {v2, v5}, Landroid/view/ViewGroup;->addView(Landroid/view/View;)V

    .line 162
    .line 163
    .line 164
    move v5, v7

    .line 165
    goto :goto_0

    .line 166
    :cond_3
    invoke-static {}, Lq20;->l()V

    .line 167
    .line 168
    .line 169
    const/4 v0, 0x0

    .line 170
    throw v0

    .line 171
    :cond_4
    new-instance v1, Landroid/widget/PopupWindow;

    .line 172
    .line 173
    const/4 v5, -0x2

    .line 174
    invoke-direct {v1, v2, v5, v5, v3}, Landroid/widget/PopupWindow;-><init>(Landroid/view/View;IIZ)V

    .line 175
    .line 176
    .line 177
    sget-object v5, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->INSTANCE:Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;

    .line 178
    .line 179
    const/high16 v6, 0x41c00000    # 24.0f

    .line 180
    .line 181
    invoke-direct {v5, v6}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 182
    .line 183
    .line 184
    move-result v5

    .line 185
    int-to-float v5, v5

    .line 186
    invoke-virtual {v1, v5}, Landroid/widget/PopupWindow;->setElevation(F)V

    .line 187
    .line 188
    .line 189
    invoke-virtual {v1, v3}, Landroid/widget/PopupWindow;->setOutsideTouchable(Z)V

    .line 190
    .line 191
    .line 192
    new-instance v5, Landroid/graphics/drawable/ColorDrawable;

    .line 193
    .line 194
    invoke-direct {v5, v4}, Landroid/graphics/drawable/ColorDrawable;-><init>(I)V

    .line 195
    .line 196
    .line 197
    invoke-virtual {v1, v5}, Landroid/widget/PopupWindow;->setBackgroundDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 198
    .line 199
    .line 200
    new-instance v5, Lm60;

    .line 201
    .line 202
    invoke-direct {v5}, Ljava/lang/Object;-><init>()V

    .line 203
    .line 204
    .line 205
    invoke-virtual {v1, v5}, Landroid/widget/PopupWindow;->setOnDismissListener(Landroid/widget/PopupWindow$OnDismissListener;)V

    .line 206
    .line 207
    .line 208
    invoke-virtual {v2, v4, v4}, Landroid/view/View;->measure(II)V

    .line 209
    .line 210
    .line 211
    const/4 v5, 0x2

    .line 212
    new-array v6, v5, [I

    .line 213
    .line 214
    move-object/from16 v7, p1

    .line 215
    .line 216
    invoke-virtual {v7, v6}, Landroid/view/View;->getLocationOnScreen([I)V

    .line 217
    .line 218
    .line 219
    aget v8, v6, v4

    .line 220
    .line 221
    invoke-virtual {v7}, Landroid/view/View;->getWidth()I

    .line 222
    .line 223
    .line 224
    move-result v7

    .line 225
    div-int/2addr v7, v5

    .line 226
    add-int v10, v7, v8

    .line 227
    .line 228
    aget v11, v6, v3

    .line 229
    .line 230
    invoke-virtual {v0}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 231
    .line 232
    .line 233
    move-result-object v0

    .line 234
    invoke-virtual {v0}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 235
    .line 236
    .line 237
    move-result-object v0

    .line 238
    iget v14, v0, Landroid/util/DisplayMetrics;->widthPixels:I

    .line 239
    .line 240
    const/high16 v0, 0x41000000    # 8.0f

    .line 241
    .line 242
    move-object/from16 v9, p0

    .line 243
    .line 244
    invoke-direct {v9, v0}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->getDp(F)I

    .line 245
    .line 246
    .line 247
    move-result v15

    .line 248
    invoke-virtual {v2}, Landroid/view/View;->getMeasuredWidth()I

    .line 249
    .line 250
    .line 251
    move-result v12

    .line 252
    invoke-virtual {v2}, Landroid/view/View;->getMeasuredHeight()I

    .line 253
    .line 254
    .line 255
    move-result v13

    .line 256
    invoke-virtual/range {v9 .. v15}, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->popupPosition$com_dsh_mobile_react_native_enriched_markdown_release(IIIIII)Li12;

    .line 257
    .line 258
    .line 259
    move-result-object v0

    .line 260
    iget-object v2, v0, Li12;->W:Ljava/lang/Object;

    .line 261
    .line 262
    check-cast v2, Ljava/lang/Number;

    .line 263
    .line 264
    invoke-virtual {v2}, Ljava/lang/Number;->intValue()I

    .line 265
    .line 266
    .line 267
    move-result v2

    .line 268
    iget-object v0, v0, Li12;->X:Ljava/lang/Object;

    .line 269
    .line 270
    check-cast v0, Ljava/lang/Number;

    .line 271
    .line 272
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 273
    .line 274
    .line 275
    move-result v0

    .line 276
    sput-object v1, Lcom/swmansion/enriched/markdown/views/ContextMenuPopup;->activePopup:Landroid/widget/PopupWindow;

    .line 277
    .line 278
    move-object/from16 v3, p2

    .line 279
    .line 280
    invoke-virtual {v1, v3, v4, v2, v0}, Landroid/widget/PopupWindow;->showAtLocation(Landroid/view/View;III)V

    .line 281
    .line 282
    .line 283
    return-void
.end method
