.class public final Lm71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/margelo/nitro/image/HybridImage;

.field public final synthetic X:Lcom/margelo/nitro/image/HybridImageSpec;

.field public final synthetic Y:D

.field public final synthetic Z:D

.field public final synthetic a0:D

.field public final synthetic b0:D


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/image/HybridImage;Lcom/margelo/nitro/image/HybridImageSpec;DDDDLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lm71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 2
    .line 3
    iput-object p2, p0, Lm71;->X:Lcom/margelo/nitro/image/HybridImageSpec;

    .line 4
    .line 5
    iput-wide p3, p0, Lm71;->Y:D

    .line 6
    .line 7
    iput-wide p5, p0, Lm71;->Z:D

    .line 8
    .line 9
    iput-wide p7, p0, Lm71;->a0:D

    .line 10
    .line 11
    iput-wide p9, p0, Lm71;->b0:D

    .line 12
    .line 13
    const/4 p1, 0x1

    .line 14
    invoke-direct {p0, p1, p11}, Lht2;-><init>(ILq60;)V

    .line 15
    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 12

    .line 1
    new-instance v0, Lm71;

    .line 2
    .line 3
    iget-wide v7, p0, Lm71;->a0:D

    .line 4
    .line 5
    iget-wide v9, p0, Lm71;->b0:D

    .line 6
    .line 7
    iget-object v1, p0, Lm71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 8
    .line 9
    iget-object v2, p0, Lm71;->X:Lcom/margelo/nitro/image/HybridImageSpec;

    .line 10
    .line 11
    iget-wide v3, p0, Lm71;->Y:D

    .line 12
    .line 13
    iget-wide v5, p0, Lm71;->Z:D

    .line 14
    .line 15
    move-object v11, p1

    .line 16
    invoke-direct/range {v0 .. v11}, Lm71;-><init>(Lcom/margelo/nitro/image/HybridImage;Lcom/margelo/nitro/image/HybridImageSpec;DDDDLq60;)V

    .line 17
    .line 18
    .line 19
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lm71;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lm71;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lm71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    move-result-object p0

    .line 15
    return-object p0
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 10

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-wide v6, p0, Lm71;->a0:D

    .line 5
    .line 6
    iget-wide v8, p0, Lm71;->b0:D

    .line 7
    .line 8
    iget-object v0, p0, Lm71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 9
    .line 10
    iget-object v1, p0, Lm71;->X:Lcom/margelo/nitro/image/HybridImageSpec;

    .line 11
    .line 12
    iget-wide v2, p0, Lm71;->Y:D

    .line 13
    .line 14
    iget-wide v4, p0, Lm71;->Z:D

    .line 15
    .line 16
    invoke-virtual/range {v0 .. v9}, Lcom/margelo/nitro/image/HybridImage;->renderInto(Lcom/margelo/nitro/image/HybridImageSpec;DDDD)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
