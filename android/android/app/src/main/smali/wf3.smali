.class public final Lwf3;
.super Llf3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic e:B

.field public final synthetic f:Lyf3;


# direct methods
.method public synthetic constructor <init>(Lyf3;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lwf3;->e:B

    .line 2
    .line 3
    iput-object p1, p0, Lwf3;->f:Lyf3;

    .line 4
    .line 5
    invoke-direct {p0}, Llf3;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final h(Lcom/google/android/gms/common/api/Status;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lwf3;->e:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0, p1}, Llf3;->h(Lcom/google/android/gms/common/api/Status;)V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    iget-object p0, p0, Lwf3;->f:Lyf3;

    .line 11
    .line 12
    check-cast p0, Lxf3;

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method

.method public final i(Lcom/google/android/gms/common/api/Status;)V
    .locals 1

    .line 1
    iget-byte v0, p0, Lwf3;->e:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-super {p0, p1}, Llf3;->i(Lcom/google/android/gms/common/api/Status;)V

    .line 7
    .line 8
    .line 9
    return-void

    .line 10
    :pswitch_0
    iget-object p0, p0, Lwf3;->f:Lyf3;

    .line 11
    .line 12
    check-cast p0, Lxf3;

    .line 13
    .line 14
    invoke-virtual {p0, p1}, Lcom/google/android/gms/common/api/internal/BasePendingResult;->h(Lcf2;)V

    .line 15
    .line 16
    .line 17
    return-void

    .line 18
    nop

    .line 19
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_0
    .end packed-switch
.end method
