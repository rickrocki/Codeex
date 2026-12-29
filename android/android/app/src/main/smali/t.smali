.class public final Lt;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ljr2;


# instance fields
.field public final synthetic a:Lrh0;

.field public final synthetic b:Ljava/lang/String;

.field public final synthetic c:Ljava/lang/Object;

.field public final synthetic d:Ljava/lang/Object;

.field public final synthetic e:I

.field public final synthetic f:Lu;


# direct methods
.method public constructor <init>(Lu;Lrh0;Ljava/lang/String;Ljava/lang/Object;Ljava/lang/Object;I)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lt;->f:Lu;

    .line 5
    .line 6
    iput-object p2, p0, Lt;->a:Lrh0;

    .line 7
    .line 8
    iput-object p3, p0, Lt;->b:Ljava/lang/String;

    .line 9
    .line 10
    iput-object p4, p0, Lt;->c:Ljava/lang/Object;

    .line 11
    .line 12
    iput-object p5, p0, Lt;->d:Ljava/lang/Object;

    .line 13
    .line 14
    iput p6, p0, Lt;->e:I

    .line 15
    .line 16
    return-void
.end method


# virtual methods
.method public final get()Ljava/lang/Object;
    .locals 8

    .line 1
    iget-object v0, p0, Lt;->f:Lu;

    .line 2
    .line 3
    iget-object v1, p0, Lt;->a:Lrh0;

    .line 4
    .line 5
    iget-object v7, p0, Lt;->b:Ljava/lang/String;

    .line 6
    .line 7
    iget-object v2, p0, Lt;->c:Ljava/lang/Object;

    .line 8
    .line 9
    iget-object v4, p0, Lt;->d:Ljava/lang/Object;

    .line 10
    .line 11
    iget p0, p0, Lt;->e:I

    .line 12
    .line 13
    check-cast v0, Lr22;

    .line 14
    .line 15
    move-object v3, v2

    .line 16
    check-cast v3, Lld1;

    .line 17
    .line 18
    iget-object v2, v0, Lr22;->k:Ltc1;

    .line 19
    .line 20
    invoke-static {p0}, Lc70;->w(I)I

    .line 21
    .line 22
    .line 23
    move-result v0

    .line 24
    if-eqz v0, :cond_5

    .line 25
    .line 26
    const/4 v5, 0x1

    .line 27
    if-eq v0, v5, :cond_4

    .line 28
    .line 29
    const/4 v6, 0x2

    .line 30
    if-ne v0, v6, :cond_0

    .line 31
    .line 32
    sget-object p0, Lkd1;->Z:Lkd1;

    .line 33
    .line 34
    :goto_0
    move-object v5, p0

    .line 35
    goto :goto_2

    .line 36
    :cond_0
    new-instance v0, Ljava/lang/RuntimeException;

    .line 37
    .line 38
    const-string v1, "Cache level"

    .line 39
    .line 40
    if-eq p0, v5, :cond_3

    .line 41
    .line 42
    if-eq p0, v6, :cond_2

    .line 43
    .line 44
    const/4 v2, 0x3

    .line 45
    if-eq p0, v2, :cond_1

    .line 46
    .line 47
    const-string p0, "null"

    .line 48
    .line 49
    goto :goto_1

    .line 50
    :cond_1
    const-string p0, "BITMAP_MEMORY_CACHE"

    .line 51
    .line 52
    goto :goto_1

    .line 53
    :cond_2
    const-string p0, "DISK_CACHE"

    .line 54
    .line 55
    goto :goto_1

    .line 56
    :cond_3
    const-string p0, "FULL_FETCH"

    .line 57
    .line 58
    :goto_1
    new-instance v2, Ljava/lang/StringBuilder;

    .line 59
    .line 60
    invoke-direct {v2, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 64
    .line 65
    .line 66
    const-string p0, "is not supported. "

    .line 67
    .line 68
    invoke-virtual {v2, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 69
    .line 70
    .line 71
    invoke-virtual {v2}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 72
    .line 73
    .line 74
    move-result-object p0

    .line 75
    invoke-direct {v0, p0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 76
    .line 77
    .line 78
    throw v0

    .line 79
    :cond_4
    sget-object p0, Lkd1;->Y:Lkd1;

    .line 80
    .line 81
    goto :goto_0

    .line 82
    :cond_5
    sget-object p0, Lkd1;->X:Lkd1;

    .line 83
    .line 84
    goto :goto_0

    .line 85
    :goto_2
    instance-of p0, v1, Lq22;

    .line 86
    .line 87
    if-eqz p0, :cond_6

    .line 88
    .line 89
    check-cast v1, Lq22;

    .line 90
    .line 91
    monitor-enter v1

    .line 92
    monitor-exit v1

    .line 93
    :cond_6
    const/4 v6, 0x0

    .line 94
    invoke-virtual/range {v2 .. v7}, Ltc1;->a(Lld1;Ljava/lang/Object;Lkd1;Lsd2;Ljava/lang/String;)Lo;

    .line 95
    .line 96
    .line 97
    move-result-object p0

    .line 98
    return-object p0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    invoke-static {p0}, Luu3;->c(Ljava/lang/Object;)Lag3;

    .line 2
    .line 3
    .line 4
    move-result-object v0

    .line 5
    iget-object p0, p0, Lt;->c:Ljava/lang/Object;

    .line 6
    .line 7
    invoke-virtual {p0}, Ljava/lang/Object;->toString()Ljava/lang/String;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    const-string v1, "request"

    .line 12
    .line 13
    invoke-virtual {v0, p0, v1}, Lag3;->E(Ljava/lang/Object;Ljava/lang/String;)V

    .line 14
    .line 15
    .line 16
    invoke-virtual {v0}, Lag3;->toString()Ljava/lang/String;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    return-object p0
.end method
