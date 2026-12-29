.class public final Lnk;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lh62;


# instance fields
.field public final synthetic a:B

.field public final b:Ljava/lang/Object;

.field public final c:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Lh62;Ltk2;)V
    .locals 1

    .line 1
    const/4 v0, 0x2

    .line 2
    iput-byte v0, p0, Lnk;->a:B

    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    iput-object p1, p0, Lnk;->b:Ljava/lang/Object;

    .line 11
    .line 12
    iput-object p2, p0, Lnk;->c:Ljava/lang/Object;

    .line 13
    .line 14
    return-void
.end method

.method public synthetic constructor <init>(Ljava/lang/Object;Ljava/lang/Object;B)V
    .locals 0

    .line 15
    iput-byte p3, p0, Lnk;->a:B

    iput-object p1, p0, Lnk;->b:Ljava/lang/Object;

    iput-object p2, p0, Lnk;->c:Ljava/lang/Object;

    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    return-void
.end method


# virtual methods
.method public final a(Ly50;Li62;)V
    .locals 9

    .line 1
    iget-byte v0, p0, Lnk;->a:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 7
    .line 8
    .line 9
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 10
    .line 11
    .line 12
    invoke-static {}, Lqy0;->c()V

    .line 13
    .line 14
    .line 15
    move-object v0, p2

    .line 16
    check-cast v0, Lth;

    .line 17
    .line 18
    iget-object v1, v0, Lth;->c:Lxf1;

    .line 19
    .line 20
    iget-object v2, v0, Lth;->l:Lvc1;

    .line 21
    .line 22
    iget-object v2, v2, Lvc1;->t:Lmm;

    .line 23
    .line 24
    iget-object v2, v2, Lmm;->d:Ljava/lang/Object;

    .line 25
    .line 26
    new-instance v2, Lfn1;

    .line 27
    .line 28
    invoke-direct {v2, p1, v1, p2, p0}, Lfn1;-><init>(Ly50;Lxf1;Li62;Lnk;)V

    .line 29
    .line 30
    .line 31
    new-instance p1, Lz41;

    .line 32
    .line 33
    const/4 p2, 0x4

    .line 34
    invoke-direct {p1, v2, p0, p2}, Lz41;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 35
    .line 36
    .line 37
    invoke-virtual {v0, p1}, Lth;->a(Luh;)V

    .line 38
    .line 39
    .line 40
    iget-object p0, p0, Lnk;->c:Ljava/lang/Object;

    .line 41
    .line 42
    move-object v1, p0

    .line 43
    check-cast v1, Ltk2;

    .line 44
    .line 45
    monitor-enter v1

    .line 46
    :try_start_0
    iget-object p0, v1, Ltk2;->X:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast p0, Ljava/util/concurrent/ExecutorService;

    .line 49
    .line 50
    invoke-interface {p0, v2}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 51
    .line 52
    .line 53
    monitor-exit v1

    .line 54
    return-void

    .line 55
    :goto_0
    :try_start_1
    monitor-exit v1
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 56
    throw p0

    .line 57
    :catchall_0
    move-exception v0

    .line 58
    move-object p0, v0

    .line 59
    goto :goto_0

    .line 60
    :pswitch_0
    move-object v0, p2

    .line 61
    check-cast v0, Lth;

    .line 62
    .line 63
    iget-object v4, v0, Lth;->c:Lxf1;

    .line 64
    .line 65
    move-object v0, p2

    .line 66
    check-cast v0, Lth;

    .line 67
    .line 68
    iget-object v8, v0, Lth;->a:Lld1;

    .line 69
    .line 70
    const-string v1, "local"

    .line 71
    .line 72
    const-string v2, "video"

    .line 73
    .line 74
    invoke-virtual {v0, v1, v2}, Lth;->j(Ljava/lang/String;Ljava/lang/String;)V

    .line 75
    .line 76
    .line 77
    new-instance v1, Lfn1;

    .line 78
    .line 79
    move-object v6, v4

    .line 80
    move-object v7, p2

    .line 81
    move-object v2, p0

    .line 82
    move-object v3, p1

    .line 83
    move-object v5, p2

    .line 84
    invoke-direct/range {v1 .. v8}, Lfn1;-><init>(Lnk;Ly50;Lxf1;Li62;Lxf1;Li62;Lld1;)V

    .line 85
    .line 86
    .line 87
    new-instance p0, Lbb0;

    .line 88
    .line 89
    const/4 p1, 0x5

    .line 90
    invoke-direct {p0, v1, p1}, Lbb0;-><init>(Ljava/lang/Object;B)V

    .line 91
    .line 92
    .line 93
    invoke-virtual {v0, p0}, Lth;->a(Luh;)V

    .line 94
    .line 95
    .line 96
    iget-object p0, v2, Lnk;->b:Ljava/lang/Object;

    .line 97
    .line 98
    check-cast p0, Ljava/util/concurrent/ExecutorService;

    .line 99
    .line 100
    invoke-interface {p0, v1}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :pswitch_1
    move-object v2, p0

    .line 105
    move-object v3, p1

    .line 106
    move-object v5, p2

    .line 107
    new-instance p0, Lmk;

    .line 108
    .line 109
    invoke-direct {p0, v2, v3, v5}, Lmk;-><init>(Lnk;Ly50;Li62;)V

    .line 110
    .line 111
    .line 112
    iget-object p1, v2, Lnk;->b:Ljava/lang/Object;

    .line 113
    .line 114
    check-cast p1, Lae2;

    .line 115
    .line 116
    invoke-virtual {p1, p0, v5}, Lae2;->a(Ly50;Li62;)V

    .line 117
    .line 118
    .line 119
    return-void

    .line 120
    nop

    .line 121
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method
