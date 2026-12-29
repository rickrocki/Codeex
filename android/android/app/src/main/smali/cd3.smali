.class public final synthetic Lcd3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lfd3;


# direct methods
.method public synthetic constructor <init>(Lfd3;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lcd3;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lcd3;->X:Lfd3;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final invoke()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lcd3;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lcd3;->X:Lfd3;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    new-instance v0, Lbu1;

    .line 9
    .line 10
    iget-object p0, p0, Lfd3;->b0:Lxt2;

    .line 11
    .line 12
    invoke-virtual {p0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    check-cast p0, Lgd3;

    .line 17
    .line 18
    invoke-direct {v0, p0}, Landroidx/lifecycle/b;-><init>(Ljava/lang/Object;)V

    .line 19
    .line 20
    .line 21
    return-object v0

    .line 22
    :pswitch_0
    new-instance v0, Lgd3;

    .line 23
    .line 24
    iget v1, p0, Lfd3;->Z:F

    .line 25
    .line 26
    iget p0, p0, Lfd3;->a0:F

    .line 27
    .line 28
    const/high16 v2, 0x3f800000    # 1.0f

    .line 29
    .line 30
    invoke-direct {v0, v2, v1, p0}, Lgd3;-><init>(FFF)V

    .line 31
    .line 32
    .line 33
    return-object v0

    .line 34
    nop

    .line 35
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
