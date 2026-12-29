.class public final Ll00;
.super Lfj2;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# instance fields
.field public final c0:Lkl;

.field public final synthetic d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;


# direct methods
.method public constructor <init>(JLl00;Lkl;I)V
    .locals 0

    .line 1
    invoke-direct {p0, p1, p2, p3, p5}, Lfj2;-><init>(JLfj2;I)V

    .line 2
    .line 3
    .line 4
    iput-object p4, p0, Ll00;->c0:Lkl;

    .line 5
    .line 6
    new-instance p1, Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 7
    .line 8
    sget p2, Lml;->b:I

    .line 9
    .line 10
    shl-int/lit8 p2, p2, 0x1

    .line 11
    .line 12
    invoke-direct {p1, p2}, Ljava/util/concurrent/atomic/AtomicReferenceArray;-><init>(I)V

    .line 13
    .line 14
    .line 15
    iput-object p1, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 16
    .line 17
    return-void
.end method


# virtual methods
.method public final f()I
    .locals 0

    .line 1
    sget p0, Lml;->b:I

    .line 2
    .line 3
    return p0
.end method

.method public final g(ILg70;)V
    .locals 6

    .line 1
    sget v0, Lml;->b:I

    .line 2
    .line 3
    if-lt p1, v0, :cond_0

    .line 4
    .line 5
    const/4 v1, 0x1

    .line 6
    goto :goto_0

    .line 7
    :cond_0
    const/4 v1, 0x0

    .line 8
    :goto_0
    if-eqz v1, :cond_1

    .line 9
    .line 10
    sub-int/2addr p1, v0

    .line 11
    :cond_1
    shl-int/lit8 v0, p1, 0x1

    .line 12
    .line 13
    iget-object v2, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 14
    .line 15
    invoke-virtual {v2, v0}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->get(I)Ljava/lang/Object;

    .line 16
    .line 17
    .line 18
    move-result-object v0

    .line 19
    :cond_2
    invoke-virtual {p0, p1}, Ll00;->k(I)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object v2

    .line 23
    instance-of v3, v2, Lw83;

    .line 24
    .line 25
    iget-object v4, p0, Ll00;->c0:Lkl;

    .line 26
    .line 27
    const/4 v5, 0x0

    .line 28
    if-nez v3, :cond_4

    .line 29
    .line 30
    instance-of v3, v2, Lx83;

    .line 31
    .line 32
    if-nez v3, :cond_4

    .line 33
    .line 34
    sget-object v3, Lml;->j:Lou0;

    .line 35
    .line 36
    if-eq v2, v3, :cond_3

    .line 37
    .line 38
    sget-object v3, Lml;->k:Lou0;

    .line 39
    .line 40
    if-eq v2, v3, :cond_3

    .line 41
    .line 42
    sget-object v3, Lml;->g:Lou0;

    .line 43
    .line 44
    if-eq v2, v3, :cond_2

    .line 45
    .line 46
    sget-object v3, Lml;->f:Lou0;

    .line 47
    .line 48
    if-eq v2, v3, :cond_2

    .line 49
    .line 50
    sget-object p0, Lml;->i:Lou0;

    .line 51
    .line 52
    if-eq v2, p0, :cond_6

    .line 53
    .line 54
    sget-object p0, Lml;->d:Lou0;

    .line 55
    .line 56
    if-eq v2, p0, :cond_6

    .line 57
    .line 58
    sget-object p0, Lml;->l:Lou0;

    .line 59
    .line 60
    if-eq v2, p0, :cond_6

    .line 61
    .line 62
    const-string p0, "unexpected state: "

    .line 63
    .line 64
    invoke-static {v2, p0}, Lkk;->m(Ljava/lang/Object;Ljava/lang/String;)V

    .line 65
    .line 66
    .line 67
    return-void

    .line 68
    :cond_3
    invoke-virtual {p0, p1, v5}, Ll00;->m(ILjava/lang/Object;)V

    .line 69
    .line 70
    .line 71
    if-eqz v1, :cond_6

    .line 72
    .line 73
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 74
    .line 75
    .line 76
    iget-object p0, v4, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 77
    .line 78
    if-eqz p0, :cond_6

    .line 79
    .line 80
    invoke-static {p0, v0, p2}, Lwu3;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lg70;)V

    .line 81
    .line 82
    .line 83
    return-void

    .line 84
    :cond_4
    if-eqz v1, :cond_5

    .line 85
    .line 86
    sget-object v3, Lml;->j:Lou0;

    .line 87
    .line 88
    goto :goto_1

    .line 89
    :cond_5
    sget-object v3, Lml;->k:Lou0;

    .line 90
    .line 91
    :goto_1
    invoke-virtual {p0, p1, v2, v3}, Ll00;->j(ILjava/lang/Object;Ljava/lang/Object;)Z

    .line 92
    .line 93
    .line 94
    move-result v2

    .line 95
    if-eqz v2, :cond_2

    .line 96
    .line 97
    invoke-virtual {p0, p1, v5}, Ll00;->m(ILjava/lang/Object;)V

    .line 98
    .line 99
    .line 100
    xor-int/lit8 v2, v1, 0x1

    .line 101
    .line 102
    invoke-virtual {p0, p1, v2}, Ll00;->l(IZ)V

    .line 103
    .line 104
    .line 105
    if-eqz v1, :cond_6

    .line 106
    .line 107
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 108
    .line 109
    .line 110
    iget-object p0, v4, Lkl;->X:Lkotlin/jvm/functions/Function1;

    .line 111
    .line 112
    if-eqz p0, :cond_6

    .line 113
    .line 114
    invoke-static {p0, v0, p2}, Lwu3;->a(Lkotlin/jvm/functions/Function1;Ljava/lang/Object;Lg70;)V

    .line 115
    .line 116
    .line 117
    :cond_6
    return-void
.end method

.method public final j(ILjava/lang/Object;Ljava/lang/Object;)Z
    .locals 3

    .line 1
    const/4 v0, 0x1

    .line 2
    shl-int/2addr p1, v0

    .line 3
    add-int/2addr p1, v0

    .line 4
    :cond_0
    iget-object v1, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 5
    .line 6
    invoke-virtual {v1, p1, p2, p3}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->compareAndSet(ILjava/lang/Object;Ljava/lang/Object;)Z

    .line 7
    .line 8
    .line 9
    move-result v2

    .line 10
    if-eqz v2, :cond_1

    .line 11
    .line 12
    return v0

    .line 13
    :cond_1
    invoke-virtual {v1, p1}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->get(I)Ljava/lang/Object;

    .line 14
    .line 15
    .line 16
    move-result-object v1

    .line 17
    if-eq v1, p2, :cond_0

    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return p0
.end method

.method public final k(I)Ljava/lang/Object;
    .locals 0

    .line 1
    shl-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    add-int/lit8 p1, p1, 0x1

    .line 4
    .line 5
    iget-object p0, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 6
    .line 7
    invoke-virtual {p0, p1}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->get(I)Ljava/lang/Object;

    .line 8
    .line 9
    .line 10
    move-result-object p0

    .line 11
    return-object p0
.end method

.method public final l(IZ)V
    .locals 4

    .line 1
    if-eqz p2, :cond_0

    .line 2
    .line 3
    iget-object p2, p0, Ll00;->c0:Lkl;

    .line 4
    .line 5
    invoke-virtual {p2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 6
    .line 7
    .line 8
    sget v0, Lml;->b:I

    .line 9
    .line 10
    int-to-long v0, v0

    .line 11
    iget-wide v2, p0, Lfj2;->Z:J

    .line 12
    .line 13
    mul-long/2addr v2, v0

    .line 14
    int-to-long v0, p1

    .line 15
    add-long/2addr v2, v0

    .line 16
    invoke-virtual {p2, v2, v3}, Lkl;->J(J)V

    .line 17
    .line 18
    .line 19
    :cond_0
    invoke-virtual {p0}, Lfj2;->h()V

    .line 20
    .line 21
    .line 22
    return-void
.end method

.method public final m(ILjava/lang/Object;)V
    .locals 0

    .line 1
    shl-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    iget-object p0, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 4
    .line 5
    invoke-virtual {p0, p1, p2}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->set(ILjava/lang/Object;)V

    .line 6
    .line 7
    .line 8
    return-void
.end method

.method public final n(ILou0;)V
    .locals 0

    .line 1
    shl-int/lit8 p1, p1, 0x1

    .line 2
    .line 3
    add-int/lit8 p1, p1, 0x1

    .line 4
    .line 5
    iget-object p0, p0, Ll00;->d0:Ljava/util/concurrent/atomic/AtomicReferenceArray;

    .line 6
    .line 7
    invoke-virtual {p0, p1, p2}, Ljava/util/concurrent/atomic/AtomicReferenceArray;->set(ILjava/lang/Object;)V

    .line 8
    .line 9
    .line 10
    return-void
.end method
