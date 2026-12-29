.class public final Lq71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/margelo/nitro/image/HybridImageFactory;

.field public final synthetic X:D

.field public final synthetic Y:D

.field public final synthetic Z:Z

.field public final synthetic a0:Lcom/margelo/nitro/image/Color;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/image/HybridImageFactory;DDZLcom/margelo/nitro/image/Color;Lq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lq71;->W:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 2
    .line 3
    iput-wide p2, p0, Lq71;->X:D

    .line 4
    .line 5
    iput-wide p4, p0, Lq71;->Y:D

    .line 6
    .line 7
    iput-boolean p6, p0, Lq71;->Z:Z

    .line 8
    .line 9
    iput-object p7, p0, Lq71;->a0:Lcom/margelo/nitro/image/Color;

    .line 10
    .line 11
    const/4 p1, 0x1

    .line 12
    invoke-direct {p0, p1, p8}, Lht2;-><init>(ILq60;)V

    .line 13
    .line 14
    .line 15
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 9

    .line 1
    new-instance v0, Lq71;

    .line 2
    .line 3
    iget-boolean v6, p0, Lq71;->Z:Z

    .line 4
    .line 5
    iget-object v7, p0, Lq71;->a0:Lcom/margelo/nitro/image/Color;

    .line 6
    .line 7
    iget-object v1, p0, Lq71;->W:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 8
    .line 9
    iget-wide v2, p0, Lq71;->X:D

    .line 10
    .line 11
    iget-wide v4, p0, Lq71;->Y:D

    .line 12
    .line 13
    move-object v8, p1

    .line 14
    invoke-direct/range {v0 .. v8}, Lq71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;DDZLcom/margelo/nitro/image/Color;Lq60;)V

    .line 15
    .line 16
    .line 17
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lq71;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lq71;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lq71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 7

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-boolean v5, p0, Lq71;->Z:Z

    .line 5
    .line 6
    iget-object v6, p0, Lq71;->a0:Lcom/margelo/nitro/image/Color;

    .line 7
    .line 8
    iget-object v0, p0, Lq71;->W:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 9
    .line 10
    iget-wide v1, p0, Lq71;->X:D

    .line 11
    .line 12
    iget-wide v3, p0, Lq71;->Y:D

    .line 13
    .line 14
    invoke-virtual/range {v0 .. v6}, Lcom/margelo/nitro/image/HybridImageFactory;->createBlankImage(DDZLcom/margelo/nitro/image/Color;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 15
    .line 16
    .line 17
    move-result-object p0

    .line 18
    return-object p0
.end method
