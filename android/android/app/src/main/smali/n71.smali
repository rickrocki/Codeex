.class public final Ln71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/margelo/nitro/image/HybridImage;

.field public final synthetic X:D

.field public final synthetic Y:D


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/image/HybridImage;DDLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Ln71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 2
    .line 3
    iput-wide p2, p0, Ln71;->X:D

    .line 4
    .line 5
    iput-wide p4, p0, Ln71;->Y:D

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Ln71;

    .line 2
    .line 3
    iget-wide v2, p0, Ln71;->X:D

    .line 4
    .line 5
    iget-wide v4, p0, Ln71;->Y:D

    .line 6
    .line 7
    iget-object v1, p0, Ln71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 8
    .line 9
    move-object v6, p1

    .line 10
    invoke-direct/range {v0 .. v6}, Ln71;-><init>(Lcom/margelo/nitro/image/HybridImage;DDLq60;)V

    .line 11
    .line 12
    .line 13
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Ln71;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Ln71;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Ln71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 4

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-wide v0, p0, Ln71;->X:D

    .line 5
    .line 6
    iget-wide v2, p0, Ln71;->Y:D

    .line 7
    .line 8
    iget-object p0, p0, Ln71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 9
    .line 10
    invoke-virtual {p0, v0, v1, v2, v3}, Lcom/margelo/nitro/image/HybridImage;->resize(DD)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0
.end method
