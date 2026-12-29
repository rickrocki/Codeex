.class final Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/EnrichedMarkdown;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "RenderJob"
.end annotation


# instance fields
.field private final annotateImages:Z

.field private final codeBlockMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

.field private final codeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

.field private final isStreaming:Z

.field private final markdown:Ljava/lang/String;

.field private final mediaMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

.field private final slotIds:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private final style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

.field private final tableMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

.field private final textLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;


# direct methods
.method public constructor <init>(Lcom/swmansion/enriched/markdown/styles/StyleConfig;Ljava/lang/String;ZLcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;Ljava/util/Set;Z)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lcom/swmansion/enriched/markdown/styles/StyleConfig;",
            "Ljava/lang/String;",
            "Z",
            "Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;",
            "Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;",
            "Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;Z)V"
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
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-virtual {p5}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    invoke-virtual {p6}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 14
    .line 15
    .line 16
    invoke-virtual {p9}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 17
    .line 18
    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    .line 21
    .line 22
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 23
    .line 24
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->markdown:Ljava/lang/String;

    .line 25
    .line 26
    iput-boolean p3, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->isStreaming:Z

    .line 27
    .line 28
    iput-object p4, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->tableMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 29
    .line 30
    iput-object p5, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->codeBlockMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 31
    .line 32
    iput-object p6, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->mediaMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 33
    .line 34
    iput-object p7, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->textLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 35
    .line 36
    iput-object p8, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->codeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 37
    .line 38
    iput-object p9, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->slotIds:Ljava/util/Set;

    .line 39
    .line 40
    iput-boolean p10, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->annotateImages:Z

    .line 41
    .line 42
    return-void
.end method


# virtual methods
.method public final getAnnotateImages()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->annotateImages:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBlockMode()Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->codeBlockMode:Lcom/swmansion/enriched/markdown/utils/common/CodeBlockStreamingMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getCodeLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->codeLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMarkdown()Ljava/lang/String;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->markdown:Ljava/lang/String;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getMediaMode()Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->mediaMode:Lcom/swmansion/enriched/markdown/utils/common/MediaStreamingMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getSlotIds()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->slotIds:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getStyle()Lcom/swmansion/enriched/markdown/styles/StyleConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->style:Lcom/swmansion/enriched/markdown/styles/StyleConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTableMode()Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->tableMode:Lcom/swmansion/enriched/markdown/utils/common/TableStreamingMode;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTextLinkRegex()Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->textLinkRegex:Lcom/swmansion/enriched/markdown/utils/common/LinkRegexConfig;

    .line 2
    .line 3
    return-object p0
.end method

.method public final isStreaming()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/EnrichedMarkdown$RenderJob;->isStreaming:Z

    .line 2
    .line 3
    return p0
.end method
