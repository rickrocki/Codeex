.class public abstract Lev3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a()Lub;
    .locals 7

    .line 1
    sget-object v0, Lub;->l:Lub;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object v0, v0, Lub;->f:Lub;

    .line 7
    .line 8
    const/4 v1, 0x0

    .line 9
    if-nez v0, :cond_1

    .line 10
    .line 11
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 12
    .line 13
    .line 14
    move-result-wide v2

    .line 15
    sget-object v0, Lub;->i:Ljava/util/concurrent/locks/Condition;

    .line 16
    .line 17
    sget-char v4, Lub;->j:C

    .line 18
    .line 19
    int-to-long v4, v4

    .line 20
    sget-object v6, Ljava/util/concurrent/TimeUnit;->MILLISECONDS:Ljava/util/concurrent/TimeUnit;

    .line 21
    .line 22
    invoke-interface {v0, v4, v5, v6}, Ljava/util/concurrent/locks/Condition;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 23
    .line 24
    .line 25
    sget-object v0, Lub;->l:Lub;

    .line 26
    .line 27
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 28
    .line 29
    .line 30
    iget-object v0, v0, Lub;->f:Lub;

    .line 31
    .line 32
    if-nez v0, :cond_0

    .line 33
    .line 34
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 35
    .line 36
    .line 37
    move-result-wide v4

    .line 38
    sub-long/2addr v4, v2

    .line 39
    sget-wide v2, Lub;->k:J

    .line 40
    .line 41
    cmp-long v0, v4, v2

    .line 42
    .line 43
    if-ltz v0, :cond_0

    .line 44
    .line 45
    sget-object v0, Lub;->l:Lub;

    .line 46
    .line 47
    return-object v0

    .line 48
    :cond_0
    return-object v1

    .line 49
    :cond_1
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 50
    .line 51
    .line 52
    move-result-wide v2

    .line 53
    iget-wide v4, v0, Lub;->g:J

    .line 54
    .line 55
    sub-long/2addr v4, v2

    .line 56
    const-wide/16 v2, 0x0

    .line 57
    .line 58
    cmp-long v2, v4, v2

    .line 59
    .line 60
    if-lez v2, :cond_2

    .line 61
    .line 62
    sget-object v0, Lub;->i:Ljava/util/concurrent/locks/Condition;

    .line 63
    .line 64
    sget-object v2, Ljava/util/concurrent/TimeUnit;->NANOSECONDS:Ljava/util/concurrent/TimeUnit;

    .line 65
    .line 66
    invoke-interface {v0, v4, v5, v2}, Ljava/util/concurrent/locks/Condition;->await(JLjava/util/concurrent/TimeUnit;)Z

    .line 67
    .line 68
    .line 69
    return-object v1

    .line 70
    :cond_2
    sget-object v2, Lub;->l:Lub;

    .line 71
    .line 72
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 73
    .line 74
    .line 75
    iget-object v3, v0, Lub;->f:Lub;

    .line 76
    .line 77
    iput-object v3, v2, Lub;->f:Lub;

    .line 78
    .line 79
    iput-object v1, v0, Lub;->f:Lub;

    .line 80
    .line 81
    const/4 v1, 0x2

    .line 82
    iput-byte v1, v0, Lub;->e:B

    .line 83
    .line 84
    return-object v0
.end method

.method public static final b(Lcom/margelo/nitro/camera/PhotoContainerFormat;)Ljava/lang/String;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Le22;->a:[I

    .line 5
    .line 6
    invoke-virtual {p0}, Ljava/lang/Enum;->ordinal()I

    .line 7
    .line 8
    .line 9
    move-result v1

    .line 10
    aget v0, v0, v1

    .line 11
    .line 12
    packed-switch v0, :pswitch_data_0

    .line 13
    .line 14
    .line 15
    invoke-static {p0}, Loy3;->c(Ljava/lang/Object;)V

    .line 16
    .line 17
    .line 18
    const/4 p0, 0x0

    .line 19
    throw p0

    .line 20
    :pswitch_0
    const-string p0, ""

    .line 21
    .line 22
    return-object p0

    .line 23
    :pswitch_1
    const-string p0, ".tiff"

    .line 24
    .line 25
    return-object p0

    .line 26
    :pswitch_2
    const-string p0, ".jpg"

    .line 27
    .line 28
    return-object p0

    .line 29
    :pswitch_3
    const-string p0, ".heic"

    .line 30
    .line 31
    return-object p0

    .line 32
    :pswitch_4
    const-string p0, ".dng"

    .line 33
    .line 34
    return-object p0

    .line 35
    :pswitch_5
    const-string p0, ".dcm"

    .line 36
    .line 37
    return-object p0

    .line 38
    nop

    .line 39
    :pswitch_data_0
    .packed-switch 0x1
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public static c(Lub;JZ)V
    .locals 5

    .line 1
    sget-object v0, Lub;->l:Lub;

    .line 2
    .line 3
    if-nez v0, :cond_0

    .line 4
    .line 5
    new-instance v0, Lub;

    .line 6
    .line 7
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 8
    .line 9
    .line 10
    sput-object v0, Lub;->l:Lub;

    .line 11
    .line 12
    new-instance v0, Lrb;

    .line 13
    .line 14
    const-string v1, "Okio Watchdog"

    .line 15
    .line 16
    invoke-direct {v0, v1}, Lrb;-><init>(Ljava/lang/String;)V

    .line 17
    .line 18
    .line 19
    const/4 v1, 0x1

    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/Thread;->setDaemon(Z)V

    .line 21
    .line 22
    .line 23
    invoke-virtual {v0}, Ljava/lang/Thread;->start()V

    .line 24
    .line 25
    .line 26
    :cond_0
    invoke-static {}, Ljava/lang/System;->nanoTime()J

    .line 27
    .line 28
    .line 29
    move-result-wide v0

    .line 30
    const-wide/16 v2, 0x0

    .line 31
    .line 32
    cmp-long v2, p1, v2

    .line 33
    .line 34
    if-eqz v2, :cond_2

    .line 35
    .line 36
    if-eqz p3, :cond_1

    .line 37
    .line 38
    invoke-virtual {p0}, Llx2;->c()J

    .line 39
    .line 40
    .line 41
    move-result-wide v2

    .line 42
    sub-long/2addr v2, v0

    .line 43
    invoke-static {p1, p2, v2, v3}, Ljava/lang/Math;->min(JJ)J

    .line 44
    .line 45
    .line 46
    move-result-wide p1

    .line 47
    add-long/2addr p1, v0

    .line 48
    iput-wide p1, p0, Lub;->g:J

    .line 49
    .line 50
    goto :goto_0

    .line 51
    :cond_1
    add-long/2addr p1, v0

    .line 52
    iput-wide p1, p0, Lub;->g:J

    .line 53
    .line 54
    goto :goto_0

    .line 55
    :cond_2
    if-eqz p3, :cond_5

    .line 56
    .line 57
    invoke-virtual {p0}, Llx2;->c()J

    .line 58
    .line 59
    .line 60
    move-result-wide p1

    .line 61
    iput-wide p1, p0, Lub;->g:J

    .line 62
    .line 63
    :goto_0
    sub-long/2addr p1, v0

    .line 64
    sget-object p3, Lub;->l:Lub;

    .line 65
    .line 66
    invoke-virtual {p3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 67
    .line 68
    .line 69
    :goto_1
    iget-object v2, p3, Lub;->f:Lub;

    .line 70
    .line 71
    if-eqz v2, :cond_3

    .line 72
    .line 73
    iget-wide v3, v2, Lub;->g:J

    .line 74
    .line 75
    sub-long/2addr v3, v0

    .line 76
    cmp-long v3, p1, v3

    .line 77
    .line 78
    if-ltz v3, :cond_3

    .line 79
    .line 80
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 81
    .line 82
    .line 83
    move-object p3, v2

    .line 84
    goto :goto_1

    .line 85
    :cond_3
    iput-object v2, p0, Lub;->f:Lub;

    .line 86
    .line 87
    iput-object p0, p3, Lub;->f:Lub;

    .line 88
    .line 89
    sget-object p0, Lub;->l:Lub;

    .line 90
    .line 91
    if-ne p3, p0, :cond_4

    .line 92
    .line 93
    sget-object p0, Lub;->i:Ljava/util/concurrent/locks/Condition;

    .line 94
    .line 95
    invoke-interface {p0}, Ljava/util/concurrent/locks/Condition;->signal()V

    .line 96
    .line 97
    .line 98
    :cond_4
    return-void

    .line 99
    :cond_5
    new-instance p0, Ljava/lang/AssertionError;

    .line 100
    .line 101
    invoke-direct {p0}, Ljava/lang/AssertionError;-><init>()V

    .line 102
    .line 103
    .line 104
    throw p0
.end method
