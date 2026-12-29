.class final Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/EnclosingClass;
    value = Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator;
.end annotation

.annotation system Ldalvik/annotation/InnerClass;
    accessFlags = 0x1a
    name = "GeneratorState"
.end annotation


# instance fields
.field private blockquoteDepth:I

.field private final codeBlockLines:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation
.end field

.field private inBlockquote:Z

.field private inCodeBlock:Z

.field private listDepth:I

.field private final openListTypes:Ljava/util/ArrayList;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/ArrayList<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation
.end field

.field private previousWasBlockquote:Z

.field private previousWasCodeBlock:Z


# direct methods
.method public constructor <init>()V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    new-instance v0, Ljava/util/ArrayList;

    .line 5
    .line 6
    const/16 v1, 0x10

    .line 7
    .line 8
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 9
    .line 10
    .line 11
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->codeBlockLines:Ljava/util/ArrayList;

    .line 12
    .line 13
    const/4 v0, -0x1

    .line 14
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->blockquoteDepth:I

    .line 15
    .line 16
    iput v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->listDepth:I

    .line 17
    .line 18
    new-instance v0, Ljava/util/ArrayList;

    .line 19
    .line 20
    const/4 v1, 0x4

    .line 21
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(I)V

    .line 22
    .line 23
    .line 24
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->openListTypes:Ljava/util/ArrayList;

    .line 25
    .line 26
    return-void
.end method


# virtual methods
.method public final getBlockquoteDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->blockquoteDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCodeBlockLines()Ljava/util/ArrayList;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/ArrayList<",
            "Ljava/lang/String;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->codeBlockLines:Ljava/util/ArrayList;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getInBlockquote()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->inBlockquote:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getInCodeBlock()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->inCodeBlock:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getListDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->listDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getOpenListTypes()Ljava/util/ArrayList;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/ArrayList<",
            "Ljava/lang/Boolean;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->openListTypes:Ljava/util/ArrayList;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getPreviousWasBlockquote()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->previousWasBlockquote:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPreviousWasCodeBlock()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->previousWasCodeBlock:Z

    .line 2
    .line 3
    return p0
.end method

.method public final setBlockquoteDepth(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->blockquoteDepth:I

    .line 2
    .line 3
    return-void
.end method

.method public final setInBlockquote(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->inBlockquote:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setInCodeBlock(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->inCodeBlock:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setListDepth(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->listDepth:I

    .line 2
    .line 3
    return-void
.end method

.method public final setPreviousWasBlockquote(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->previousWasBlockquote:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setPreviousWasCodeBlock(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/utils/text/conversion/HTMLGenerator$GeneratorState;->previousWasCodeBlock:Z

    .line 2
    .line 3
    return-void
.end method
