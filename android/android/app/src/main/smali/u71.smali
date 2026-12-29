.class public final Lu71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function2;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/image/HybridImageView;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lu71;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lu71;->X:Lcom/margelo/nitro/image/HybridImageView;

    .line 4
    .line 5
    const/4 p1, 0x2

    .line 6
    invoke-direct {p0, p1, p2}, Lht2;-><init>(ILq60;)V

    .line 7
    .line 8
    .line 9
    return-void
.end method


# virtual methods
.method public final create(Ljava/lang/Object;Lq60;)Lq60;
    .locals 1

    .line 1
    iget-byte p1, p0, Lu71;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lu71;->X:Lcom/margelo/nitro/image/HybridImageView;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance p1, Lu71;

    .line 9
    .line 10
    const/4 v0, 0x2

    .line 11
    invoke-direct {p1, p0, p2, v0}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 12
    .line 13
    .line 14
    return-object p1

    .line 15
    :pswitch_0
    new-instance p1, Lu71;

    .line 16
    .line 17
    const/4 v0, 0x1

    .line 18
    invoke-direct {p1, p0, p2, v0}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 19
    .line 20
    .line 21
    return-object p1

    .line 22
    :pswitch_1
    new-instance p1, Lu71;

    .line 23
    .line 24
    const/4 v0, 0x0

    .line 25
    invoke-direct {p1, p0, p2, v0}, Lu71;-><init>(Lcom/margelo/nitro/image/HybridImageView;Lq60;B)V

    .line 26
    .line 27
    .line 28
    return-object p1

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lu71;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    check-cast p1, Lp70;

    .line 6
    .line 7
    check-cast p2, Lq60;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-virtual {p0, p1, p2}, Lu71;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lu71;

    .line 17
    .line 18
    invoke-virtual {p0, v1}, Lu71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    return-object v1

    .line 22
    :pswitch_0
    invoke-virtual {p0, p1, p2}, Lu71;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    check-cast p0, Lu71;

    .line 27
    .line 28
    invoke-virtual {p0, v1}, Lu71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    return-object v1

    .line 32
    :pswitch_1
    invoke-virtual {p0, p1, p2}, Lu71;->create(Ljava/lang/Object;Lq60;)Lq60;

    .line 33
    .line 34
    .line 35
    move-result-object p0

    .line 36
    check-cast p0, Lu71;

    .line 37
    .line 38
    invoke-virtual {p0, v1}, Lu71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 39
    .line 40
    .line 41
    return-object v1

    .line 42
    nop

    .line 43
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lu71;->W:B

    .line 2
    .line 3
    sget-object v1, Ln13;->a:Ln13;

    .line 4
    .line 5
    iget-object p0, p0, Lu71;->X:Lcom/margelo/nitro/image/HybridImageView;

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
    invoke-static {p0}, Lcom/margelo/nitro/image/HybridImageView;->access$updateResizeMode(Lcom/margelo/nitro/image/HybridImageView;)V

    .line 14
    .line 15
    .line 16
    return-object v1

    .line 17
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 18
    .line 19
    .line 20
    invoke-static {p0}, Lcom/margelo/nitro/image/HybridImageView;->access$updateImage(Lcom/margelo/nitro/image/HybridImageView;)V

    .line 21
    .line 22
    .line 23
    return-object v1

    .line 24
    :pswitch_1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 25
    .line 26
    .line 27
    invoke-virtual {p0}, Lcom/margelo/nitro/image/HybridImageView;->getImageView()Le80;

    .line 28
    .line 29
    .line 30
    move-result-object p0

    .line 31
    const/4 p1, 0x0

    .line 32
    invoke-virtual {p0, p1}, Lt8;->setImageDrawable(Landroid/graphics/drawable/Drawable;)V

    .line 33
    .line 34
    .line 35
    return-object v1

    .line 36
    nop

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
