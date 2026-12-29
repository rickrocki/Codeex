.class public final Lw3;
.super Lqd0;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final synthetic c:B


# direct methods
.method public synthetic constructor <init>(Ly50;B)V
    .locals 0

    .line 1
    iput-byte p2, p0, Lw3;->c:B

    .line 2
    .line 3
    invoke-direct {p0, p1}, Lqd0;-><init>(Ly50;)V

    .line 4
    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final f(ILjava/lang/Object;)V
    .locals 3

    .line 1
    iget-byte v0, p0, Lw3;->c:B

    .line 2
    .line 3
    const/4 v1, 0x1

    .line 4
    const/4 v2, 0x0

    .line 5
    iget-object p0, p0, Lqd0;->b:Ly50;

    .line 6
    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    and-int/lit8 p2, p1, 0x1

    .line 11
    .line 12
    if-eq p2, v1, :cond_0

    .line 13
    .line 14
    const/4 v1, 0x0

    .line 15
    :cond_0
    if-eqz v1, :cond_1

    .line 16
    .line 17
    check-cast p0, Ldh;

    .line 18
    .line 19
    invoke-virtual {p0, p1, v2}, Ldh;->e(ILjava/lang/Object;)V

    .line 20
    .line 21
    .line 22
    :cond_1
    return-void

    .line 23
    :pswitch_0
    check-cast p2, Ldl0;

    .line 24
    .line 25
    :try_start_0
    invoke-static {p2}, Ldl0;->x(Ldl0;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_2

    .line 30
    .line 31
    if-eqz p2, :cond_2

    .line 32
    .line 33
    iget-object p2, p2, Ldl0;->W:Lx10;

    .line 34
    .line 35
    invoke-static {p2}, Lx10;->h(Lx10;)Lx10;

    .line 36
    .line 37
    .line 38
    move-result-object v2

    .line 39
    :cond_2
    check-cast p0, Ldh;

    .line 40
    .line 41
    invoke-virtual {p0, p1, v2}, Ldh;->e(ILjava/lang/Object;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 42
    .line 43
    .line 44
    invoke-static {v2}, Lx10;->j(Lx10;)V

    .line 45
    .line 46
    .line 47
    return-void

    .line 48
    :catchall_0
    move-exception p0

    .line 49
    invoke-static {v2}, Lx10;->j(Lx10;)V

    .line 50
    .line 51
    .line 52
    throw p0

    .line 53
    :pswitch_1
    check-cast p2, Lx10;

    .line 54
    .line 55
    and-int/lit8 v0, p1, 0x1

    .line 56
    .line 57
    if-ne v0, v1, :cond_3

    .line 58
    .line 59
    check-cast p0, Ldh;

    .line 60
    .line 61
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 62
    .line 63
    .line 64
    :cond_3
    return-void

    .line 65
    :pswitch_2
    check-cast p2, Ldl0;

    .line 66
    .line 67
    if-nez p2, :cond_4

    .line 68
    .line 69
    check-cast p0, Ldh;

    .line 70
    .line 71
    invoke-virtual {p0, p1, v2}, Ldh;->e(ILjava/lang/Object;)V

    .line 72
    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_4
    invoke-static {p2}, Ldl0;->v(Ldl0;)Z

    .line 76
    .line 77
    .line 78
    move-result v0

    .line 79
    if-nez v0, :cond_5

    .line 80
    .line 81
    invoke-virtual {p2}, Ldl0;->s()V

    .line 82
    .line 83
    .line 84
    :cond_5
    check-cast p0, Ldh;

    .line 85
    .line 86
    invoke-virtual {p0, p1, p2}, Ldh;->e(ILjava/lang/Object;)V

    .line 87
    .line 88
    .line 89
    :goto_0
    return-void

    .line 90
    nop

    .line 91
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
