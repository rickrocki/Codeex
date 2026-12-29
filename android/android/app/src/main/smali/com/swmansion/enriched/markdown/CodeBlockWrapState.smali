.class public final Lcom/swmansion/enriched/markdown/CodeBlockWrapState;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private final codeBlockViews:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private enabled:Z

.field private indices:Ljava/util/Set;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation
.end field

.field private lastMarkdownProp:Ljava/lang/String;

.field private final onHeightChanged:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field

.field private final viewTag:Lsy0;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lsy0;"
        }
    .end annotation
.end field


# direct methods
.method public constructor <init>(Lsy0;Lsy0;Lsy0;)V
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Lsy0;",
            "Lsy0;",
            "Lsy0;",
            ")V"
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
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 8
    .line 9
    .line 10
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->viewTag:Lsy0;

    .line 14
    .line 15
    iput-object p2, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->codeBlockViews:Lsy0;

    .line 16
    .line 17
    iput-object p3, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->onHeightChanged:Lsy0;

    .line 18
    .line 19
    const/4 p1, 0x1

    .line 20
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 21
    .line 22
    sget-object p1, Lyk0;->W:Lyk0;

    .line 23
    .line 24
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 25
    .line 26
    const-string p1, ""

    .line 27
    .line 28
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->lastMarkdownProp:Ljava/lang/String;

    .line 29
    .line 30
    return-void
.end method

.method public static final synthetic access$toggle(Lcom/swmansion/enriched/markdown/CodeBlockWrapState;Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 0

    .line 1
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->toggle(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V

    .line 2
    .line 3
    .line 4
    return-void
.end method

.method private final toggle(Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;)V
    .locals 3

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 2
    .line 3
    if-eqz v0, :cond_0

    .line 4
    .line 5
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->codeBlockViews:Lsy0;

    .line 6
    .line 7
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    check-cast v0, Luj2;

    .line 12
    .line 13
    invoke-static {v0, p1}, Lxj2;->e(Luj2;Ljava/lang/Object;)I

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-gez p1, :cond_1

    .line 18
    .line 19
    :cond_0
    return-void

    .line 20
    :cond_1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 21
    .line 22
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 23
    .line 24
    .line 25
    move-result-object v1

    .line 26
    invoke-interface {v0, v1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 27
    .line 28
    .line 29
    move-result v0

    .line 30
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 31
    .line 32
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    if-eqz v0, :cond_2

    .line 37
    .line 38
    invoke-static {v1, p1}, Lwk2;->g(Ljava/util/Set;Ljava/lang/Object;)Ljava/util/LinkedHashSet;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    goto :goto_0

    .line 43
    :cond_2
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    new-instance v0, Ljava/util/LinkedHashSet;

    .line 47
    .line 48
    invoke-interface {v1}, Ljava/util/Set;->size()I

    .line 49
    .line 50
    .line 51
    move-result v2

    .line 52
    add-int/lit8 v2, v2, 0x1

    .line 53
    .line 54
    invoke-static {v2}, Lfp1;->d(I)I

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    invoke-direct {v0, v2}, Ljava/util/LinkedHashSet;-><init>(I)V

    .line 59
    .line 60
    .line 61
    invoke-virtual {v0, v1}, Ljava/util/AbstractCollection;->addAll(Ljava/util/Collection;)Z

    .line 62
    .line 63
    .line 64
    invoke-virtual {v0, p1}, Ljava/util/AbstractCollection;->add(Ljava/lang/Object;)Z

    .line 65
    .line 66
    .line 67
    move-object p1, v0

    .line 68
    :goto_0
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->write(Ljava/util/Set;)V

    .line 69
    .line 70
    .line 71
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->sync()V

    .line 72
    .line 73
    .line 74
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->onHeightChanged:Lsy0;

    .line 75
    .line 76
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 77
    .line 78
    .line 79
    return-void
.end method

.method private final write(Ljava/util/Set;)V
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "(",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;)V"
        }
    .end annotation

    .line 1
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 2
    .line 3
    sget-object v0, Lcom/swmansion/enriched/markdown/MeasurementStore;->INSTANCE:Lcom/swmansion/enriched/markdown/MeasurementStore;

    .line 4
    .line 5
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->viewTag:Lsy0;

    .line 6
    .line 7
    invoke-interface {p0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    check-cast p0, Ljava/lang/Number;

    .line 12
    .line 13
    invoke-virtual {p0}, Ljava/lang/Number;->intValue()I

    .line 14
    .line 15
    .line 16
    move-result p0

    .line 17
    invoke-virtual {v0, p0, p1}, Lcom/swmansion/enriched/markdown/MeasurementStore;->updateWrappedCodeBlocks(ILjava/util/Set;)V

    .line 18
    .line 19
    .line 20
    return-void
.end method


# virtual methods
.method public final getEnabled()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getIndices()Ljava/util/Set;
    .locals 0
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "()",
            "Ljava/util/Set<",
            "Ljava/lang/Integer;",
            ">;"
        }
    .end annotation

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 2
    .line 3
    return-object p0
.end method

.method public final onMarkdownProp(Ljava/lang/String;Ljava/lang/String;)Z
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->lastMarkdownProp:Ljava/lang/String;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->lastMarkdownProp:Ljava/lang/String;

    .line 10
    .line 11
    iget-object v1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 12
    .line 13
    invoke-interface {v1}, Ljava/util/Set;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result v1

    .line 17
    if-nez v1, :cond_0

    .line 18
    .line 19
    invoke-virtual {p1, p2}, Ljava/lang/Object;->equals(Ljava/lang/Object;)Z

    .line 20
    .line 21
    .line 22
    move-result p2

    .line 23
    if-nez p2, :cond_0

    .line 24
    .line 25
    invoke-static {v0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapStateKt;->keepsCodeBlockWrapState(Ljava/lang/String;Ljava/lang/String;)Z

    .line 26
    .line 27
    .line 28
    move-result p1

    .line 29
    if-nez p1, :cond_0

    .line 30
    .line 31
    sget-object p1, Lyk0;->W:Lyk0;

    .line 32
    .line 33
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->write(Ljava/util/Set;)V

    .line 34
    .line 35
    .line 36
    const/4 p0, 0x1

    .line 37
    return p0

    .line 38
    :cond_0
    const/4 p0, 0x0

    .line 39
    return p0
.end method

.method public final setEnabled(Z)Z
    .locals 2

    .line 1
    iget-boolean v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 2
    .line 3
    const/4 v1, 0x0

    .line 4
    if-ne v0, p1, :cond_0

    .line 5
    .line 6
    return v1

    .line 7
    :cond_0
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 8
    .line 9
    if-nez p1, :cond_1

    .line 10
    .line 11
    iget-object p1, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 12
    .line 13
    invoke-interface {p1}, Ljava/util/Collection;->isEmpty()Z

    .line 14
    .line 15
    .line 16
    move-result p1

    .line 17
    if-nez p1, :cond_1

    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    :cond_1
    if-eqz v1, :cond_2

    .line 21
    .line 22
    sget-object p1, Lyk0;->W:Lyk0;

    .line 23
    .line 24
    invoke-direct {p0, p1}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->write(Ljava/util/Set;)V

    .line 25
    .line 26
    .line 27
    :cond_2
    invoke-virtual {p0}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->sync()V

    .line 28
    .line 29
    .line 30
    return v1
.end method

.method public final sync()V
    .locals 6

    .line 1
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->codeBlockViews:Lsy0;

    .line 2
    .line 3
    invoke-interface {v0}, Lsy0;->invoke()Ljava/lang/Object;

    .line 4
    .line 5
    .line 6
    move-result-object v0

    .line 7
    check-cast v0, Luj2;

    .line 8
    .line 9
    invoke-interface {v0}, Luj2;->iterator()Ljava/util/Iterator;

    .line 10
    .line 11
    .line 12
    move-result-object v0

    .line 13
    const/4 v1, 0x0

    .line 14
    move v2, v1

    .line 15
    :goto_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 16
    .line 17
    .line 18
    move-result v3

    .line 19
    if-eqz v3, :cond_2

    .line 20
    .line 21
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    add-int/lit8 v4, v2, 0x1

    .line 26
    .line 27
    if-ltz v2, :cond_1

    .line 28
    .line 29
    check-cast v3, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;

    .line 30
    .line 31
    new-instance v5, Lcom/swmansion/enriched/markdown/CodeBlockWrapState$sync$1$1;

    .line 32
    .line 33
    invoke-direct {v5, p0}, Lcom/swmansion/enriched/markdown/CodeBlockWrapState$sync$1$1;-><init>(Ljava/lang/Object;)V

    .line 34
    .line 35
    .line 36
    invoke-virtual {v3, v5}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setOnWrapToggle(Lkotlin/jvm/functions/Function1;)V

    .line 37
    .line 38
    .line 39
    iget-boolean v5, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 40
    .line 41
    invoke-virtual {v3, v5}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setShowsWrapButton(Z)V

    .line 42
    .line 43
    .line 44
    iget-boolean v5, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->enabled:Z

    .line 45
    .line 46
    if-eqz v5, :cond_0

    .line 47
    .line 48
    iget-object v5, p0, Lcom/swmansion/enriched/markdown/CodeBlockWrapState;->indices:Ljava/util/Set;

    .line 49
    .line 50
    invoke-static {v2}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 51
    .line 52
    .line 53
    move-result-object v2

    .line 54
    invoke-interface {v5, v2}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result v2

    .line 58
    if-eqz v2, :cond_0

    .line 59
    .line 60
    const/4 v2, 0x1

    .line 61
    goto :goto_1

    .line 62
    :cond_0
    move v2, v1

    .line 63
    :goto_1
    invoke-virtual {v3, v2}, Lcom/swmansion/enriched/markdown/segments/CodeBlockContainerView;->setWrapped(Z)V

    .line 64
    .line 65
    .line 66
    move v2, v4

    .line 67
    goto :goto_0

    .line 68
    :cond_1
    invoke-static {}, Lq20;->l()V

    .line 69
    .line 70
    .line 71
    const/4 p0, 0x0

    .line 72
    throw p0

    .line 73
    :cond_2
    return-void
.end method
