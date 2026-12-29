.class public final Lpe1;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Iterable;
.implements Loj1;


# instance fields
.field public final synthetic W:B

.field public final X:Ljava/lang/Object;


# direct methods
.method public synthetic constructor <init>(Ljava/lang/Object;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lpe1;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lpe1;->X:Ljava/lang/Object;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final iterator()Ljava/util/Iterator;
    .locals 2

    .line 1
    iget-byte v0, p0, Lpe1;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lpe1;->X:Ljava/lang/Object;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    check-cast p0, Lvd0;

    .line 9
    .line 10
    new-instance v0, Lud0;

    .line 11
    .line 12
    invoke-direct {v0, p0}, Lud0;-><init>(Lvd0;)V

    .line 13
    .line 14
    .line 15
    return-object v0

    .line 16
    :pswitch_0
    new-instance v0, Lli0;

    .line 17
    .line 18
    check-cast p0, Lia;

    .line 19
    .line 20
    iget-object p0, p0, Lia;->X:Ljava/lang/Object;

    .line 21
    .line 22
    check-cast p0, [Ljava/lang/Object;

    .line 23
    .line 24
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 25
    .line 26
    .line 27
    new-instance v1, Lx;

    .line 28
    .line 29
    invoke-direct {v1, p0}, Lx;-><init>([Ljava/lang/Object;)V

    .line 30
    .line 31
    .line 32
    invoke-direct {v0, v1}, Lli0;-><init>(Ljava/util/Iterator;)V

    .line 33
    .line 34
    .line 35
    return-object v0

    .line 36
    nop

    .line 37
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
