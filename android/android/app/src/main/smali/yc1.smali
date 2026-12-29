.class public final synthetic Lyc1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lnv0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lcd1;


# direct methods
.method public synthetic constructor <init>(Lcd1;Lcd1;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lyc1;->W:B

    .line 2
    .line 3
    iput-object p2, p0, Lyc1;->X:Lcd1;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final c(Lov0;)V
    .locals 0

    .line 1
    iget-byte p1, p0, Lyc1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lyc1;->X:Lcd1;

    .line 4
    .line 5
    packed-switch p1, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    sget p1, Landroidx/camera/core/ImageProcessingUtil;->a:I

    .line 9
    .line 10
    invoke-interface {p0}, Lqd1;->close()V

    .line 11
    .line 12
    .line 13
    return-void

    .line 14
    :pswitch_0
    sget p1, Landroidx/camera/core/ImageProcessingUtil;->a:I

    .line 15
    .line 16
    invoke-interface {p0}, Lqd1;->close()V

    .line 17
    .line 18
    .line 19
    return-void

    .line 20
    nop

    .line 21
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
