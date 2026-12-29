.class public final Ls71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/image/HybridImageFactory;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/image/HybridImageFactory;Ljava/lang/String;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p4, p0, Ls71;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Ls71;->X:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 4
    .line 5
    iput-object p2, p0, Ls71;->Y:Ljava/lang/String;

    .line 6
    .line 7
    const/4 p1, 0x1

    .line 8
    invoke-direct {p0, p1, p3}, Lht2;-><init>(ILq60;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 3

    .line 1
    iget-byte v0, p0, Ls71;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ls71;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Ls71;->X:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v0, Ls71;

    .line 11
    .line 12
    const/4 v2, 0x1

    .line 13
    invoke-direct {v0, p0, v1, p1, v2}, Ls71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;Ljava/lang/String;Lq60;B)V

    .line 14
    .line 15
    .line 16
    return-object v0

    .line 17
    :pswitch_0
    new-instance v0, Ls71;

    .line 18
    .line 19
    const/4 v2, 0x0

    .line 20
    invoke-direct {v0, p0, v1, p1, v2}, Ls71;-><init>(Lcom/margelo/nitro/image/HybridImageFactory;Ljava/lang/String;Lq60;B)V

    .line 21
    .line 22
    .line 23
    return-object v0

    .line 24
    nop

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ls71;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lq60;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-virtual {p0, p1}, Ls71;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Ls71;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Ls71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Ls71;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Ls71;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Ls71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    return-object p0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Ls71;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Ls71;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Ls71;->X:Lcom/margelo/nitro/image/HybridImageFactory;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 11
    .line 12
    .line 13
    invoke-virtual {p0, v1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromResources(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 14
    .line 15
    .line 16
    move-result-object p0

    .line 17
    return-object p0

    .line 18
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    invoke-virtual {p0, v1}, Lcom/margelo/nitro/image/HybridImageFactory;->loadFromFile(Ljava/lang/String;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    nop

    .line 27
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
