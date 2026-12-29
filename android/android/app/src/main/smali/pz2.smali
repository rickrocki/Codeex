.class public final Lpz2;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final a:Lzf;

.field public final b:Lkm0;

.field public final c:Lxy2;

.field public final d:Lqz2;


# direct methods
.method public constructor <init>(Lzf;Lkm0;Lxy2;Lqz2;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lpz2;->a:Lzf;

    .line 5
    .line 6
    iput-object p2, p0, Lpz2;->b:Lkm0;

    .line 7
    .line 8
    iput-object p3, p0, Lpz2;->c:Lxy2;

    .line 9
    .line 10
    iput-object p4, p0, Lpz2;->d:Lqz2;

    .line 11
    .line 12
    return-void
.end method


# virtual methods
.method public final a(Lrn0;)V
    .locals 7

    .line 1
    if-eqz p1, :cond_2

    .line 2
    .line 3
    iget-object v0, p0, Lpz2;->c:Lxy2;

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    iget-object v1, p0, Lpz2;->d:Lqz2;

    .line 8
    .line 9
    iget-object v2, v1, Lqz2;->c:Lfc0;

    .line 10
    .line 11
    check-cast p1, Lke;

    .line 12
    .line 13
    iget-object v3, p1, Lke;->b:Lq52;

    .line 14
    .line 15
    iget-object v4, p0, Lpz2;->a:Lzf;

    .line 16
    .line 17
    iget-object v5, v4, Lzf;->a:Ljava/lang/String;

    .line 18
    .line 19
    if-eqz v5, :cond_0

    .line 20
    .line 21
    iget-object v4, v4, Lzf;->b:[B

    .line 22
    .line 23
    new-instance v6, Lzf;

    .line 24
    .line 25
    invoke-direct {v6, v5, v4, v3}, Lzf;-><init>(Ljava/lang/String;[BLq52;)V

    .line 26
    .line 27
    .line 28
    new-instance v3, Ll8;

    .line 29
    .line 30
    invoke-direct {v3}, Ljava/lang/Object;-><init>()V

    .line 31
    .line 32
    .line 33
    new-instance v4, Ljava/util/HashMap;

    .line 34
    .line 35
    invoke-direct {v4}, Ljava/util/HashMap;-><init>()V

    .line 36
    .line 37
    .line 38
    iput-object v4, v3, Ll8;->b0:Ljava/lang/Object;

    .line 39
    .line 40
    iget-object v4, v1, Lqz2;->a:Lp10;

    .line 41
    .line 42
    invoke-interface {v4}, Lp10;->e()J

    .line 43
    .line 44
    .line 45
    move-result-wide v4

    .line 46
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 47
    .line 48
    .line 49
    move-result-object v4

    .line 50
    iput-object v4, v3, Ll8;->Z:Ljava/lang/Object;

    .line 51
    .line 52
    iget-object v1, v1, Lqz2;->b:Lp10;

    .line 53
    .line 54
    invoke-interface {v1}, Lp10;->e()J

    .line 55
    .line 56
    .line 57
    move-result-wide v4

    .line 58
    invoke-static {v4, v5}, Ljava/lang/Long;->valueOf(J)Ljava/lang/Long;

    .line 59
    .line 60
    .line 61
    move-result-object v1

    .line 62
    iput-object v1, v3, Ll8;->a0:Ljava/lang/Object;

    .line 63
    .line 64
    const-string v1, "FIREBASE_ML_SDK"

    .line 65
    .line 66
    iput-object v1, v3, Ll8;->W:Ljava/lang/Object;

    .line 67
    .line 68
    new-instance v1, Lfl0;

    .line 69
    .line 70
    iget-object p1, p1, Lke;->a:[B

    .line 71
    .line 72
    invoke-interface {v0, p1}, Lxy2;->apply(Ljava/lang/Object;)Ljava/lang/Object;

    .line 73
    .line 74
    .line 75
    move-result-object p1

    .line 76
    check-cast p1, [B

    .line 77
    .line 78
    iget-object p0, p0, Lpz2;->b:Lkm0;

    .line 79
    .line 80
    invoke-direct {v1, p0, p1}, Lfl0;-><init>(Lkm0;[B)V

    .line 81
    .line 82
    .line 83
    iput-object v1, v3, Ll8;->Y:Ljava/lang/Object;

    .line 84
    .line 85
    const/4 p0, 0x0

    .line 86
    iput-object p0, v3, Ll8;->X:Ljava/lang/Object;

    .line 87
    .line 88
    invoke-virtual {v3}, Ll8;->c()Lle;

    .line 89
    .line 90
    .line 91
    move-result-object p0

    .line 92
    iget-object p1, v2, Lfc0;->b:Ljava/util/concurrent/Executor;

    .line 93
    .line 94
    new-instance v0, Ldc0;

    .line 95
    .line 96
    const/4 v1, 0x0

    .line 97
    invoke-direct {v0, v2, v6, p0, v1}, Ldc0;-><init>(Ljava/lang/Object;Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 98
    .line 99
    .line 100
    invoke-interface {p1, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 101
    .line 102
    .line 103
    return-void

    .line 104
    :cond_0
    const-string p0, "Null backendName"

    .line 105
    .line 106
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 107
    .line 108
    .line 109
    return-void

    .line 110
    :cond_1
    const-string p0, "Null transformer"

    .line 111
    .line 112
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 113
    .line 114
    .line 115
    return-void

    .line 116
    :cond_2
    const-string p0, "Null event"

    .line 117
    .line 118
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 119
    .line 120
    .line 121
    return-void
.end method
