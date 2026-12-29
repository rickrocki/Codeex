.class public final Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$WhenMappings;
    }
.end annotation


# static fields
.field private static final MENU_ITEM_COPY_IMAGE_URL:I = 0x3e9

.field private static final MENU_ITEM_COPY_MARKDOWN:I = 0x3e8

.field private static final MENU_ITEM_CUSTOM_BASE:I = 0x7d0

.field private static final MENU_ITEM_CUSTOM_GROUP:I = 0x7d1

.field private static final TAG:Ljava/lang/String; = "SelectionActionMode"


# direct methods
.method public static synthetic a(IILjava/lang/String;Ljava/lang/String;)Ln13;
    .locals 0

    .line 1
    invoke-static {p2, p3, p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback$lambda$2(Ljava/lang/String;Ljava/lang/String;II)Ln13;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$getImageUrlsInSelection(Landroid/widget/TextView;)Ljava/util/List;
    .locals 0

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->getImageUrlsInSelection(Landroid/widget/TextView;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static final synthetic access$imageUrlsTitle(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;I)Ljava/lang/String;
    .locals 0

    .line 1
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->imageUrlsTitle(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;I)Ljava/lang/String;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method public static synthetic b()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback$lambda$1()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method public static synthetic c()Ljava/util/List;
    .locals 1

    .line 1
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback$lambda$0()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    return-object v0
.end method

.method private static final copyImageUrlsToClipboard(Landroid/widget/TextView;)Ljava/lang/String;
    .locals 6

    .line 1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->getImageUrlsInSelection(Landroid/widget/TextView;)Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/List;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-nez v1, :cond_0

    .line 10
    .line 11
    const/4 v4, 0x0

    .line 12
    const/16 v5, 0x3e

    .line 13
    .line 14
    const-string v1, "\n"

    .line 15
    .line 16
    const/4 v2, 0x0

    .line 17
    const/4 v3, 0x0

    .line 18
    invoke-static/range {v0 .. v5}, Lp20;->F(Ljava/lang/Iterable;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Lkotlin/jvm/functions/Function1;I)Ljava/lang/String;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    const-string v1, "Image URLs"

    .line 23
    .line 24
    invoke-static {v1, v0}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-static {p0, v1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->writeClip(Landroid/widget/TextView;Landroid/content/ClipData;)Z

    .line 32
    .line 33
    .line 34
    move-result p0

    .line 35
    if-eqz p0, :cond_0

    .line 36
    .line 37
    return-object v0

    .line 38
    :cond_0
    const/4 p0, 0x0

    .line 39
    return-object p0
.end method

.method private static final copyMarkdownToClipboard(Landroid/widget/TextView;)Ljava/lang/String;
    .locals 3

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;

    .line 2
    .line 3
    invoke-virtual {v0, p0}, Lcom/swmansion/enriched/markdown/utils/text/conversion/MarkdownExtractor;->getMarkdownForSelection(Landroid/widget/TextView;)Ljava/lang/String;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    const/4 v1, 0x0

    .line 8
    if-nez v0, :cond_0

    .line 9
    .line 10
    return-object v1

    .line 11
    :cond_0
    const-string v2, "Markdown"

    .line 12
    .line 13
    invoke-static {v2, v0}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 14
    .line 15
    .line 16
    move-result-object v2

    .line 17
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    invoke-static {p0, v2}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->writeClip(Landroid/widget/TextView;Landroid/content/ClipData;)Z

    .line 21
    .line 22
    .line 23
    move-result p0

    .line 24
    if-eqz p0, :cond_1

    .line 25
    .line 26
    return-object v0

    .line 27
    :cond_1
    return-object v1
.end method

.method public static final copySelection(Landroid/widget/TextView;Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;Lhz0;)Z
    .locals 5
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/TextView;",
            "Lcom/swmansion/enriched/markdown/utils/text/view/SelectionCopyFormat;",
            "Lhz0;",
            ")Z"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 8
    .line 9
    .line 10
    move-result v0

    .line 11
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 12
    .line 13
    .line 14
    move-result v1

    .line 15
    invoke-static {v0, v1}, Ljava/lang/Math;->min(II)I

    .line 16
    .line 17
    .line 18
    move-result v0

    .line 19
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 20
    .line 21
    .line 22
    move-result v1

    .line 23
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 24
    .line 25
    .line 26
    move-result v2

    .line 27
    invoke-static {v1, v2}, Ljava/lang/Math;->max(II)I

    .line 28
    .line 29
    .line 30
    move-result v1

    .line 31
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$WhenMappings;->$EnumSwitchMapping$0:[I

    .line 32
    .line 33
    invoke-virtual {p1}, Ljava/lang/Enum;->ordinal()I

    .line 34
    .line 35
    .line 36
    move-result v3

    .line 37
    aget v2, v2, v3

    .line 38
    .line 39
    const/4 v3, 0x1

    .line 40
    if-eq v2, v3, :cond_2

    .line 41
    .line 42
    const/4 v4, 0x2

    .line 43
    if-eq v2, v4, :cond_1

    .line 44
    .line 45
    const/4 v4, 0x3

    .line 46
    if-ne v2, v4, :cond_0

    .line 47
    .line 48
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->copyImageUrlsToClipboard(Landroid/widget/TextView;)Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    goto :goto_0

    .line 53
    :cond_0
    invoke-static {p1}, Loy3;->c(Ljava/lang/Object;)V

    .line 54
    .line 55
    .line 56
    const/4 p0, 0x0

    .line 57
    throw p0

    .line 58
    :cond_1
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->copyMarkdownToClipboard(Landroid/widget/TextView;)Ljava/lang/String;

    .line 59
    .line 60
    .line 61
    move-result-object p0

    .line 62
    goto :goto_0

    .line 63
    :cond_2
    invoke-static {p0, v0, v1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->copyWithHTML(Landroid/widget/TextView;II)Ljava/lang/String;

    .line 64
    .line 65
    .line 66
    move-result-object p0

    .line 67
    :goto_0
    if-nez p0, :cond_3

    .line 68
    .line 69
    const/4 p0, 0x0

    .line 70
    return p0

    .line 71
    :cond_3
    if-eqz p2, :cond_4

    .line 72
    .line 73
    invoke-static {v0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 78
    .line 79
    .line 80
    move-result-object v1

    .line 81
    invoke-interface {p2, p0, p1, v0, v1}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 82
    .line 83
    .line 84
    :cond_4
    return v3
.end method

.method private static final copyWithHTML(Landroid/widget/TextView;II)Ljava/lang/String;
    .locals 8

    .line 1
    const/4 v0, 0x0

    .line 2
    if-ltz p1, :cond_6

    .line 3
    .line 4
    if-ge p1, p2, :cond_6

    .line 5
    .line 6
    invoke-virtual {p0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 7
    .line 8
    .line 9
    move-result-object v1

    .line 10
    instance-of v2, v1, Landroid/text/Spannable;

    .line 11
    .line 12
    if-eqz v2, :cond_0

    .line 13
    .line 14
    check-cast v1, Landroid/text/Spannable;

    .line 15
    .line 16
    goto :goto_0

    .line 17
    :cond_0
    move-object v1, v0

    .line 18
    :goto_0
    if-nez v1, :cond_1

    .line 19
    .line 20
    return-object v0

    .line 21
    :cond_1
    invoke-interface {v1, p1, p2}, Ljava/lang/CharSequence;->subSequence(II)Ljava/lang/CharSequence;

    .line 22
    .line 23
    .line 24
    move-result-object p1

    .line 25
    invoke-virtual {p1}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p2

    .line 29
    instance-of v1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 30
    .line 31
    if-eqz v1, :cond_2

    .line 32
    .line 33
    move-object v1, p0

    .line 34
    check-cast v1, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 35
    .line 36
    goto :goto_1

    .line 37
    :cond_2
    move-object v1, v0

    .line 38
    :goto_1
    if-eqz v1, :cond_3

    .line 39
    .line 40
    invoke-virtual {v1}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->getMarkdownStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 41
    .line 42
    .line 43
    move-result-object v1

    .line 44
    if-eqz v1, :cond_3

    .line 45
    .line 46
    :goto_2
    move-object v4, v1

    .line 47
    goto :goto_3

    .line 48
    :cond_3
    invoke-static {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->findParentMarkdownStyle(Landroid/widget/TextView;)Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 49
    .line 50
    .line 51
    move-result-object v1

    .line 52
    goto :goto_2

    .line 53
    :goto_3
    if-eqz v4, :cond_4

    .line 54
    .line 55
    instance-of v1, p1, Landroid/text/Spannable;

    .line 56
    .line 57
    if-eqz v1, :cond_4

    .line 58
    .line 59
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 60
    .line 61
    .line 62
    move-result-object v1

    .line 63
    invoke-virtual {v1}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 64
    .line 65
    .line 66
    move-result-object v1

    .line 67
    invoke-virtual {v1}, Landroid/content/res/Resources;->getDisplayMetrics()Landroid/util/DisplayMetrics;

    .line 68
    .line 69
    .line 70
    move-result-object v1

    .line 71
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 72
    .line 73
    .line 74
    move-result-object v2

    .line 75
    invoke-virtual {v2}, Landroid/content/Context;->getResources()Landroid/content/res/Resources;

    .line 76
    .line 77
    .line 78
    move-result-object v2

    .line 79
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 80
    .line 81
    .line 82
    invoke-static {v2}, Lcom/swmansion/enriched/markdown/utils/common/layout/RTLUtilsKt;->isLayoutRTL(Landroid/content/res/Resources;)Z

    .line 83
    .line 84
    .line 85
    move-result v7

    .line 86
    sget-object v2, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;

    .line 87
    .line 88
    move-object v3, p1

    .line 89
    check-cast v3, Landroid/text/Spannable;

    .line 90
    .line 91
    iget v5, v1, Landroid/util/DisplayMetrics;->scaledDensity:F

    .line 92
    .line 93
    iget v6, v1, Landroid/util/DisplayMetrics;->density:F

    .line 94
    .line 95
    invoke-virtual/range {v2 .. v7}, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;->generateHTML(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/styles/StyleConfig;FFZ)Ljava/lang/String;

    .line 96
    .line 97
    .line 98
    move-result-object p1

    .line 99
    const-string v1, "EnrichedMarkdown"

    .line 100
    .line 101
    invoke-static {v1, p2, p1}, Landroid/content/ClipData;->newHtmlText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;Ljava/lang/String;)Landroid/content/ClipData;

    .line 102
    .line 103
    .line 104
    move-result-object p1

    .line 105
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 106
    .line 107
    .line 108
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->writeClip(Landroid/widget/TextView;Landroid/content/ClipData;)Z

    .line 109
    .line 110
    .line 111
    move-result p1

    .line 112
    if-nez p1, :cond_5

    .line 113
    .line 114
    :cond_4
    const-string p1, "Text"

    .line 115
    .line 116
    invoke-static {p1, p2}, Landroid/content/ClipData;->newPlainText(Ljava/lang/CharSequence;Ljava/lang/CharSequence;)Landroid/content/ClipData;

    .line 117
    .line 118
    .line 119
    move-result-object p1

    .line 120
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 121
    .line 122
    .line 123
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->writeClip(Landroid/widget/TextView;Landroid/content/ClipData;)Z

    .line 124
    .line 125
    .line 126
    move-result p0

    .line 127
    if-eqz p0, :cond_6

    .line 128
    .line 129
    :cond_5
    return-object p2

    .line 130
    :cond_6
    return-object v0
.end method

.method public static final createSelectionActionModeCallback(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)Landroid/view/ActionMode$Callback;
    .locals 6
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/TextView;",
            "Lsy0;",
            "Lsy0;",
            "Lhz0;",
            "Lhz0;",
            ")",
            "Landroid/view/ActionMode$Callback;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;

    .line 14
    .line 15
    move-object v1, p0

    .line 16
    move-object v3, p1

    .line 17
    move-object v2, p2

    .line 18
    move-object v5, p3

    .line 19
    move-object v4, p4

    .line 20
    invoke-direct/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt$createSelectionActionModeCallback$4;-><init>(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)V

    .line 21
    .line 22
    .line 23
    return-object v0
.end method

.method public static synthetic createSelectionActionModeCallback$default(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;ILjava/lang/Object;)Landroid/view/ActionMode$Callback;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x2

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    new-instance p1, Lji1;

    .line 6
    .line 7
    const/16 p6, 0xd

    .line 8
    .line 9
    invoke-direct {p1, p6}, Lji1;-><init>(B)V

    .line 10
    .line 11
    .line 12
    :cond_0
    and-int/lit8 p6, p5, 0x4

    .line 13
    .line 14
    if-eqz p6, :cond_1

    .line 15
    .line 16
    new-instance p2, Lji1;

    .line 17
    .line 18
    const/16 p6, 0xe

    .line 19
    .line 20
    invoke-direct {p2, p6}, Lji1;-><init>(B)V

    .line 21
    .line 22
    .line 23
    :cond_1
    and-int/lit8 p6, p5, 0x8

    .line 24
    .line 25
    if-eqz p6, :cond_2

    .line 26
    .line 27
    new-instance p3, Lmj2;

    .line 28
    .line 29
    invoke-direct {p3}, Ljava/lang/Object;-><init>()V

    .line 30
    .line 31
    .line 32
    :cond_2
    and-int/lit8 p5, p5, 0x10

    .line 33
    .line 34
    if-eqz p5, :cond_3

    .line 35
    .line 36
    const/4 p4, 0x0

    .line 37
    :cond_3
    invoke-static {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionActionModeKt;->createSelectionActionModeCallback(Landroid/widget/TextView;Lsy0;Lsy0;Lhz0;Lhz0;)Landroid/view/ActionMode$Callback;

    .line 38
    .line 39
    .line 40
    move-result-object p0

    .line 41
    return-object p0
.end method

.method private static final createSelectionActionModeCallback$lambda$0()Ljava/util/List;
    .locals 1

    .line 1
    sget-object v0, Lvk0;->W:Lvk0;

    .line 2
    .line 3
    return-object v0
.end method

.method private static final createSelectionActionModeCallback$lambda$1()Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;
    .locals 10

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;

    .line 2
    .line 3
    const/16 v8, 0x7f

    .line 4
    .line 5
    const/4 v9, 0x0

    .line 6
    const/4 v1, 0x0

    .line 7
    const/4 v2, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    const/4 v4, 0x0

    .line 10
    const/4 v5, 0x0

    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v7, 0x0

    .line 13
    invoke-direct/range {v0 .. v9}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;-><init>(ZZLjava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;Ljava/util/List;ILkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 14
    .line 15
    .line 16
    return-object v0
.end method

.method private static final createSelectionActionModeCallback$lambda$2(Ljava/lang/String;Ljava/lang/String;II)Ln13;
    .locals 0

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    sget-object p0, Ln13;->a:Ln13;

    .line 8
    .line 9
    return-object p0
.end method

.method private static final findParentMarkdownStyle(Landroid/widget/TextView;)Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getParent()Landroid/view/ViewParent;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    :goto_0
    if-eqz p0, :cond_1

    .line 6
    .line 7
    instance-of v0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 8
    .line 9
    if-eqz v0, :cond_0

    .line 10
    .line 11
    check-cast p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;

    .line 12
    .line 13
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/EnrichedMarkdown;->getMarkdownStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :cond_0
    invoke-interface {p0}, Landroid/view/ViewParent;->getParent()Landroid/view/ViewParent;

    .line 19
    .line 20
    .line 21
    move-result-object p0

    .line 22
    goto :goto_0

    .line 23
    :cond_1
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method private static final getImageUrlsInSelection(Landroid/widget/TextView;)Ljava/util/List;
    .locals 7
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/widget/TextView;",
            ")",
            "Ljava/util/List<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionStart()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    invoke-virtual {p0}, Landroid/widget/TextView;->getSelectionEnd()I

    .line 6
    .line 7
    .line 8
    move-result v1

    .line 9
    if-ltz v0, :cond_6

    .line 10
    .line 11
    if-ltz v1, :cond_6

    .line 12
    .line 13
    if-ge v0, v1, :cond_6

    .line 14
    .line 15
    invoke-virtual {p0}, Landroid/widget/TextView;->getText()Ljava/lang/CharSequence;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    instance-of v2, p0, Landroid/text/Spannable;

    .line 20
    .line 21
    if-eqz v2, :cond_0

    .line 22
    .line 23
    check-cast p0, Landroid/text/Spannable;

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_0
    const/4 p0, 0x0

    .line 27
    :goto_0
    if-eqz p0, :cond_6

    .line 28
    .line 29
    const-class v2, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 30
    .line 31
    invoke-interface {p0, v0, v1, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 36
    .line 37
    .line 38
    new-instance v0, Ljava/util/ArrayList;

    .line 39
    .line 40
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 41
    .line 42
    .line 43
    array-length v1, p0

    .line 44
    const/4 v2, 0x0

    .line 45
    move v3, v2

    .line 46
    :goto_1
    if-ge v3, v1, :cond_2

    .line 47
    .line 48
    aget-object v4, p0, v3

    .line 49
    .line 50
    check-cast v4, Lcom/swmansion/enriched/markdown/spans/ImageSpan;

    .line 51
    .line 52
    invoke-virtual {v4}, Lcom/swmansion/enriched/markdown/spans/ImageSpan;->getImageUrl()Ljava/lang/String;

    .line 53
    .line 54
    .line 55
    move-result-object v4

    .line 56
    if-eqz v4, :cond_1

    .line 57
    .line 58
    invoke-virtual {v0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 59
    .line 60
    .line 61
    :cond_1
    add-int/lit8 v3, v3, 0x1

    .line 62
    .line 63
    goto :goto_1

    .line 64
    :cond_2
    new-instance p0, Ljava/util/ArrayList;

    .line 65
    .line 66
    invoke-direct {p0}, Ljava/util/ArrayList;-><init>()V

    .line 67
    .line 68
    .line 69
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 70
    .line 71
    .line 72
    move-result v1

    .line 73
    move v3, v2

    .line 74
    :cond_3
    :goto_2
    if-ge v3, v1, :cond_5

    .line 75
    .line 76
    invoke-virtual {v0, v3}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v4

    .line 80
    add-int/lit8 v3, v3, 0x1

    .line 81
    .line 82
    move-object v5, v4

    .line 83
    check-cast v5, Ljava/lang/String;

    .line 84
    .line 85
    const-string v6, "http://"

    .line 86
    .line 87
    invoke-static {v5, v6, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 88
    .line 89
    .line 90
    move-result v6

    .line 91
    if-nez v6, :cond_4

    .line 92
    .line 93
    const-string v6, "https://"

    .line 94
    .line 95
    invoke-static {v5, v6, v2}, Lzq2;->o(Ljava/lang/String;Ljava/lang/String;Z)Z

    .line 96
    .line 97
    .line 98
    move-result v5

    .line 99
    if-eqz v5, :cond_3

    .line 100
    .line 101
    :cond_4
    invoke-virtual {p0, v4}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 102
    .line 103
    .line 104
    goto :goto_2

    .line 105
    :cond_5
    return-object p0

    .line 106
    :cond_6
    sget-object p0, Lvk0;->W:Lvk0;

    .line 107
    .line 108
    return-object p0
.end method

.method private static final imageUrlsTitle(Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;I)Ljava/lang/String;
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyImageUrlPluralTemplates()Ljava/util/List;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 6
    .line 7
    .line 8
    move-result v0

    .line 9
    if-nez v0, :cond_0

    .line 10
    .line 11
    if-ltz p1, :cond_0

    .line 12
    .line 13
    const/16 v0, 0x65

    .line 14
    .line 15
    if-ge p1, v0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyImageUrlPluralTemplates()Ljava/util/List;

    .line 18
    .line 19
    .line 20
    move-result-object p0

    .line 21
    invoke-interface {p0, p1}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Ljava/lang/String;

    .line 26
    .line 27
    goto :goto_0

    .line 28
    :cond_0
    const/4 v0, 0x1

    .line 29
    if-ne p1, v0, :cond_1

    .line 30
    .line 31
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyImageUrlLabel()Ljava/lang/String;

    .line 32
    .line 33
    .line 34
    move-result-object p0

    .line 35
    goto :goto_0

    .line 36
    :cond_1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/utils/text/view/SelectionMenuConfig;->getCopyImageUrlsLabel()Ljava/lang/String;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    :goto_0
    const-string v0, "{count}"

    .line 41
    .line 42
    invoke-static {p1}, Ljava/lang/String;->valueOf(I)Ljava/lang/String;

    .line 43
    .line 44
    .line 45
    move-result-object p1

    .line 46
    invoke-static {p0, v0, p1}, Lzq2;->m(Ljava/lang/String;Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    return-object p0
.end method

.method private static final writeClip(Landroid/widget/TextView;Landroid/content/ClipData;)Z
    .locals 1

    .line 1
    invoke-virtual {p0}, Landroid/view/View;->getContext()Landroid/content/Context;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    const-string v0, "clipboard"

    .line 6
    .line 7
    invoke-virtual {p0, v0}, Landroid/content/Context;->getSystemService(Ljava/lang/String;)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 12
    .line 13
    .line 14
    check-cast p0, Landroid/content/ClipboardManager;

    .line 15
    .line 16
    :try_start_0
    invoke-virtual {p0, p1}, Landroid/content/ClipboardManager;->setPrimaryClip(Landroid/content/ClipData;)V
    :try_end_0
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x1

    .line 20
    return p0

    .line 21
    :catch_0
    move-exception p0

    .line 22
    const-string p1, "SelectionActionMode"

    .line 23
    .line 24
    const-string v0, "Failed to copy to the clipboard"

    .line 25
    .line 26
    invoke-static {p1, v0, p0}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 27
    .line 28
    .line 29
    const/4 p0, 0x0

    .line 30
    return p0
.end method
