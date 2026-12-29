.class public final synthetic Lv71;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/image/HybridImageLoaderFactory;

.field public final synthetic Y:Ljava/lang/String;


# direct methods
.method public synthetic constructor <init>(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lv71;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lv71;->X:Lcom/margelo/nitro/image/HybridImageLoaderFactory;

    .line 4
    .line 5
    iput-object p2, p0, Lv71;->Y:Ljava/lang/String;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lv71;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lv71;->Y:Ljava/lang/String;

    .line 4
    .line 5
    iget-object p0, p0, Lv71;->X:Lcom/margelo/nitro/image/HybridImageLoaderFactory;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-static {p0, v1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->m(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    return-object p0

    .line 15
    :pswitch_0
    invoke-static {p0, v1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->p(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    return-object p0

    .line 20
    :pswitch_1
    invoke-static {p0, v1}, Lcom/margelo/nitro/image/HybridImageLoaderFactory;->n(Lcom/margelo/nitro/image/HybridImageLoaderFactory;Ljava/lang/String;)Lcom/margelo/nitro/core/Promise;

    .line 21
    .line 22
    .line 23
    move-result-object p0

    .line 24
    return-object p0

    .line 25
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
