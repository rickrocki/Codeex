.class public final synthetic Lp72;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lkotlin/jvm/functions/Function1;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Landroid/graphics/Bitmap;

.field public final synthetic Y:Lnc2;

.field public final synthetic Z:Lcom/dsh/mobile/QRCodeModule;

.field public final synthetic a0:Ljava/lang/Object;

.field public final synthetic b0:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;)V
    .locals 1

    .line 18
    const/4 v0, 0x1

    iput-byte v0, p0, Lp72;->W:B

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    iput-object p1, p0, Lp72;->X:Landroid/graphics/Bitmap;

    iput-object p2, p0, Lp72;->a0:Ljava/lang/Object;

    iput-object p3, p0, Lp72;->Y:Lnc2;

    iput-object p4, p0, Lp72;->b0:Ljava/lang/Object;

    iput-object p5, p0, Lp72;->Z:Lcom/dsh/mobile/QRCodeModule;

    return-void
.end method

.method public synthetic constructor <init>(Lnc2;[ILcom/facebook/react/bridge/Promise;Lcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lp72;->W:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    iput-object p3, p0, Lp72;->a0:Ljava/lang/Object;

    .line 8
    .line 9
    iput-object p1, p0, Lp72;->Y:Lnc2;

    .line 10
    .line 11
    iput-object p2, p0, Lp72;->b0:Ljava/lang/Object;

    .line 12
    .line 13
    iput-object p4, p0, Lp72;->Z:Lcom/dsh/mobile/QRCodeModule;

    .line 14
    .line 15
    iput-object p5, p0, Lp72;->X:Landroid/graphics/Bitmap;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final invoke(Ljava/lang/Object;)Ljava/lang/Object;
    .locals 9

    .line 1
    iget-byte v0, p0, Lp72;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lp72;->b0:Ljava/lang/Object;

    .line 4
    .line 5
    iget-object v2, p0, Lp72;->a0:Ljava/lang/Object;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    move-object v4, v2

    .line 11
    check-cast v4, Lkotlin/jvm/functions/Function1;

    .line 12
    .line 13
    move-object v6, v1

    .line 14
    check-cast v6, Ljava/util/ArrayList;

    .line 15
    .line 16
    iget-object v7, p0, Lp72;->Z:Lcom/dsh/mobile/QRCodeModule;

    .line 17
    .line 18
    move-object v8, p1

    .line 19
    check-cast v8, Ljava/lang/String;

    .line 20
    .line 21
    iget-object v3, p0, Lp72;->X:Landroid/graphics/Bitmap;

    .line 22
    .line 23
    iget-object v5, p0, Lp72;->Y:Lnc2;

    .line 24
    .line 25
    invoke-static/range {v3 .. v8}, Lcom/dsh/mobile/QRCodeModule;->e(Landroid/graphics/Bitmap;Lkotlin/jvm/functions/Function1;Lnc2;Ljava/util/ArrayList;Lcom/dsh/mobile/QRCodeModule;Ljava/lang/String;)Ln13;

    .line 26
    .line 27
    .line 28
    move-result-object p0

    .line 29
    return-object p0

    .line 30
    :pswitch_0
    move-object v0, v2

    .line 31
    check-cast v0, Lcom/facebook/react/bridge/Promise;

    .line 32
    .line 33
    move-object v2, v1

    .line 34
    check-cast v2, [I

    .line 35
    .line 36
    iget-object v4, p0, Lp72;->X:Landroid/graphics/Bitmap;

    .line 37
    .line 38
    move-object v5, p1

    .line 39
    check-cast v5, Ljava/lang/String;

    .line 40
    .line 41
    iget-object v1, p0, Lp72;->Y:Lnc2;

    .line 42
    .line 43
    iget-object v3, p0, Lp72;->Z:Lcom/dsh/mobile/QRCodeModule;

    .line 44
    .line 45
    invoke-static/range {v0 .. v5}, Lcom/dsh/mobile/QRCodeModule;->c(Lcom/facebook/react/bridge/Promise;Lnc2;[ILcom/dsh/mobile/QRCodeModule;Landroid/graphics/Bitmap;Ljava/lang/String;)Ln13;

    .line 46
    .line 47
    .line 48
    move-result-object p0

    .line 49
    return-object p0

    .line 50
    nop

    .line 51
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
