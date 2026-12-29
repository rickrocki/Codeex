.class public final synthetic Lu14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Le72;


# instance fields
.field public final synthetic a:B

.field public final synthetic b:Lhi2;


# direct methods
.method public synthetic constructor <init>(Lhi2;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lu14;->a:B

    .line 2
    .line 3
    iput-object p1, p0, Lu14;->b:Lhi2;

    .line 4
    .line 5
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 6
    .line 7
    .line 8
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 3

    .line 1
    iget-byte v0, p0, Lu14;->a:B

    .line 2
    .line 3
    iget-object p0, p0, Lu14;->b:Lhi2;

    .line 4
    .line 5
    const/16 v1, 0x19

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    new-instance v0, Lkm0;

    .line 11
    .line 12
    const-string v2, "proto"

    .line 13
    .line 14
    invoke-direct {v0, v2}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 15
    .line 16
    .line 17
    new-instance v2, Lhw1;

    .line 18
    .line 19
    invoke-direct {v2, v1}, Lhw1;-><init>(B)V

    .line 20
    .line 21
    .line 22
    invoke-virtual {p0, v0, v2}, Lhi2;->i(Lkm0;Lxy2;)Lpz2;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    return-object p0

    .line 27
    :pswitch_0
    new-instance v0, Lkm0;

    .line 28
    .line 29
    const-string v2, "json"

    .line 30
    .line 31
    invoke-direct {v0, v2}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 32
    .line 33
    .line 34
    new-instance v2, Liw1;

    .line 35
    .line 36
    invoke-direct {v2, v1}, Liw1;-><init>(B)V

    .line 37
    .line 38
    .line 39
    invoke-virtual {p0, v0, v2}, Lhi2;->i(Lkm0;Lxy2;)Lpz2;

    .line 40
    .line 41
    .line 42
    move-result-object p0

    .line 43
    return-object p0

    .line 44
    nop

    .line 45
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_0
    .end packed-switch
.end method
