.class public final Lj30;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lf30;

.field public final synthetic Y:Ltd2;


# direct methods
.method public synthetic constructor <init>(Lf30;Ltd2;B)V
    .locals 0

    .line 1
    iput-byte p3, p0, Lj30;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lj30;->X:Lf30;

    .line 4
    .line 5
    iput-object p2, p0, Lj30;->Y:Ltd2;

    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 2

    .line 1
    iget-byte v0, p0, Lj30;->W:B

    .line 2
    .line 3
    iget-object v1, p0, Lj30;->Y:Ltd2;

    .line 4
    .line 5
    iget-object p0, p0, Lj30;->X:Lf30;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    iget-object p0, p0, Lf30;->a:Lfd2;

    .line 11
    .line 12
    invoke-interface {p0, v1}, Lfd2;->w(Ltd2;)V

    .line 13
    .line 14
    .line 15
    return-void

    .line 16
    :pswitch_0
    iget-object p0, p0, Lf30;->a:Lfd2;

    .line 17
    .line 18
    invoke-interface {p0, v1}, Lfd2;->h(Ltd2;)V

    .line 19
    .line 20
    .line 21
    return-void

    .line 22
    :pswitch_1
    iget-object p0, p0, Lf30;->a:Lfd2;

    .line 23
    .line 24
    invoke-interface {p0, v1}, Lfd2;->o(Ltd2;)V

    .line 25
    .line 26
    .line 27
    return-void

    .line 28
    nop

    .line 29
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
