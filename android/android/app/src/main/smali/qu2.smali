.class public final synthetic Lqu2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljava/lang/Runnable;


# instance fields
.field public final synthetic W:B

.field public final synthetic X:Lru2;


# direct methods
.method public synthetic constructor <init>(Lru2;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lqu2;->W:B

    .line 2
    .line 3
    iput-object p1, p0, Lqu2;->X:Lru2;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final run()V
    .locals 1

    .line 1
    iget-byte v0, p0, Lqu2;->W:B

    .line 2
    .line 3
    iget-object p0, p0, Lqu2;->X:Lru2;

    .line 4
    .line 5
    packed-switch v0, :pswitch_data_0

    .line 6
    .line 7
    .line 8
    invoke-virtual {p0}, Lru2;->b()V

    .line 9
    .line 10
    .line 11
    return-void

    .line 12
    :pswitch_0
    const/4 v0, 0x0

    .line 13
    iput-object v0, p0, Lru2;->Z:Lxd2;

    .line 14
    .line 15
    invoke-virtual {p0}, Lru2;->b()V

    .line 16
    .line 17
    .line 18
    return-void

    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
