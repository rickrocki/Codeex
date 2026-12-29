.class public abstract Ldw3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# direct methods
.method public static a(Ljava/lang/String;)Lgm;
    .locals 7

    .line 1
    const/4 v0, 0x0

    .line 2
    if-nez p0, :cond_0

    .line 3
    .line 4
    return-object v0

    .line 5
    :cond_0
    const/4 v1, 0x1

    .line 6
    :try_start_0
    sget-object v2, Lgm;->c:Lxt2;

    .line 7
    .line 8
    invoke-virtual {v2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object v2

    .line 12
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 13
    .line 14
    .line 15
    check-cast v2, Ljava/util/regex/Pattern;

    .line 16
    .line 17
    invoke-virtual {v2, p0}, Ljava/util/regex/Pattern;->split(Ljava/lang/CharSequence;)[Ljava/lang/String;

    .line 18
    .line 19
    .line 20
    move-result-object v2

    .line 21
    array-length v3, v2

    .line 22
    const/4 v4, 0x4

    .line 23
    const/4 v5, 0x0

    .line 24
    if-ne v3, v4, :cond_1

    .line 25
    .line 26
    move v3, v1

    .line 27
    goto :goto_0

    .line 28
    :cond_1
    move v3, v5

    .line 29
    :goto_0
    if-eqz v3, :cond_8

    .line 30
    .line 31
    aget-object v3, v2, v5

    .line 32
    .line 33
    const-string v4, "bytes"

    .line 34
    .line 35
    invoke-static {v3, v4}, Lag1;->b(Ljava/lang/Object;Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result v3

    .line 39
    if-eqz v3, :cond_7

    .line 40
    .line 41
    aget-object v3, v2, v1

    .line 42
    .line 43
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 44
    .line 45
    .line 46
    invoke-static {v3}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 47
    .line 48
    .line 49
    move-result v3

    .line 50
    const/4 v4, 0x2

    .line 51
    aget-object v4, v2, v4

    .line 52
    .line 53
    invoke-virtual {v4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 54
    .line 55
    .line 56
    invoke-static {v4}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 57
    .line 58
    .line 59
    move-result v4

    .line 60
    const/4 v6, 0x3

    .line 61
    aget-object v2, v2, v6

    .line 62
    .line 63
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 64
    .line 65
    .line 66
    invoke-static {v2}, Ljava/lang/Integer;->parseInt(Ljava/lang/String;)I

    .line 67
    .line 68
    .line 69
    move-result v2

    .line 70
    if-le v4, v3, :cond_2

    .line 71
    .line 72
    move v6, v1

    .line 73
    goto :goto_1

    .line 74
    :cond_2
    move v6, v5

    .line 75
    :goto_1
    if-eqz v6, :cond_6

    .line 76
    .line 77
    if-le v2, v4, :cond_3

    .line 78
    .line 79
    move v5, v1

    .line 80
    :cond_3
    if-eqz v5, :cond_5

    .line 81
    .line 82
    sub-int/2addr v2, v1

    .line 83
    if-ge v4, v2, :cond_4

    .line 84
    .line 85
    new-instance v2, Lgm;

    .line 86
    .line 87
    invoke-direct {v2, v3, v4}, Lgm;-><init>(II)V

    .line 88
    .line 89
    .line 90
    return-object v2

    .line 91
    :cond_4
    new-instance v2, Lgm;

    .line 92
    .line 93
    const v4, 0x7fffffff

    .line 94
    .line 95
    .line 96
    invoke-direct {v2, v3, v4}, Lgm;-><init>(II)V

    .line 97
    .line 98
    .line 99
    return-object v2

    .line 100
    :cond_5
    new-instance v2, Ljava/lang/IllegalArgumentException;

    .line 101
    .line 102
    invoke-direct {v2}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 103
    .line 104
    .line 105
    throw v2

    .line 106
    :cond_6
    new-instance v2, Ljava/lang/IllegalArgumentException;

    .line 107
    .line 108
    invoke-direct {v2}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 109
    .line 110
    .line 111
    throw v2

    .line 112
    :cond_7
    new-instance v2, Ljava/lang/IllegalArgumentException;

    .line 113
    .line 114
    invoke-direct {v2}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 115
    .line 116
    .line 117
    throw v2

    .line 118
    :cond_8
    new-instance v2, Ljava/lang/IllegalArgumentException;

    .line 119
    .line 120
    invoke-direct {v2}, Ljava/lang/IllegalArgumentException;-><init>()V

    .line 121
    .line 122
    .line 123
    throw v2
    :try_end_0
    .catch Ljava/lang/IllegalArgumentException; {:try_start_0 .. :try_end_0} :catch_0

    .line 124
    :catch_0
    move-exception v2

    .line 125
    new-instance v3, Ljava/lang/IllegalArgumentException;

    .line 126
    .line 127
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 128
    .line 129
    .line 130
    move-result-object p0

    .line 131
    invoke-static {p0, v1}, Ljava/util/Arrays;->copyOf([Ljava/lang/Object;I)[Ljava/lang/Object;

    .line 132
    .line 133
    .line 134
    move-result-object p0

    .line 135
    const-string v1, "Invalid Content-Range header value: \"%s\""

    .line 136
    .line 137
    invoke-static {v0, v1, p0}, Ljava/lang/String;->format(Ljava/util/Locale;Ljava/lang/String;[Ljava/lang/Object;)Ljava/lang/String;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    invoke-direct {v3, p0, v2}, Ljava/lang/IllegalArgumentException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 142
    .line 143
    .line 144
    throw v3
.end method

.method public static final b(Lv62;Ljava/util/concurrent/Executor;Lsy0;)Lcom/margelo/nitro/core/Promise;
    .locals 2

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 5
    .line 6
    .line 7
    new-instance p0, Lcom/margelo/nitro/core/Promise;

    .line 8
    .line 9
    invoke-direct {p0}, Lcom/margelo/nitro/core/Promise;-><init>()V

    .line 10
    .line 11
    .line 12
    new-instance v0, Lc62;

    .line 13
    .line 14
    const/4 v1, 0x3

    .line 15
    invoke-direct {v0, p2, p0, v1}, Lc62;-><init>(Ljava/lang/Object;Ljava/lang/Object;B)V

    .line 16
    .line 17
    .line 18
    invoke-interface {p1, v0}, Ljava/util/concurrent/Executor;->execute(Ljava/lang/Runnable;)V

    .line 19
    .line 20
    .line 21
    return-object p0
.end method
