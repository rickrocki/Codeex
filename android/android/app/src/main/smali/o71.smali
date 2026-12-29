.class public final Lo71;
.super Lht2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcom/margelo/nitro/image/HybridImage;

.field public final synthetic Y:D

.field public final synthetic Z:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lcom/margelo/nitro/image/HybridImage;DLjava/lang/Boolean;Lq60;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lo71;->W:B

    .line 3
    .line 4
    iput-object p1, p0, Lo71;->X:Lcom/margelo/nitro/image/HybridImage;

    .line 5
    .line 6
    iput-wide p2, p0, Lo71;->Y:D

    .line 7
    .line 8
    iput-object p4, p0, Lo71;->Z:Ljava/lang/Object;

    .line 9
    .line 10
    const/4 p1, 0x1

    .line 11
    invoke-direct {p0, p1, p5}, Lht2;-><init>(ILq60;)V

    .line 12
    .line 13
    .line 14
    return-void
.end method

.method public constructor <init>(Lcom/margelo/nitro/image/ImageFormat;Lcom/margelo/nitro/image/HybridImage;DLq60;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lo71;->W:B

    .line 15
    iput-object p1, p0, Lo71;->Z:Ljava/lang/Object;

    iput-object p2, p0, Lo71;->X:Lcom/margelo/nitro/image/HybridImage;

    iput-wide p3, p0, Lo71;->Y:D

    invoke-direct {p0, v0, p5}, Lht2;-><init>(ILq60;)V

    return-void
.end method


# virtual methods
.method public final create(Lq60;)Lq60;
    .locals 9

    .line 1
    iget-byte v0, p0, Lo71;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lo71;->Z:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v2, Lo71;

    .line 9
    .line 10
    move-object v3, v1

    .line 11
    check-cast v3, Lcom/margelo/nitro/image/ImageFormat;

    .line 12
    .line 13
    iget-object v4, p0, Lo71;->X:Lcom/margelo/nitro/image/HybridImage;

    .line 14
    .line 15
    iget-wide v5, p0, Lo71;->Y:D

    .line 16
    .line 17
    move-object v7, p1

    .line 18
    invoke-direct/range {v2 .. v7}, Lo71;-><init>(Lcom/margelo/nitro/image/ImageFormat;Lcom/margelo/nitro/image/HybridImage;DLq60;)V

    .line 19
    .line 20
    .line 21
    return-object v2

    .line 22
    :pswitch_0
    move-object v7, p1

    .line 23
    new-instance v3, Lo71;

    .line 24
    .line 25
    iget-wide v5, p0, Lo71;->Y:D

    .line 26
    .line 27
    check-cast v1, Ljava/lang/Boolean;

    .line 28
    .line 29
    iget-object v4, p0, Lo71;->X:Lcom/margelo/nitro/image/HybridImage;

    .line 30
    .line 31
    move-object v8, v7

    .line 32
    move-object v7, v1

    .line 33
    invoke-direct/range {v3 .. v8}, Lo71;-><init>(Lcom/margelo/nitro/image/HybridImage;DLjava/lang/Boolean;Lq60;)V

    .line 34
    .line 35
    .line 36
    return-object v3

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 2

    .line 1
    iget-byte v0, p0, Lo71;->W:B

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
    invoke-virtual {p0, p1}, Lo71;->create(Lq60;)Lq60;

    .line 11
    .line 12
    .line 13
    move-result-object p0

    .line 14
    check-cast p0, Lo71;

    .line 15
    .line 16
    invoke-virtual {p0, v1}, Lo71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lo71;->create(Lq60;)Lq60;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    check-cast p0, Lo71;

    .line 26
    .line 27
    invoke-virtual {p0, v1}, Lo71;->invokeSuspend(Ljava/lang/Object;)Ljava/lang/Object;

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
    .locals 4

    .line 1
    iget-byte v0, p0, Lo71;->W:B

    .line 2
    .line 3
    iget-wide v1, p0, Lo71;->Y:D

    .line 4
    .line 5
    iget-object v3, p0, Lo71;->X:Lcom/margelo/nitro/image/HybridImage;

    .line 6
    .line 7
    iget-object p0, p0, Lo71;->Z:Ljava/lang/Object;

    .line 8
    .line 9
    packed-switch v0, :pswitch_data_0

    .line 10
    .line 11
    .line 12
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 13
    .line 14
    .line 15
    check-cast p0, Lcom/margelo/nitro/image/ImageFormat;

    .line 16
    .line 17
    invoke-virtual {p0}, Ljava/lang/Enum;->name()Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object p1

    .line 21
    sget-object v0, Ljava/util/Locale;->ROOT:Ljava/util/Locale;

    .line 22
    .line 23
    invoke-virtual {p1, v0}, Ljava/lang/String;->toLowerCase(Ljava/util/Locale;)Ljava/lang/String;

    .line 24
    .line 25
    .line 26
    move-result-object p1

    .line 27
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    const-string v0, "."

    .line 31
    .line 32
    invoke-virtual {v0, p1}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 33
    .line 34
    .line 35
    move-result-object p1

    .line 36
    const-string v0, "nitro_image_"

    .line 37
    .line 38
    invoke-static {v0, p1}, Ljava/io/File;->createTempFile(Ljava/lang/String;Ljava/lang/String;)Ljava/io/File;

    .line 39
    .line 40
    .line 41
    move-result-object p1

    .line 42
    invoke-virtual {v3}, Lcom/margelo/nitro/image/HybridImage;->getBitmap()Landroid/graphics/Bitmap;

    .line 43
    .line 44
    .line 45
    move-result-object v0

    .line 46
    invoke-virtual {p1}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 47
    .line 48
    .line 49
    move-result-object v3

    .line 50
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 51
    .line 52
    .line 53
    double-to-int v1, v1

    .line 54
    invoke-static {v0, v3, p0, v1}, Lrv3;->b(Landroid/graphics/Bitmap;Ljava/lang/String;Lcom/margelo/nitro/image/ImageFormat;I)V

    .line 55
    .line 56
    .line 57
    invoke-virtual {p1}, Ljava/io/File;->getPath()Ljava/lang/String;

    .line 58
    .line 59
    .line 60
    move-result-object p0

    .line 61
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 62
    .line 63
    .line 64
    return-object p0

    .line 65
    :pswitch_0
    invoke-static {p1}, Lpw3;->c(Ljava/lang/Object;)V

    .line 66
    .line 67
    .line 68
    check-cast p0, Ljava/lang/Boolean;

    .line 69
    .line 70
    invoke-virtual {v3, v1, v2, p0}, Lcom/margelo/nitro/image/HybridImage;->rotate(DLjava/lang/Boolean;)Lcom/margelo/nitro/image/HybridImageSpec;

    .line 71
    .line 72
    .line 73
    move-result-object p0

    .line 74
    return-object p0

    .line 75
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
