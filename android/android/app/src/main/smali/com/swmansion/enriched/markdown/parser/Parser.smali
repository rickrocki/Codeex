.class public final Lcom/swmansion/enriched/markdown/parser/Parser;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/parser/Parser$Companion;,
        Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;
    }
.end annotation


# static fields
.field public static final Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

.field private static final RECENT_PARSES:I = 0x3

.field private static final shared:Lcom/swmansion/enriched/markdown/parser/Parser;


# instance fields
.field private final recentParses:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private final recentParsesLock:Ljava/lang/Object;


# direct methods
.method static constructor <clinit>()V
    .locals 3

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    invoke-direct {v0, v1}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;-><init>(Lkotlin/jvm/internal/DefaultConstructorMarker;)V

    .line 5
    .line 6
    .line 7
    sput-object v0, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 8
    .line 9
    :try_start_0
    const-string v0, "react_codegen_EnrichedMarkdownTextSpec"

    .line 10
    .line 11
    invoke-static {v0}, Ljava/lang/System;->loadLibrary(Ljava/lang/String;)V
    :try_end_0
    .catch Ljava/lang/UnsatisfiedLinkError; {:try_start_0 .. :try_end_0} :catch_0

    .line 12
    .line 13
    .line 14
    goto :goto_0

    .line 15
    :catch_0
    move-exception v0

    .line 16
    const-string v1, "MarkdownParser"

    .line 17
    .line 18
    const-string v2, "Failed to load native library"

    .line 19
    .line 20
    invoke-static {v1, v2, v0}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 21
    .line 22
    .line 23
    :goto_0
    new-instance v0, Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 24
    .line 25
    invoke-direct {v0}, Lcom/swmansion/enriched/markdown/parser/Parser;-><init>()V

    .line 26
    .line 27
    .line 28
    sput-object v0, Lcom/swmansion/enriched/markdown/parser/Parser;->shared:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 29
    .line 30
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Lpa;

    .line 5
    .line 6
    invoke-direct {v0}, Lpa;-><init>()V

    .line 7
    .line 8
    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParses:Lpa;

    .line 10
    .line 11
    new-instance v0, Ljava/lang/Object;

    .line 12
    .line 13
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 14
    .line 15
    .line 16
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParsesLock:Ljava/lang/Object;

    .line 17
    .line 18
    return-void
.end method

.method public static final synthetic access$getShared$cp()Lcom/swmansion/enriched/markdown/parser/Parser;
    .locals 1

    .line 1
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/Parser;->shared:Lcom/swmansion/enriched/markdown/parser/Parser;

    .line 2
    .line 3
    return-object v0
.end method

.method public static final synthetic access$nativeParseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;[Ljava/lang/String;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 0

    .line 1
    invoke-static/range {p0 .. p6}, Lcom/swmansion/enriched/markdown/parser/Parser;->nativeParseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;[Ljava/lang/String;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 2
    .line 3
    .line 4
    move-result-object p0

    .line 5
    return-object p0
.end method

.method private static final native nativeParseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;[Ljava/lang/String;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
.end method

.method public static synthetic parseMarkdown$default(Lcom/swmansion/enriched/markdown/parser/Parser;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;ZILjava/lang/Object;)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 6

    .line 1
    and-int/lit8 v0, p8, 0x2

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    sget-object v0, Lcom/swmansion/enriched/markdown/parser/Md4cFlags;->Companion:Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;

    .line 6
    .line 7
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/parser/Md4cFlags$Companion;->getDEFAULT()Lcom/swmansion/enriched/markdown/parser/Md4cFlags;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    goto :goto_0

    .line 12
    :cond_0
    move-object v0, p2

    .line 13
    :goto_0
    and-int/lit8 v1, p8, 0x4

    .line 14
    .line 15
    if-eqz v1, :cond_1

    .line 16
    .line 17
    const/4 v1, 0x1

    .line 18
    goto :goto_1

    .line 19
    :cond_1
    move v1, p3

    .line 20
    :goto_1
    and-int/lit8 v2, p8, 0x8

    .line 21
    .line 22
    const/4 v3, 0x0

    .line 23
    if-eqz v2, :cond_2

    .line 24
    .line 25
    move-object v2, v3

    .line 26
    goto :goto_2

    .line 27
    :cond_2
    move-object v2, p4

    .line 28
    :goto_2
    and-int/lit8 v4, p8, 0x10

    .line 29
    .line 30
    if-nez v4, :cond_3

    .line 31
    .line 32
    move-object v3, p5

    .line 33
    :cond_3
    and-int/lit8 v4, p8, 0x20

    .line 34
    .line 35
    if-eqz v4, :cond_4

    .line 36
    .line 37
    sget-object v4, Lyk0;->W:Lyk0;

    .line 38
    .line 39
    goto :goto_3

    .line 40
    :cond_4
    move-object v4, p6

    .line 41
    :goto_3
    and-int/lit8 v5, p8, 0x40

    .line 42
    .line 43
    if-eqz v5, :cond_5

    .line 44
    .line 45
    const/4 v5, 0x0

    .line 46
    move p9, v5

    .line 47
    :goto_4
    move-object p2, p0

    .line 48
    move-object p3, p1

    .line 49
    move-object p4, v0

    .line 50
    move p5, v1

    .line 51
    move-object p6, v2

    .line 52
    move-object p7, v3

    .line 53
    move-object p8, v4

    .line 54
    goto :goto_5

    .line 55
    :cond_5
    move p9, p7

    .line 56
    goto :goto_4

    .line 57
    :goto_5
    invoke-virtual/range {p2 .. p9}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 58
    .line 59
    .line 60
    move-result-object v0

    .line 61
    return-object v0
.end method

.method private final parseUncached(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/parser/Md4cFlags;",
            "Z",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;Z)",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;"
        }
    .end annotation

    .line 1
    const-string p0, "MarkdownParser"

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    :try_start_0
    sget-object v2, Lcom/swmansion/enriched/markdown/parser/Parser;->Companion:Lcom/swmansion/enriched/markdown/parser/Parser$Companion;

    .line 5
    .line 6
    if-eqz p4, :cond_0

    .line 7
    .line 8
    invoke-virtual {p4}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getCompiled()Ljava/util/regex/Pattern;

    .line 9
    .line 10
    .line 11
    move-result-object v0

    .line 12
    if-eqz v0, :cond_0

    .line 13
    .line 14
    move-object v6, p4

    .line 15
    goto :goto_0

    .line 16
    :cond_0
    move-object v6, v1

    .line 17
    :goto_0
    if-eqz p5, :cond_1

    .line 18
    .line 19
    invoke-virtual {p5}, Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;->getCompiledWholeSpan()Ljava/util/regex/Pattern;

    .line 20
    .line 21
    .line 22
    move-result-object p4

    .line 23
    if-eqz p4, :cond_1

    .line 24
    .line 25
    move-object v7, p5

    .line 26
    goto :goto_1

    .line 27
    :cond_1
    move-object v7, v1

    .line 28
    :goto_1
    invoke-interface/range {p6 .. p6}, Ljava/util/Collection;->isEmpty()Z

    .line 29
    .line 30
    .line 31
    move-result p4

    .line 32
    if-nez p4, :cond_2

    .line 33
    .line 34
    move-object/from16 p4, p6

    .line 35
    .line 36
    goto :goto_2

    .line 37
    :cond_2
    move-object p4, v1

    .line 38
    :goto_2
    if-eqz p4, :cond_3

    .line 39
    .line 40
    const/4 v0, 0x0

    .line 41
    new-array v0, v0, [Ljava/lang/String;

    .line 42
    .line 43
    invoke-interface {p4, v0}, Ljava/util/Collection;->toArray([Ljava/lang/Object;)[Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object p4

    .line 47
    check-cast p4, [Ljava/lang/String;

    .line 48
    .line 49
    move-object v8, p4

    .line 50
    :goto_3
    move-object v3, p1

    .line 51
    move-object v4, p2

    .line 52
    move v5, p3

    .line 53
    move/from16 v9, p7

    .line 54
    .line 55
    goto :goto_4

    .line 56
    :cond_3
    move-object v8, v1

    .line 57
    goto :goto_3

    .line 58
    :goto_4
    invoke-static/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/parser/Parser$Companion;->access$nativeParseMarkdown(Lcom/swmansion/enriched/markdown/parser/Parser$Companion;Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;[Ljava/lang/String;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 59
    .line 60
    .line 61
    move-result-object p1

    .line 62
    if-eqz p1, :cond_4

    .line 63
    .line 64
    return-object p1

    .line 65
    :cond_4
    const-string p1, "Native parser returned null"

    .line 66
    .line 67
    invoke-static {p0, p1}, Landroid/util/Log;->w(Ljava/lang/String;Ljava/lang/String;)I
    :try_end_0
    .catch Ljava/lang/Exception; {:try_start_0 .. :try_end_0} :catch_0

    .line 68
    .line 69
    .line 70
    return-object v1

    .line 71
    :catch_0
    move-exception v0

    .line 72
    move-object p1, v0

    .line 73
    invoke-virtual {p1}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 74
    .line 75
    .line 76
    move-result-object p2

    .line 77
    new-instance p3, Ljava/lang/StringBuilder;

    .line 78
    .line 79
    const-string p4, "MD4C parsing failed: "

    .line 80
    .line 81
    invoke-direct {p3, p4}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 82
    .line 83
    .line 84
    invoke-virtual {p3, p2}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 85
    .line 86
    .line 87
    invoke-virtual {p3}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 88
    .line 89
    .line 90
    move-result-object p2

    .line 91
    invoke-static {p0, p2, p1}, Landroid/util/Log;->e(Ljava/lang/String;Ljava/lang/String;Ljava/lang/Throwable;)I

    .line 92
    .line 93
    .line 94
    return-object v1
.end method


# virtual methods
.method public final parseMarkdown(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    .locals 10
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/lang/String;",
            "Lcom/swmansion/enriched/markdown/parser/Md4cFlags;",
            "Z",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;Z)",
            "Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;"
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
    invoke-virtual/range {p6 .. p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Lrq2;->x(Ljava/lang/CharSequence;)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    const/4 v1, 0x0

    .line 15
    if-eqz v0, :cond_0

    .line 16
    .line 17
    return-object v1

    .line 18
    :cond_0
    new-instance v2, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;

    .line 19
    .line 20
    move-object v3, p1

    .line 21
    move-object v4, p2

    .line 22
    move v5, p3

    .line 23
    move-object v6, p4

    .line 24
    move-object v7, p5

    .line 25
    move-object/from16 v8, p6

    .line 26
    .line 27
    move/from16 v9, p7

    .line 28
    .line 29
    invoke-direct/range {v2 .. v9}, Lcom/swmansion/enriched/markdown/parser/Parser$ParseKey;-><init>(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)V

    .line 30
    .line 31
    .line 32
    iget-object v3, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParsesLock:Ljava/lang/Object;

    .line 33
    .line 34
    monitor-enter v3

    .line 35
    :try_start_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParses:Lpa;

    .line 36
    .line 37
    invoke-interface {v0}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 38
    .line 39
    .line 40
    move-result-object v0

    .line 41
    :cond_1
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 42
    .line 43
    .line 44
    move-result v4

    .line 45
    if-eqz v4, :cond_2

    .line 46
    .line 47
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 48
    .line 49
    .line 50
    move-result-object v4

    .line 51
    move-object v5, v4

    .line 52
    check-cast v5, Li12;

    .line 53
    .line 54
    iget-object v5, v5, Li12;->W:Ljava/lang/Object;

    .line 55
    .line 56
    invoke-static {v5, v2}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 57
    .line 58
    .line 59
    move-result v5

    .line 60
    if-eqz v5, :cond_1

    .line 61
    .line 62
    move-object v1, v4

    .line 63
    :cond_2
    check-cast v1, Li12;

    .line 64
    .line 65
    if-eqz v1, :cond_3

    .line 66
    .line 67
    iget-object p0, v1, Li12;->X:Ljava/lang/Object;

    .line 68
    .line 69
    check-cast p0, Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 70
    .line 71
    monitor-exit v3

    .line 72
    return-object p0

    .line 73
    :cond_3
    monitor-exit v3

    .line 74
    invoke-direct/range {p0 .. p7}, Lcom/swmansion/enriched/markdown/parser/Parser;->parseUncached(Ljava/lang/String;Lcom/swmansion/enriched/markdown/parser/Md4cFlags;ZLcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)Lcom/swmansion/enriched/markdown/parser/MarkdownASTNode;

    .line 75
    .line 76
    .line 77
    move-result-object p1

    .line 78
    if-eqz p1, :cond_5

    .line 79
    .line 80
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParsesLock:Ljava/lang/Object;

    .line 81
    .line 82
    monitor-enter p2

    .line 83
    :try_start_1
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParses:Lpa;

    .line 84
    .line 85
    new-instance p4, Li12;

    .line 86
    .line 87
    invoke-direct {p4, v2, p1}, Li12;-><init>(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 88
    .line 89
    .line 90
    invoke-virtual {p3, p4}, Lpa;->addFirst(Ljava/lang/Object;)V

    .line 91
    .line 92
    .line 93
    :goto_0
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParses:Lpa;

    .line 94
    .line 95
    invoke-virtual {p3}, Lpa;->b()I

    .line 96
    .line 97
    .line 98
    move-result p3

    .line 99
    const/4 p4, 0x3

    .line 100
    if-le p3, p4, :cond_4

    .line 101
    .line 102
    iget-object p3, p0, Lcom/swmansion/enriched/markdown/parser/Parser;->recentParses:Lpa;

    .line 103
    .line 104
    invoke-virtual {p3}, Lpa;->removeLast()Ljava/lang/Object;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 105
    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_4
    monitor-exit p2

    .line 109
    return-object p1

    .line 110
    :catchall_0
    move-exception v0

    .line 111
    move-object p0, v0

    .line 112
    monitor-exit p2

    .line 113
    throw p0

    .line 114
    :cond_5
    return-object p1

    .line 115
    :catchall_1
    move-exception v0

    .line 116
    move-object p0, v0

    .line 117
    monitor-exit v3

    .line 118
    throw p0
.end method
