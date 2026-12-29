.class public final Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lcom/swmansion/enriched/markdown/input/detection/TextDetector;


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;

.field private static final DEFAULT_PATTERN:Ljava/util/regex/Pattern;


# instance fields
.field private compiledPattern:Ljava/util/regex/Pattern;

.field private config:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

.field private onLinkDetected:Lhz0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lhz0;"
        }
    .end annotation
.end field

.field private style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->Companion:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;

    .line 8
    .line 9
    const-string v0, "(?:https?://[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-z]{2,6}\\b[-a-zA-Z0-9@:%_+.~#?&//=]*|www\\.[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-z]{2,6}\\b[-a-zA-Z0-9@:%_+.~#?&//=]*|[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-z]{2,6}\\b[-a-zA-Z0-9@:%_+.~#?&//=]*)"

    .line 10
    .line 11
    const/4 v1, 0x2

    .line 12
    invoke-static {v0, v1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;I)Ljava/util/regex/Pattern;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    sput-object v0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->DEFAULT_PATTERN:Ljava/util/regex/Pattern;

    .line 20
    .line 21
    return-void
.end method

.method public constructor <init>(Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 8
    .line 9
    return-void
.end method

.method private final applyVisualStyling(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V
    .locals 1

    .line 1
    new-instance p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkColorSpan;

    .line 2
    .line 3
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkColor()I

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkColorSpan;-><init>(I)V

    .line 8
    .line 9
    .line 10
    const/16 v0, 0x21

    .line 11
    .line 12
    invoke-interface {p1, p0, p2, p3, v0}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 13
    .line 14
    .line 15
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;->getLinkUnderline()Z

    .line 16
    .line 17
    .line 18
    move-result p0

    .line 19
    if-eqz p0, :cond_0

    .line 20
    .line 21
    new-instance p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkUnderlineSpan;

    .line 22
    .line 23
    invoke-direct {p0}, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkUnderlineSpan;-><init>()V

    .line 24
    .line 25
    .line 26
    invoke-interface {p1, p0, p2, p3, v0}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 27
    .line 28
    .line 29
    :cond_0
    return-void
.end method

.method private final detectNewLinkInWord(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/input/detection/WordResult;)Ljava/lang/String;
    .locals 9

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->config:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-eqz v0, :cond_0

    .line 5
    .line 6
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled()Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    const/4 v2, 0x1

    .line 11
    if-ne v0, v2, :cond_0

    .line 12
    .line 13
    return-object v1

    .line 14
    :cond_0
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->component1()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    move-result-object v0

    .line 18
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->component2()I

    .line 19
    .line 20
    .line 21
    move-result v2

    .line 22
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->component3()I

    .line 23
    .line 24
    .line 25
    move-result p2

    .line 26
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->formattingStore:Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;

    .line 27
    .line 28
    sget-object v4, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 29
    .line 30
    invoke-virtual {v3, v4, v2}, Lcom/swmansion/enriched/markdown/input/formatting/FormattingStore;->rangeOfType(Lcom/swmansion/enriched/markdown/input/model/StyleType;I)Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 31
    .line 32
    .line 33
    move-result-object v3

    .line 34
    if-eqz v3, :cond_1

    .line 35
    .line 36
    invoke-direct {p0, p1, v2, p2}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->removeAutoLinkSpans(Landroid/text/Spannable;II)V

    .line 37
    .line 38
    .line 39
    return-object v1

    .line 40
    :cond_1
    invoke-direct {p0, v0}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->matchWord(Ljava/lang/String;)Ljava/lang/String;

    .line 41
    .line 42
    .line 43
    move-result-object v0

    .line 44
    const-class v3, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 45
    .line 46
    invoke-interface {p1, v2, p2, v3}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    array-length v4, v3

    .line 54
    const/4 v5, 0x0

    .line 55
    :goto_0
    if-ge v5, v4, :cond_3

    .line 56
    .line 57
    aget-object v6, v3, v5

    .line 58
    .line 59
    move-object v7, v6

    .line 60
    check-cast v7, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 61
    .line 62
    invoke-interface {p1, v7}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 63
    .line 64
    .line 65
    move-result v8

    .line 66
    if-ne v8, v2, :cond_2

    .line 67
    .line 68
    invoke-interface {p1, v7}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 69
    .line 70
    .line 71
    move-result v7

    .line 72
    if-eq v7, p2, :cond_4

    .line 73
    .line 74
    :cond_2
    add-int/lit8 v5, v5, 0x1

    .line 75
    .line 76
    goto :goto_0

    .line 77
    :cond_3
    move-object v6, v1

    .line 78
    :cond_4
    check-cast v6, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 79
    .line 80
    if-eqz v0, :cond_8

    .line 81
    .line 82
    if-eqz v6, :cond_5

    .line 83
    .line 84
    invoke-virtual {v6}, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;->getUrl()Ljava/lang/String;

    .line 85
    .line 86
    .line 87
    move-result-object v3

    .line 88
    goto :goto_1

    .line 89
    :cond_5
    move-object v3, v1

    .line 90
    :goto_1
    invoke-static {v3, v0}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 91
    .line 92
    .line 93
    move-result v3

    .line 94
    if-eqz v3, :cond_6

    .line 95
    .line 96
    return-object v1

    .line 97
    :cond_6
    invoke-direct {p0, p1, v2, p2}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->removeAutoLinkSpans(Landroid/text/Spannable;II)V

    .line 98
    .line 99
    .line 100
    new-instance v1, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 101
    .line 102
    invoke-direct {v1, v0}, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;-><init>(Ljava/lang/String;)V

    .line 103
    .line 104
    .line 105
    const/16 v3, 0x21

    .line 106
    .line 107
    invoke-interface {p1, v1, v2, p2, v3}, Landroid/text/Spannable;->setSpan(Ljava/lang/Object;III)V

    .line 108
    .line 109
    .line 110
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 111
    .line 112
    if-eqz v1, :cond_7

    .line 113
    .line 114
    invoke-direct {p0, p1, v2, p2, v1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->applyVisualStyling(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V

    .line 115
    .line 116
    .line 117
    :cond_7
    return-object v0

    .line 118
    :cond_8
    if-eqz v6, :cond_9

    .line 119
    .line 120
    invoke-direct {p0, p1, v2, p2}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->removeAutoLinkSpans(Landroid/text/Spannable;II)V

    .line 121
    .line 122
    .line 123
    :cond_9
    return-object v1
.end method

.method private final matchWord(Ljava/lang/String;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    const/4 v1, 0x0

    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    return-object v1

    .line 9
    :cond_0
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->compiledPattern:Ljava/util/regex/Pattern;

    .line 10
    .line 11
    if-eqz p0, :cond_2

    .line 12
    .line 13
    invoke-virtual {p0, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    invoke-virtual {p0}, Ljava/util/regex/Matcher;->matches()Z

    .line 18
    .line 19
    .line 20
    move-result p0

    .line 21
    if-eqz p0, :cond_1

    .line 22
    .line 23
    sget-object p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->Companion:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;

    .line 24
    .line 25
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;->access$normalizeUrl(Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;Ljava/lang/String;)Ljava/lang/String;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :cond_1
    return-object v1

    .line 31
    :cond_2
    sget-object p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->DEFAULT_PATTERN:Ljava/util/regex/Pattern;

    .line 32
    .line 33
    invoke-virtual {p0, p1}, Ljava/util/regex/Pattern;->matcher(Ljava/lang/CharSequence;)Ljava/util/regex/Matcher;

    .line 34
    .line 35
    .line 36
    move-result-object p0

    .line 37
    invoke-virtual {p0}, Ljava/util/regex/Matcher;->matches()Z

    .line 38
    .line 39
    .line 40
    move-result p0

    .line 41
    if-eqz p0, :cond_3

    .line 42
    .line 43
    sget-object p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->Companion:Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;

    .line 44
    .line 45
    invoke-static {p0, p1}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;->access$normalizeUrl(Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector$Companion;Ljava/lang/String;)Ljava/lang/String;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    :cond_3
    return-object v1
.end method

.method private final removeAutoLinkSpans(Landroid/text/Spannable;II)V
    .locals 4

    .line 1
    const-class p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 2
    .line 3
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    check-cast p0, [Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 11
    .line 12
    array-length v0, p0

    .line 13
    const/4 v1, 0x0

    .line 14
    move v2, v1

    .line 15
    :goto_0
    if-ge v2, v0, :cond_0

    .line 16
    .line 17
    aget-object v3, p0, v2

    .line 18
    .line 19
    invoke-interface {p1, v3}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    add-int/lit8 v2, v2, 0x1

    .line 23
    .line 24
    goto :goto_0

    .line 25
    :cond_0
    const-class p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkColorSpan;

    .line 26
    .line 27
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    check-cast p0, [Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkColorSpan;

    .line 35
    .line 36
    array-length v0, p0

    .line 37
    move v2, v1

    .line 38
    :goto_1
    if-ge v2, v0, :cond_1

    .line 39
    .line 40
    aget-object v3, p0, v2

    .line 41
    .line 42
    invoke-interface {p1, v3}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 43
    .line 44
    .line 45
    add-int/lit8 v2, v2, 0x1

    .line 46
    .line 47
    goto :goto_1

    .line 48
    :cond_1
    const-class p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkUnderlineSpan;

    .line 49
    .line 50
    invoke-interface {p1, p2, p3, p0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 55
    .line 56
    .line 57
    check-cast p0, [Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkUnderlineSpan;

    .line 58
    .line 59
    array-length p2, p0

    .line 60
    :goto_2
    if-ge v1, p2, :cond_2

    .line 61
    .line 62
    aget-object p3, p0, v1

    .line 63
    .line 64
    invoke-interface {p1, p3}, Landroid/text/Spannable;->removeSpan(Ljava/lang/Object;)V

    .line 65
    .line 66
    .line 67
    add-int/lit8 v1, v1, 0x1

    .line 68
    .line 69
    goto :goto_2

    .line 70
    :cond_2
    return-void
.end method


# virtual methods
.method public final clearAutoLinkInRange(Landroid/text/Spannable;II)V
    .locals 0

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->removeAutoLinkSpans(Landroid/text/Spannable;II)V

    .line 5
    .line 6
    .line 7
    return-void
.end method

.method public final getOnLinkDetected()Lhz0;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Lhz0;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->onLinkDetected:Lhz0;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyle()Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 2
    .line 3
    return-object p0
.end method

.method public processWord(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/input/detection/WordResult;)V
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
    invoke-direct {p0, p1, p2}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->detectNewLinkInWord(Landroid/text/Spannable;Lcom/swmansion/enriched/markdown/input/detection/WordResult;)Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p1

    .line 11
    if-eqz p1, :cond_0

    .line 12
    .line 13
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->onLinkDetected:Lhz0;

    .line 14
    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->getWord()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->getStart()I

    .line 22
    .line 23
    .line 24
    move-result v1

    .line 25
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 26
    .line 27
    .line 28
    move-result-object v1

    .line 29
    invoke-virtual {p2}, Lcom/swmansion/enriched/markdown/input/detection/WordResult;->getEnd()I

    .line 30
    .line 31
    .line 32
    move-result p2

    .line 33
    invoke-static {p2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 34
    .line 35
    .line 36
    move-result-object p2

    .line 37
    invoke-interface {p0, v0, p1, v1, p2}, Lhz0;->invoke(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 38
    .line 39
    .line 40
    :cond_0
    return-void
.end method

.method public refreshStyling(Landroid/text/Spannable;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 5
    .line 6
    if-eqz v0, :cond_0

    .line 7
    .line 8
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 9
    .line 10
    .line 11
    move-result v1

    .line 12
    const-class v2, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 13
    .line 14
    const/4 v3, 0x0

    .line 15
    invoke-interface {p1, v3, v1, v2}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v1

    .line 19
    check-cast v1, [Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 20
    .line 21
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    array-length v2, v1

    .line 25
    :goto_0
    if-ge v3, v2, :cond_0

    .line 26
    .line 27
    aget-object v4, v1, v3

    .line 28
    .line 29
    invoke-interface {p1, v4}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 30
    .line 31
    .line 32
    move-result v5

    .line 33
    invoke-interface {p1, v4}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 34
    .line 35
    .line 36
    move-result v4

    .line 37
    invoke-direct {p0, p1, v5, v4, v0}, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->applyVisualStyling(Landroid/text/Spannable;IILcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V

    .line 38
    .line 39
    .line 40
    add-int/lit8 v3, v3, 0x1

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_0
    return-void
.end method

.method public final setOnLinkDetected(Lhz0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lhz0;",
            ")V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->onLinkDetected:Lhz0;

    .line 2
    .line 3
    return-void
.end method

.method public final setRegexConfig(Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;)V
    .locals 3

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->config:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 5
    .line 6
    invoke-virtual {p1, v0}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->equals(Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_2

    .line 11
    .line 12
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->config:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 13
    .line 14
    const/4 v0, 0x0

    .line 15
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->compiledPattern:Ljava/util/regex/Pattern;

    .line 16
    .line 17
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDefault()Z

    .line 18
    .line 19
    .line 20
    move-result v1

    .line 21
    if-nez v1, :cond_2

    .line 22
    .line 23
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->isDisabled()Z

    .line 24
    .line 25
    .line 26
    move-result v1

    .line 27
    if-nez v1, :cond_2

    .line 28
    .line 29
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getPattern()Ljava/lang/String;

    .line 30
    .line 31
    .line 32
    move-result-object v1

    .line 33
    invoke-interface {v1}, Ljava/lang/CharSequence;->length()I

    .line 34
    .line 35
    .line 36
    move-result v1

    .line 37
    if-lez v1, :cond_2

    .line 38
    .line 39
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getCaseInsensitive()Z

    .line 40
    .line 41
    .line 42
    move-result v1

    .line 43
    if-eqz v1, :cond_0

    .line 44
    .line 45
    const/4 v1, 0x2

    .line 46
    goto :goto_0

    .line 47
    :cond_0
    const/4 v1, 0x0

    .line 48
    :goto_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getDotAll()Z

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    if-eqz v2, :cond_1

    .line 53
    .line 54
    or-int/lit8 v1, v1, 0x20

    .line 55
    .line 56
    :cond_1
    :try_start_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getPattern()Ljava/lang/String;

    .line 57
    .line 58
    .line 59
    move-result-object p1

    .line 60
    invoke-static {p1, v1}, Ljava/util/regex/Pattern;->compile(Ljava/lang/String;I)Ljava/util/regex/Pattern;

    .line 61
    .line 62
    .line 63
    move-result-object v0
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 64
    :catch_0
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->compiledPattern:Ljava/util/regex/Pattern;

    .line 65
    .line 66
    :cond_2
    return-void
.end method

.method public final setStyle(Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/autolink/AutoLinkDetector;->style:Lcom/swmansion/enriched/markdown/input/model/InputFormatterStyle;

    .line 2
    .line 3
    return-void
.end method

.method public transientFormattingRanges(Landroid/text/Spannable;)Ljava/util/List;
    .locals 8
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Landroid/text/Spannable;",
            ")",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/input/model/FormattingRange;",
            ">;"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/lang/CharSequence;->length()I

    .line 5
    .line 6
    .line 7
    move-result p0

    .line 8
    const-class v0, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 9
    .line 10
    const/4 v1, 0x0

    .line 11
    invoke-interface {p1, v1, p0, v0}, Landroid/text/Spanned;->getSpans(IILjava/lang/Class;)[Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    check-cast p0, [Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 18
    .line 19
    .line 20
    new-instance v0, Ljava/util/ArrayList;

    .line 21
    .line 22
    array-length v2, p0

    .line 23
    invoke-direct {v0, v2}, Ljava/util/ArrayList;-><init>(I)V

    .line 24
    .line 25
    .line 26
    array-length v2, p0

    .line 27
    :goto_0
    if-ge v1, v2, :cond_0

    .line 28
    .line 29
    aget-object v3, p0, v1

    .line 30
    .line 31
    new-instance v4, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;

    .line 32
    .line 33
    sget-object v5, Lcom/swmansion/enriched/markdown/input/model/StyleType;->LINK:Lcom/swmansion/enriched/markdown/input/model/StyleType;

    .line 34
    .line 35
    invoke-interface {p1, v3}, Landroid/text/Spanned;->getSpanStart(Ljava/lang/Object;)I

    .line 36
    .line 37
    .line 38
    move-result v6

    .line 39
    invoke-interface {p1, v3}, Landroid/text/Spanned;->getSpanEnd(Ljava/lang/Object;)I

    .line 40
    .line 41
    .line 42
    move-result v7

    .line 43
    invoke-virtual {v3}, Lcom/swmansion/enriched/markdown/input/autolink/AutoDetectedLinkMarkerSpan;->getUrl()Ljava/lang/String;

    .line 44
    .line 45
    .line 46
    move-result-object v3

    .line 47
    invoke-direct {v4, v5, v6, v7, v3}, Lcom/swmansion/enriched/markdown/input/model/FormattingRange;-><init>(Lcom/swmansion/enriched/markdown/input/model/StyleType;IILjava/lang/String;)V

    .line 48
    .line 49
    .line 50
    invoke-interface {v0, v4}, Ljava/util/Collection;->add(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    add-int/lit8 v1, v1, 0x1

    .line 54
    .line 55
    goto :goto_0

    .line 56
    :cond_0
    return-object v0
.end method
