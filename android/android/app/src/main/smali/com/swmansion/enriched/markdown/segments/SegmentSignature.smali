.class public final Lcom/swmansion/enriched/markdown/segments/SegmentSignature;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final BLOCKQUOTE_KIND_SALT:J = 0x6271746500000000L

.field public static final BLOCK_SLOT_KIND_SALT:J = 0x626c736c00000000L

.field public static final CODE_BLOCK_KIND_SALT:J = 0x63626c6b00000000L

.field private static final FNV_OFFSET_BASIS:J = -0x340d631b7bdddcdbL

.field private static final FNV_PRIME:J = 0x100000001b3L

.field public static final INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

.field public static final MATH_KIND_SALT:J = 0x6d61746800000000L

.field public static final TABLE_KIND_SALT:J = 0x7461626c00000000L

.field public static final TEXT_KIND_SALT:J = 0x7465787400000000L

.field public static final VIDEO_KIND_SALT:J = 0x7669646f00000000L


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 2
    .line 3
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->INSTANCE:Lcom/swmansion/enriched/markdown/segments/SegmentSignature;

    .line 7
    .line 8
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

.method private final fnvMixByte(JB)J
    .locals 4

    .line 1
    int-to-long v0, p3

    .line 2
    const-wide/16 v2, 0xff

    .line 3
    .line 4
    and-long/2addr v0, v2

    .line 5
    xor-long/2addr p1, v0

    .line 6
    const-wide v0, 0x100000001b3L

    .line 7
    .line 8
    .line 9
    .line 10
    .line 11
    mul-long/2addr p1, v0

    .line 12
    return-wide p1
.end method

.method private final fnvMixLong(JJ)J
    .locals 4

    .line 1
    const/4 v0, 0x0

    .line 2
    :goto_0
    const/16 v1, 0x8

    .line 3
    .line 4
    if-ge v0, v1, :cond_0

    .line 5
    .line 6
    const-wide/16 v2, 0xff

    .line 7
    .line 8
    and-long/2addr v2, p3

    .line 9
    long-to-int v2, v2

    .line 10
    int-to-byte v2, v2

    .line 11
    invoke-direct {p0, p1, p2, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixByte(JB)J

    .line 12
    .line 13
    .line 14
    move-result-wide p1

    .line 15
    ushr-long/2addr p3, v1

    .line 16
    add-int/lit8 v0, v0, 0x1

    .line 17
    .line 18
    goto :goto_0

    .line 19
    :cond_0
    return-wide p1
.end method


# virtual methods
.method public final fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J
    .locals 3

    .line 1
    if-nez p3, :cond_0

    .line 2
    .line 3
    return-wide p1

    .line 4
    :cond_0
    sget-object v0, Lr00;->a:Ljava/nio/charset/Charset;

    .line 5
    .line 6
    invoke-virtual {p3, v0}, Ljava/lang/String;->getBytes(Ljava/nio/charset/Charset;)[B

    .line 7
    .line 8
    .line 9
    move-result-object p3

    .line 10
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    array-length v0, p3

    .line 14
    const/4 v1, 0x0

    .line 15
    :goto_0
    if-ge v1, v0, :cond_1

    .line 16
    .line 17
    aget-byte v2, p3, v1

    .line 18
    .line 19
    invoke-direct {p0, p1, p2, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixByte(JB)J

    .line 20
    .line 21
    .line 22
    move-result-wide p1

    .line 23
    add-int/lit8 v1, v1, 0x1

    .line 24
    .line 25
    goto :goto_0

    .line 26
    :cond_1
    return-wide p1
.end method

.method public final signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J
    .locals 5

    .line 1
    const-wide v0, -0x340d631b7bdddcdbL    # -7.302176725335867E57

    .line 2
    .line 3
    .line 4
    .line 5
    .line 6
    if-nez p1, :cond_0

    .line 7
    .line 8
    return-wide v0

    .line 9
    :cond_0
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getType()Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode$NodeType;

    .line 10
    .line 11
    .line 12
    move-result-object v2

    .line 13
    invoke-virtual {v2}, Ljava/lang/Enum;->ordinal()I

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    int-to-long v2, v2

    .line 18
    invoke-direct {p0, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixLong(JJ)J

    .line 19
    .line 20
    .line 21
    move-result-wide v0

    .line 22
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getContent()Ljava/lang/String;

    .line 23
    .line 24
    .line 25
    move-result-object v2

    .line 26
    invoke-virtual {p0, v0, v1, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J

    .line 27
    .line 28
    .line 29
    move-result-wide v0

    .line 30
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    invoke-interface {v2}, Ljava/util/Map;->isEmpty()Z

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    if-nez v2, :cond_1

    .line 39
    .line 40
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 41
    .line 42
    .line 43
    move-result-object v2

    .line 44
    invoke-interface {v2}, Ljava/util/Map;->keySet()Ljava/util/Set;

    .line 45
    .line 46
    .line 47
    move-result-object v2

    .line 48
    invoke-static {v2}, Lp20;->P(Ljava/lang/Iterable;)Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object v2

    .line 52
    invoke-interface {v2}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 53
    .line 54
    .line 55
    move-result-object v2

    .line 56
    :goto_0
    invoke-interface {v2}, Ljava/util/Iterator;->hasNext()Z

    .line 57
    .line 58
    .line 59
    move-result v3

    .line 60
    if-eqz v3, :cond_1

    .line 61
    .line 62
    invoke-interface {v2}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v3

    .line 66
    check-cast v3, Ljava/lang/String;

    .line 67
    .line 68
    invoke-virtual {p0, v0, v1, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J

    .line 69
    .line 70
    .line 71
    move-result-wide v0

    .line 72
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getAttributes()Ljava/util/Map;

    .line 73
    .line 74
    .line 75
    move-result-object v4

    .line 76
    invoke-interface {v4, v3}, Ljava/util/Map;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    move-result-object v3

    .line 80
    check-cast v3, Ljava/lang/String;

    .line 81
    .line 82
    invoke-virtual {p0, v0, v1, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixString$com_dsh_mobile_react_native_enriched_markdown_release(JLjava/lang/String;)J

    .line 83
    .line 84
    .line 85
    move-result-wide v0

    .line 86
    goto :goto_0

    .line 87
    :cond_1
    invoke-virtual {p1}, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;->getChildren()Ljava/util/List;

    .line 88
    .line 89
    .line 90
    move-result-object p1

    .line 91
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 92
    .line 93
    .line 94
    move-result-object p1

    .line 95
    :goto_1
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 96
    .line 97
    .line 98
    move-result v2

    .line 99
    if-eqz v2, :cond_2

    .line 100
    .line 101
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 102
    .line 103
    .line 104
    move-result-object v2

    .line 105
    check-cast v2, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 106
    .line 107
    invoke-virtual {p0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 108
    .line 109
    .line 110
    move-result-wide v2

    .line 111
    invoke-direct {p0, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixLong(JJ)J

    .line 112
    .line 113
    .line 114
    move-result-wide v0

    .line 115
    goto :goto_1

    .line 116
    :cond_2
    return-wide v0
.end method

.method public final signatureForNodes(Ljava/util/List;)J
    .locals 4
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/List<",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;",
            ">;)J"
        }
    .end annotation

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-interface {p1}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 5
    .line 6
    .line 7
    move-result-object p1

    .line 8
    const-wide v0, -0x340d631b7bdddcdbL    # -7.302176725335867E57

    .line 9
    .line 10
    .line 11
    .line 12
    .line 13
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 14
    .line 15
    .line 16
    move-result v2

    .line 17
    if-eqz v2, :cond_0

    .line 18
    .line 19
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    check-cast v2, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 24
    .line 25
    invoke-virtual {p0, v2}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->signatureForNode(Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;)J

    .line 26
    .line 27
    .line 28
    move-result-wide v2

    .line 29
    invoke-direct {p0, v0, v1, v2, v3}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixLong(JJ)J

    .line 30
    .line 31
    .line 32
    move-result-wide v0

    .line 33
    goto :goto_0

    .line 34
    :cond_0
    return-wide v0
.end method

.method public final withTaskIndexOffset(JIZ)J
    .locals 0

    .line 1
    if-eqz p4, :cond_0

    .line 2
    .line 3
    int-to-long p3, p3

    .line 4
    invoke-direct {p0, p1, p2, p3, p4}, Lcom/swmansion/enriched/markdown/segments/SegmentSignature;->fnvMixLong(JJ)J

    .line 5
    .line 6
    .line 7
    move-result-wide p0

    .line 8
    return-wide p0

    .line 9
    :cond_0
    return-wide p1
.end method
