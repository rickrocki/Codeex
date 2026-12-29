.class public final Lp71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:Lcom/margelo/nitro/image/HybridImage;

.field public final synthetic X:Ljava/lang/String;

.field public final synthetic Y:Lcom/margelo/nitro/image/ImageFormat;

.field public final synthetic Z:D


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/image/HybridImage;Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;DLq60;)V
    .locals 0

    .line 1
    iput-object p1, p0, Lp71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 2
    .line 3
    iput-object p2, p0, Lp71;->X:Ljava/lang/String;

    .line 4
    .line 5
    iput-object p3, p0, Lp71;->Y:Lcom/margelo/nitro/image/ImageFormat;

    .line 6
    .line 7
    iput-wide p4, p0, Lp71;->Z:D

    .line 8
    .line 9
    const/4 p1, 0x1

    .line 10
    invoke-direct {p0, p1, p6}, Lht2;-><init>(ILq60;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 7

    .line 1
    new-instance v0, Lp71;

    .line 2
    .line 3
    iget-object v3, p0, Lp71;->Y:Lcom/margelo/nitro/image/ImageFormat;

    .line 4
    .line 5
    iget-wide v4, p0, Lp71;->Z:D

    .line 6
    .line 7
    iget-object v1, p0, Lp71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 8
    .line 9
    iget-object v2, p0, Lp71;->X:Ljava/lang/String;

    .line 10
    .line 11
    move-object v6, p1

    .line 12
    invoke-direct/range {v0 .. v6}, Lp71;-><init>(Lcom/margelo/nitro/image/HybridImage;Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;DLq60;)V

    .line 13
    .line 14
    .line 15
    return-object v0
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 0

    .line 1
    check-cast p1, Lq60;

    .line 2
    .line 3
    invoke-virtual {p0, p1}, Lp71;->create(Lq60;)Lq60;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    check-cast p0, Lp71;

    .line 8
    .line 9
    sget-object p1, Ln13;->a:Ln13;

    .line 10
    .line 11
    invoke-virtual {p0, p1}, Lp71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 12
    .line 13
    .line 14
    return-object p1
.end method

.method public final invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 3

    .line 1
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 2
    .line 3
    .line 4
    iget-object p1, p0, Lp71;->W:Lcom/margelo/nitro/image/HybridImage;

    .line 5
    .line 6
    invoke-virtual {p1}, Lcom/margelo/nitro/image/HybridImage;->getBitmap()Landroid/graphics/Bitmap;

    .line 7
    .line 8
    .line 9
    move-result-object p1

    .line 10
    iget-object v0, p0, Lp71;->X:Ljava/lang/String;

    .line 11
    .line 12
    invoke-static {v0}, Lzx3;->b(Ljava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    iget-wide v1, p0, Lp71;->Z:D

    .line 17
    .line 18
    double-to-int v1, v1

    .line 19
    iget-object p0, p0, Lp71;->Y:Lcom/margelo/nitro/image/ImageFormat;

    .line 20
    .line 21
    invoke-static {p1, v0, p0, v1}, Lrv3;->b(Landroid/graphics/Bitmap;Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;I)V

    .line 22
    .line 23
    .line 24
    sget-object p0, Ln13;->a:Ln13;

    .line 25
    .line 26
    return-object p0
.end method
