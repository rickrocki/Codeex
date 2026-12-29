.class public final Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;

    .line 7
    .line 8
    :try_start_0
    const-string v0, "react_codegen_EnrichedMarkdownTextSpec"

    .line 9
    .line 10
    invoke-static {v0}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/UnsatisfiedLinkError; {:try_start_0 .. :try_end_0} :catch_0

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :catch_0
    move-exception v0

    .line 15
    const-string v1, "CodeBlockHighlighter"

    .line 16
    .line 17
    const-string v2, "Failed to load native library"

    .line 18
    .line 19
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 20
    .line 21
    .line 22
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

.method public static synthetic highlight$default(Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;IILjava/lang/Object;)V
    .locals 6

    .line 1
    and-int/lit8 p6, p6, 0x10

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    const/4 p5, 0x0

    .line 6
    :cond_0
    move-object v0, p0

    .line 7
    move-object v1, p1

    .line 8
    move-object v2, p2

    .line 9
    move-object v3, p3

    .line 10
    move-object v4, p4

    .line 11
    move v5, p5

    .line 12
    invoke-virtual/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->highlight(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;I)V

    .line 13
    .line 14
    .line 15
    return-void
.end method

.method private final native nativeHighlightCode(Ljava/lang/String;Ljava/lang/String;)[I
.end method


# virtual methods
.method public final highlight(Landroid/text/Spannable;Ljava/lang/String;Ljava/lang/String;Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;I)V
    .locals 4

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    if-nez p3, :cond_0

    .line 11
    .line 12
    :try_start_0
    const-string p3, ""

    .line 13
    .line 14
    :cond_0
    invoke-direct {p0, p2, p3}, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockHighlighter;->nativeHighlightCode(Ljava/lang/String;Ljava/lang/String;)[I

    .line 15
    .line 16
    .line 17
    move-result-object p0
    :try_end_0
    .catch Ljava/lang/UnsatisfiedLinkError; {:try_start_0 .. :try_end_0} :catch_0

    .line 18
    goto :goto_0

    .line 19
    :catch_0
    const/4 p0, 0x0

    .line 20
    :goto_0
    if-eqz p0, :cond_2

    .line 21
    .line 22
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;->getSyntaxColors()Ljava/util/List;

    .line 23
    .line 24
    .line 25
    move-result-object p2

    .line 26
    const/4 p3, 0x0

    .line 27
    :goto_1
    add-int/lit8 p4, p3, 0x2

    .line 28
    .line 29
    array-length v0, p0

    .line 30
    if-ge p4, v0, :cond_2

    .line 31
    .line 32
    aget v0, p0, p3

    .line 33
    .line 34
    add-int/2addr v0, p5

    .line 35
    add-int/lit8 v1, p3, 0x1

    .line 36
    .line 37
    aget v1, p0, v1

    .line 38
    .line 39
    add-int/2addr v1, p5

    .line 40
    invoke-static {}, Lcom/swmansion/enriched/markdown/utils/common/HighlightTokenType;->getEntries()Lkotlin/enums/EnumEntries;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    aget p4, p0, p4

    .line 45
    .line 46
    invoke-static {p4, v2}, Lp20;->B(ILjava/util/List;)Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object p4

    .line 50
    check-cast p4, Lcom/swmansion/enriched/markdown/utils/common/HighlightTokenType;

    .line 51
    .line 52
    if-eqz p4, :cond_1

    .line 53
    .line 54
    invoke-virtual {p4}, Ljava/lang/Enum;->ordinal()I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    invoke-interface {p2}, Ljava/util/List;->size()I

    .line 59
    .line 60
    .line 61
    move-result v3

    .line 62
    if-ge v2, v3, :cond_1

    .line 63
    .line 64
    aget v2, p0, p3

    .line 65
    .line 66
    if-ltz v2, :cond_1

    .line 67
    .line 68
    if-le v1, v0, :cond_1

    .line 69
    .line 70
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 71
    .line 72
    .line 73
    move-result v2

    .line 74
    if-gt v1, v2, :cond_1

    .line 75
    .line 76
    new-instance v2, Landroid/text/style/ForegroundColorSpan;

    .line 77
    .line 78
    invoke-virtual {p4}, Ljava/lang/Enum;->ordinal()I

    .line 79
    .line 80
    .line 81
    move-result p4

    .line 82
    invoke-interface {p2, p4}, Ljava/util/List;->get(I)Ljava/lang/Object;

    .line 83
    .line 84
    .line 85
    move-result-object p4

    .line 86
    check-cast p4, Ljava/lang/Number;

    .line 87
    .line 88
    invoke-virtual {p4}, Ljava/lang/Number;->intValue()I

    .line 89
    .line 90
    .line 91
    move-result p4

    .line 92
    invoke-direct {v2, p4}, Landroid/text/style/ForegroundColorSpan;-><init>(I)V

    .line 93
    .line 94
    .line 95
    const/16 p4, 0x21

    .line 96
    .line 97
    invoke-interface {p1, v2, v0, v1, p4}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 98
    .line 99
    .line 100
    :cond_1
    add-int/lit8 p3, p3, 0x3

    .line 101
    .line 102
    goto :goto_1

    .line 103
    :cond_2
    return-void
.end method
