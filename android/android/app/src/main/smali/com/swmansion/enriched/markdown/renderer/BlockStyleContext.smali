.class public final Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# annotations
.annotation system Ldalvik/annotation/MemberClasses;
    value = {
        Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;
    }
.end annotation


# instance fields
.field private accumulatedIndent:I

.field private ancestorMarkerOffset:F

.field private final blockStyleStack:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private blockquoteDepth:I

.field private currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

.field private currentHeadingLevel:I

.field private listDepth:I

.field private listItemMarkerExtra:F

.field private listItemMarkerWidth:Ljava/lang/Float;

.field private listItemNumber:I

.field private final listItemStarts:Ljava/util/List;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private listMarkerExtra:F

.field private listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

.field private final orderedListItemNumbers:Lpa;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lpa;"
        }
    .end annotation
.end field

.field private taskItemCount:I


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockType;->NONE:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 7
    .line 8
    new-instance v0, Lpa;

    .line 9
    .line 10
    invoke-direct {v0}, Lpa;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 14
    .line 15
    new-instance v0, Ljava/util/ArrayList;

    .line 16
    .line 17
    invoke-direct {v0}, Ljava/util/ArrayList;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemStarts:Ljava/util/List;

    .line 21
    .line 22
    new-instance v0, Lpa;

    .line 23
    .line 24
    invoke-direct {v0}, Lpa;-><init>()V

    .line 25
    .line 26
    .line 27
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 28
    .line 29
    return-void
.end method

.method private final pushBlockStyle(Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;I)V
    .locals 5

    .line 1
    new-instance v0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;

    .line 2
    .line 3
    new-instance v1, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 4
    .line 5
    invoke-interface {p2}, Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;->getFontSize()F

    .line 6
    .line 7
    .line 8
    move-result v2

    .line 9
    invoke-interface {p2}, Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;->getFontFamily()Ljava/lang/String;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-interface {p2}, Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;->getFontWeight()Ljava/lang/String;

    .line 14
    .line 15
    .line 16
    move-result-object v4

    .line 17
    invoke-interface {p2}, Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;->getColor()I

    .line 18
    .line 19
    .line 20
    move-result p2

    .line 21
    invoke-direct {v1, v2, v3, v4, p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyle;-><init>(FLjava/lang/String;Ljava/lang/String;I)V

    .line 22
    .line 23
    .line 24
    invoke-direct {v0, p1, v1, p3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;-><init>(Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/renderer/BlockStyle;I)V

    .line 25
    .line 26
    .line 27
    iget-object p2, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 28
    .line 29
    invoke-virtual {p2, v0}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 33
    .line 34
    iput p3, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentHeadingLevel:I

    .line 35
    .line 36
    return-void
.end method

.method public static synthetic pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V
    .locals 0

    .line 1
    and-int/lit8 p4, p4, 0x4

    .line 2
    .line 3
    if-eqz p4, :cond_0

    .line 4
    .line 5
    const/4 p3, 0x0

    .line 6
    :cond_0
    invoke-direct {p0, p1, p2, p3}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle(Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public static synthetic resetListItemNumber$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;IILjava/lang/Object;)V
    .locals 0

    .line 1
    const/4 p3, 0x1

    .line 2
    and-int/2addr p2, p3

    .line 3
    if-eqz p2, :cond_0

    .line 4
    .line 5
    move p1, p3

    .line 6
    :cond_0
    invoke-virtual {p0, p1}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->resetListItemNumber(I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final clearListStyle()V
    .locals 1

    .line 1
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->popBlockStyle()V

    .line 2
    .line 3
    .line 4
    iget v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listDepth:I

    .line 5
    .line 6
    if-nez v0, :cond_0

    .line 7
    .line 8
    const/4 v0, 0x0

    .line 9
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 10
    .line 11
    const/4 v0, 0x0

    .line 12
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 13
    .line 14
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 15
    .line 16
    invoke-virtual {p0}, Lpa;->clear()V

    .line 17
    .line 18
    .line 19
    :cond_0
    return-void
.end method

.method public final currentBlockStyleOrNull()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 2
    .line 3
    invoke-virtual {p0}, Lpa;->g()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;->getBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0

    .line 16
    :cond_0
    const/4 p0, 0x0

    .line 17
    return-object p0
.end method

.method public final getAccumulatedIndent()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->accumulatedIndent:I

    .line 2
    .line 3
    return p0
.end method

.method public final getAncestorMarkerOffset()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->ancestorMarkerOffset:F

    .line 2
    .line 3
    return p0
.end method

.method public final getBlockquoteDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockquoteDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getCurrentBlockType()Lcom/swmansion/enriched/markdown/renderer/BlockType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getListDepth()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listDepth:I

    .line 2
    .line 3
    return p0
.end method

.method public final getListItemMarkerExtra()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerExtra:F

    .line 2
    .line 3
    return p0
.end method

.method public final getListItemMarkerWidth()Ljava/lang/Float;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerWidth:Ljava/lang/Float;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getListItemNumber()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 2
    .line 3
    return p0
.end method

.method public final getListItemStarts()Ljava/util/List;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/List<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemStarts:Ljava/util/List;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getListMarkerExtra()F
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listMarkerExtra:F

    .line 2
    .line 3
    return p0
.end method

.method public final getListType()Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getTaskItemCount()I
    .locals 0

    .line 1
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->taskItemCount:I

    .line 2
    .line 3
    return p0
.end method

.method public final incrementListItemNumber()V
    .locals 1

    .line 1
    iget v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 2
    .line 3
    add-int/lit8 v0, v0, 0x1

    .line 4
    .line 5
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 6
    .line 7
    return-void
.end method

.method public final popBlockStyle()V
    .locals 2

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 10
    .line 11
    invoke-virtual {v0}, Lpa;->removeLast()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    :cond_0
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 15
    .line 16
    invoke-virtual {v0}, Lpa;->g()Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object v0

    .line 20
    check-cast v0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;

    .line 21
    .line 22
    if-eqz v0, :cond_1

    .line 23
    .line 24
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;->getBlockType()Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 29
    .line 30
    invoke-virtual {v0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;->getHeadingLevel()I

    .line 31
    .line 32
    .line 33
    move-result v0

    .line 34
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentHeadingLevel:I

    .line 35
    .line 36
    return-void

    .line 37
    :cond_1
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockType;->NONE:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 38
    .line 39
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 40
    .line 41
    const/4 v0, 0x0

    .line 42
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentHeadingLevel:I

    .line 43
    .line 44
    return-void
.end method

.method public final popOrderedListItemNumber()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 2
    .line 3
    invoke-interface {v0}, Ljava/util/Collection;->isEmpty()Z

    .line 4
    .line 5
    .line 6
    move-result v0

    .line 7
    if-nez v0, :cond_0

    .line 8
    .line 9
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 10
    .line 11
    invoke-virtual {v0}, Lpa;->removeLast()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object v0

    .line 15
    check-cast v0, Ljava/lang/Number;

    .line 16
    .line 17
    invoke-virtual {v0}, Ljava/lang/Number;->intValue()I

    .line 18
    .line 19
    .line 20
    move-result v0

    .line 21
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 22
    .line 23
    :cond_0
    return-void
.end method

.method public final pushOrderedListItemNumber()V
    .locals 1

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 2
    .line 3
    iget p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 4
    .line 5
    invoke-static {p0}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object p0

    .line 9
    invoke-virtual {v0, p0}, Lpa;->addLast(Ljava/lang/Object;)V

    .line 10
    .line 11
    .line 12
    return-void
.end method

.method public final requireBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 2
    .line 3
    invoke-virtual {p0}, Lpa;->g()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;

    .line 8
    .line 9
    if-eqz p0, :cond_0

    .line 10
    .line 11
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleEntry;->getBlockStyle()Lcom/swmansion/enriched/markdown/renderer/BlockStyle;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    if-eqz p0, :cond_0

    .line 16
    .line 17
    return-object p0

    .line 18
    :cond_0
    const-string p0, "BlockStyle is null. Inline renderers must be used within a block context."

    .line 19
    .line 20
    invoke-static {p0}, Lyt2;->d(Ljava/lang/String;)V

    .line 21
    .line 22
    .line 23
    const/4 p0, 0x0

    .line 24
    return-object p0
.end method

.method public final resetForNewRender()V
    .locals 3

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockStyleStack:Lpa;

    .line 2
    .line 3
    invoke-virtual {v0}, Lpa;->clear()V

    .line 4
    .line 5
    .line 6
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockType;->NONE:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 7
    .line 8
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentBlockType:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 9
    .line 10
    const/4 v0, 0x0

    .line 11
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->currentHeadingLevel:I

    .line 12
    .line 13
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockquoteDepth:I

    .line 14
    .line 15
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listDepth:I

    .line 16
    .line 17
    const/4 v1, 0x0

    .line 18
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 19
    .line 20
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 21
    .line 22
    const/4 v2, 0x0

    .line 23
    iput v2, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listMarkerExtra:F

    .line 24
    .line 25
    iput v2, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->ancestorMarkerOffset:F

    .line 26
    .line 27
    iput v2, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerExtra:F

    .line 28
    .line 29
    iput-object v1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerWidth:Ljava/lang/Float;

    .line 30
    .line 31
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->taskItemCount:I

    .line 32
    .line 33
    iput v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->accumulatedIndent:I

    .line 34
    .line 35
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemStarts:Ljava/util/List;

    .line 36
    .line 37
    invoke-interface {v0}, Ljava/util/List;->clear()V

    .line 38
    .line 39
    .line 40
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->orderedListItemNumbers:Lpa;

    .line 41
    .line 42
    invoke-virtual {p0}, Lpa;->clear()V

    .line 43
    .line 44
    .line 45
    return-void
.end method

.method public final resetListItemNumber(I)V
    .locals 0

    .line 1
    add-int/lit8 p1, p1, -0x1

    .line 2
    .line 3
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 4
    .line 5
    return-void
.end method

.method public final setAccumulatedIndent(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->accumulatedIndent:I

    .line 2
    .line 3
    return-void
.end method

.method public final setAncestorMarkerOffset(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->ancestorMarkerOffset:F

    .line 2
    .line 3
    return-void
.end method

.method public final setBlockquoteDepth(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->blockquoteDepth:I

    .line 2
    .line 3
    return-void
.end method

.method public final setBlockquoteStyle(Lcom/swmansion/enriched/markdown/styles/BlockquoteStyle;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v1, Lcom/swmansion/enriched/markdown/renderer/BlockType;->BLOCKQUOTE:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 5
    .line 6
    const/4 v4, 0x4

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    move-object v0, p0

    .line 10
    move-object v2, p1

    .line 11
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final setCodeBlockStyle(Lcom/swmansion/enriched/markdown/styles/CodeBlockStyle;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v1, Lcom/swmansion/enriched/markdown/renderer/BlockType;->CODE_BLOCK:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 5
    .line 6
    const/4 v4, 0x4

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    move-object v0, p0

    .line 10
    move-object v2, p1

    .line 11
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final setHeadingStyle(Lcom/swmansion/enriched/markdown/styles/HeadingStyle;I)V
    .locals 1

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockType;->HEADING:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 5
    .line 6
    invoke-direct {p0, v0, p1, p2}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle(Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;I)V

    .line 7
    .line 8
    .line 9
    return-void
.end method

.method public final setListDepth(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listDepth:I

    .line 2
    .line 3
    return-void
.end method

.method public final setListItemMarkerExtra(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerExtra:F

    .line 2
    .line 3
    return-void
.end method

.method public final setListItemMarkerWidth(Ljava/lang/Float;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemMarkerWidth:Ljava/lang/Float;

    .line 2
    .line 3
    return-void
.end method

.method public final setListItemNumber(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listItemNumber:I

    .line 2
    .line 3
    return-void
.end method

.method public final setListMarkerExtra(F)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listMarkerExtra:F

    .line 2
    .line 3
    return-void
.end method

.method public final setListType(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 2
    .line 3
    return-void
.end method

.method public final setOrderedListStyle(Lcom/swmansion/enriched/markdown/styles/ListStyle;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->ORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 7
    .line 8
    sget-object v2, Lcom/swmansion/enriched/markdown/renderer/BlockType;->ORDERED_LIST:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 9
    .line 10
    const/4 v5, 0x4

    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v4, 0x0

    .line 13
    move-object v1, p0

    .line 14
    move-object v3, p1

    .line 15
    invoke-static/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method

.method public final setParagraphStyle(Lcom/swmansion/enriched/markdown/styles/ParagraphStyle;)V
    .locals 6

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v1, Lcom/swmansion/enriched/markdown/renderer/BlockType;->PARAGRAPH:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 5
    .line 6
    const/4 v4, 0x4

    .line 7
    const/4 v5, 0x0

    .line 8
    const/4 v3, 0x0

    .line 9
    move-object v0, p0

    .line 10
    move-object v2, p1

    .line 11
    invoke-static/range {v0 .. v5}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public final setTaskItemCount(I)V
    .locals 0

    .line 1
    iput p1, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->taskItemCount:I

    .line 2
    .line 3
    return-void
.end method

.method public final setUnorderedListStyle(Lcom/swmansion/enriched/markdown/styles/ListStyle;)V
    .locals 7

    .line 1
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;->UNORDERED:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->listType:Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext$ListType;

    .line 7
    .line 8
    sget-object v2, Lcom/swmansion/enriched/markdown/renderer/BlockType;->UNORDERED_LIST:Lcom/swmansion/enriched/markdown/renderer/BlockType;

    .line 9
    .line 10
    const/4 v5, 0x4

    .line 11
    const/4 v6, 0x0

    .line 12
    const/4 v4, 0x0

    .line 13
    move-object v1, p0

    .line 14
    move-object v3, p1

    .line 15
    invoke-static/range {v1 .. v6}, Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;->pushBlockStyle$default(Lcom/swmansion/enriched/markdown/renderer/BlockStyleContext;Lcom/swmansion/enriched/markdown/renderer/BlockType;Lcom/swmansion/enriched/markdown/styles/BaseBlockStyle;IILjava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    return-void
.end method
