.class public final Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->INSTANCE:Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;

    .line 7
    .line 8
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 9
    .line 10
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->getShared()Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 11
    .line 12
    .line 13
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

.method private static final native nativeRenderableMarkdownForStreaming(Ljava/lang/String;ZZZ)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;
.end method

.method public static synthetic renderableMarkdownForStreaming$default(Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;ILjava/lang/Object;)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;
    .locals 0

    .line 1
    and-int/lit8 p6, p5, 0x2

    .line 2
    .line 3
    if-eqz p6, :cond_0

    .line 4
    .line 5
    sget-object p2, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 6
    .line 7
    :cond_0
    and-int/lit8 p6, p5, 0x4

    .line 8
    .line 9
    if-eqz p6, :cond_1

    .line 10
    .line 11
    sget-object p3, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 12
    .line 13
    :cond_1
    and-int/lit8 p5, p5, 0x8

    .line 14
    .line 15
    if-eqz p5, :cond_2

    .line 16
    .line 17
    sget-object p4, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->PROGRESSIVE:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 18
    .line 19
    :cond_2
    invoke-virtual {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->renderableMarkdownForStreaming(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    return-object p0
.end method


# virtual methods
.method public final renderableMarkdownForStreaming(Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    sget-object p0, Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 14
    .line 15
    const/4 v0, 0x1

    .line 16
    const/4 v1, 0x0

    .line 17
    if-ne p2, p0, :cond_0

    .line 18
    .line 19
    move p0, v0

    .line 20
    goto :goto_0

    .line 21
    :cond_0
    move p0, v1

    .line 22
    :goto_0
    sget-object p2, Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 23
    .line 24
    if-ne p3, p2, :cond_1

    .line 25
    .line 26
    move p2, v0

    .line 27
    goto :goto_1

    .line 28
    :cond_1
    move p2, v1

    .line 29
    :goto_1
    sget-object p3, Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;->HIDDEN:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 30
    .line 31
    if-eq p4, p3, :cond_2

    .line 32
    .line 33
    move v0, v1

    .line 34
    :cond_2
    invoke-static {p1, p0, p2, v0}, Lcom/swmansion/enriched/markdown/utils/common/StreamingMarkdownFilter;->nativeRenderableMarkdownForStreaming(Ljava/lang/String;ZZZ)Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;

    .line 35
    .line 36
    .line 37
    move-result-object p0

    .line 38
    if-nez p0, :cond_3

    .line 39
    .line 40
    new-instance p0, Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;

    .line 41
    .line 42
    invoke-direct {p0, p1, v1}, Lcom/swmansion/enriched/markdown/utils/common/StreamingFilterResult;-><init>(Ljava/lang/String;Z)V

    .line 43
    .line 44
    .line 45
    :cond_3
    return-object p0
.end method
