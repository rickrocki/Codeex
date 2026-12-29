.class public final synthetic Lzm0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field public final synthetic Z:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field public final synthetic a0:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field public final synthetic b0:J


# direct methods
.method public synthetic constructor <init>(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lzm0;->W:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 5
    .line 6
    iput-object p2, p0, Lzm0;->X:Ljava/lang/String;

    .line 7
    .line 8
    iput-object p3, p0, Lzm0;->Y:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 9
    .line 10
    iput-object p4, p0, Lzm0;->Z:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 11
    .line 12
    iput-object p5, p0, Lzm0;->a0:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 13
    .line 14
    iput-wide p6, p0, Lzm0;->b0:J

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 7

    .line 1
    iget-object v4, p0, Lzm0;->a0:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    iget-wide v5, p0, Lzm0;->b0:J

    .line 4
    .line 5
    iget-object v0, p0, Lzm0;->W:Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;

    .line 6
    .line 7
    iget-object v1, p0, Lzm0;->X:Ljava/lang/String;

    .line 8
    .line 9
    iget-object v2, p0, Lzm0;->Y:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 10
    .line 11
    iget-object v3, p0, Lzm0;->Z:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 12
    .line 13
    invoke-static/range {v0 .. v6}, Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;->l(Lcom/swmansion/enriched/markdown/EnrichedMarkdownText;Ljava/lang/String;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/styles/StyleConfig;J)V

    .line 14
    .line 15
    .line 16
    return-void
.end method
