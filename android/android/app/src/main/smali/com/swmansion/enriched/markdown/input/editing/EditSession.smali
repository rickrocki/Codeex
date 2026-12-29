.class public final Lcom/swmansion/enriched/markdown/input/editing/EditSession;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field private didTextChangeRecently:Z

.field private isTextChanging:Z

.field private phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;


# direct methods
.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 5
    .line 6
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final getDidTextChangeRecently()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->didTextChangeRecently:Z

    .line 2
    .line 3
    return p0
.end method

.method public final getPhase()Lcom/swmansion/enriched/markdown/input/editing/EditPhase;
    .locals 0

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 2
    .line 3
    return-object p0
.end method

.method public final getShouldSuppressAnchorSync()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 2
    .line 3
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->ManagingAnchors:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 4
    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final getShouldSuppressEvents()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 2
    .line 3
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Importing:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 4
    .line 5
    if-ne p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final getShouldSuppressTextWatcher()Z
    .locals 1

    .line 1
    iget-object p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 2
    .line 3
    sget-object v0, Lcom/swmansion/enriched/markdown/input/editing/EditPhase;->Idle:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 4
    .line 5
    if-eq p0, v0, :cond_0

    .line 6
    .line 7
    const/4 p0, 0x1

    .line 8
    return p0

    .line 9
    :cond_0
    const/4 p0, 0x0

    .line 10
    return p0
.end method

.method public final isTextChanging()Z
    .locals 0

    .line 1
    iget-boolean p0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->isTextChanging:Z

    .line 2
    .line 3
    return p0
.end method

.method public final scoped(Lcom/swmansion/enriched/markdown/input/editing/EditPhase;Lsy0;)Ljava/lang/Object;
    .locals 1
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "<T:",
            "Ljava/lang/Object;",
            ">(",
            "Lcom/swmansion/enriched/markdown/input/editing/EditPhase;",
            "Lsy0;",
            ")TT;"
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
    iget-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 8
    .line 9
    iput-object p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 10
    .line 11
    :try_start_0
    invoke-interface {p2}, Lsy0;->invoke()Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 15
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 16
    .line 17
    return-object p1

    .line 18
    :catchall_0
    move-exception p1

    .line 19
    iput-object v0, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->phase:Lcom/swmansion/enriched/markdown/input/editing/EditPhase;

    .line 20
    .line 21
    throw p1
.end method

.method public final setDidTextChangeRecently(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->didTextChangeRecently:Z

    .line 2
    .line 3
    return-void
.end method

.method public final setTextChanging(Z)V
    .locals 0

    .line 1
    iput-boolean p1, p0, Lcom/swmansion/enriched/markdown/input/editing/EditSession;->isTextChanging:Z

    .line 2
    .line 3
    return-void
.end method
