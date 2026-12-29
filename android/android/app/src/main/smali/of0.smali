.class public final synthetic Lof0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lsy0;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lrf0;


# direct methods
.method public synthetic constructor <init>(Lrf0;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lof0;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lof0;->X:Lrf0;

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
    .locals 1

    .line 1
    iget-byte v0, p0, Lof0;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lof0;->X:Lrf0;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    iget-object v0, p0, Lrf0;->a:Lgw1;

    .line 9
    .line 10
    iget-object p0, p0, Lrf0;->f:Llf0;

    .line 11
    .line 12
    invoke-virtual {v0, p0}, Lgw1;->e(Llf0;)Lag0;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    return-object p0

    .line 17
    :pswitch_0
    iget-object v0, p0, Lrf0;->a:Lgw1;

    .line 18
    .line 19
    iget-object p0, p0, Lrf0;->e:Llf0;

    .line 20
    .line 21
    invoke-virtual {v0, p0}, Lgw1;->e(Llf0;)Lag0;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :pswitch_1
    new-instance v0, Lqf0;

    .line 27
    .line 28
    invoke-direct {v0, p0}, Lqf0;-><init>(Lrf0;)V

    .line 29
    .line 30
    .line 31
    return-object v0

    .line 32
    nop

    .line 33
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
