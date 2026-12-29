.class public final Laa3;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final synthetic a:Laa3;

.field public static final b:Lxt2;

.field public static final c:Lfw1;


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Laa3;

    .line 2
    .line 3
    invoke-direct {v0}, Ljava/lang/Object;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Laa3;->a:Laa3;

    .line 7
    .line 8
    const-class v0, Lba3;

    .line 9
    .line 10
    invoke-static {v0}, Lqc2;->a(Ljava/lang/Class;)Lh10;

    .line 11
    .line 12
    .line 13
    move-result-object v0

    .line 14
    invoke-virtual {v0}, Lh10;->c()Ljava/lang/String;

    .line 15
    .line 16
    .line 17
    new-instance v0, Lji1;

    .line 18
    .line 19
    const/16 v1, 0x1c

    .line 20
    .line 21
    invoke-direct {v0, v1}, Lji1;-><init>(B)V

    .line 22
    .line 23
    .line 24
    new-instance v1, Lxt2;

    .line 25
    .line 26
    invoke-direct {v1, v0}, Lxt2;-><init>(Lsy0;)V

    .line 27
    .line 28
    .line 29
    sput-object v1, Laa3;->b:Lxt2;

    .line 30
    .line 31
    sget-object v0, Lfw1;->Z:Lfw1;

    .line 32
    .line 33
    sput-object v0, Laa3;->c:Lfw1;

    .line 34
    .line 35
    return-void
.end method

.method public static a(Landroid/content/Context;)Lby2;
    .locals 4

    .line 1
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 2
    .line 3
    .line 4
    sget-object v0, Laa3;->b:Lxt2;

    .line 5
    .line 6
    invoke-virtual {v0}, Lxt2;->getValue()Ljava/lang/Object;

    .line 7
    .line 8
    .line 9
    move-result-object v0

    .line 10
    check-cast v0, Lt93;

    .line 11
    .line 12
    if-nez v0, :cond_3

    .line 13
    .line 14
    sget-object v0, Ljm2;->c:Ljm2;

    .line 15
    .line 16
    sget-object v0, Ljm2;->c:Ljm2;

    .line 17
    .line 18
    if-nez v0, :cond_2

    .line 19
    .line 20
    sget-object v0, Ljm2;->d:Ljava/util/concurrent/locks/ReentrantLock;

    .line 21
    .line 22
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->lock()V

    .line 23
    .line 24
    .line 25
    :try_start_0
    sget-object v1, Ljm2;->c:Ljm2;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 26
    .line 27
    if-nez v1, :cond_1

    .line 28
    .line 29
    const/4 v1, 0x0

    .line 30
    :try_start_1
    invoke-static {}, Lfm2;->b()Lw43;

    .line 31
    .line 32
    .line 33
    move-result-object v2

    .line 34
    if-eqz v2, :cond_0

    .line 35
    .line 36
    sget-object v3, Lw43;->b0:Lw43;

    .line 37
    .line 38
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 39
    .line 40
    .line 41
    iget-object v2, v2, Lw43;->a0:Lxt2;

    .line 42
    .line 43
    invoke-virtual {v2}, Lxt2;->getValue()Ljava/lang/Object;

    .line 44
    .line 45
    .line 46
    move-result-object v2

    .line 47
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 48
    .line 49
    .line 50
    check-cast v2, Ljava/math/BigInteger;

    .line 51
    .line 52
    iget-object v3, v3, Lw43;->a0:Lxt2;

    .line 53
    .line 54
    invoke-virtual {v3}, Lxt2;->getValue()Ljava/lang/Object;

    .line 55
    .line 56
    .line 57
    move-result-object v3

    .line 58
    invoke-virtual {v3}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 59
    .line 60
    .line 61
    check-cast v3, Ljava/math/BigInteger;

    .line 62
    .line 63
    invoke-virtual {v2, v3}, Ljava/math/BigInteger;->compareTo(Ljava/math/BigInteger;)I

    .line 64
    .line 65
    .line 66
    move-result v2

    .line 67
    if-ltz v2, :cond_0

    .line 68
    .line 69
    new-instance v2, Lhm2;

    .line 70
    .line 71
    invoke-direct {v2, p0}, Lhm2;-><init>(Landroid/content/Context;)V

    .line 72
    .line 73
    .line 74
    invoke-virtual {v2}, Lhm2;->e()Z

    .line 75
    .line 76
    .line 77
    move-result p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 78
    if-eqz p0, :cond_0

    .line 79
    .line 80
    move-object v1, v2

    .line 81
    :catchall_0
    :cond_0
    :try_start_2
    new-instance p0, Ljm2;

    .line 82
    .line 83
    invoke-direct {p0, v1}, Ljm2;-><init>(Lhm2;)V

    .line 84
    .line 85
    .line 86
    sput-object p0, Ljm2;->c:Ljm2;
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 87
    .line 88
    :cond_1
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 89
    .line 90
    .line 91
    goto :goto_0

    .line 92
    :catchall_1
    move-exception p0

    .line 93
    invoke-virtual {v0}, Ljava/util/concurrent/locks/ReentrantLock;->unlock()V

    .line 94
    .line 95
    .line 96
    throw p0

    .line 97
    :cond_2
    :goto_0
    sget-object v0, Ljm2;->c:Ljm2;

    .line 98
    .line 99
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 100
    .line 101
    .line 102
    :cond_3
    new-instance p0, Lby2;

    .line 103
    .line 104
    new-instance v1, Lrb3;

    .line 105
    .line 106
    invoke-direct {v1}, Lrb3;-><init>()V

    .line 107
    .line 108
    .line 109
    new-instance v2, La24;

    .line 110
    .line 111
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 112
    .line 113
    .line 114
    invoke-static {}, Lzp0;->a()I

    .line 115
    .line 116
    .line 117
    invoke-direct {p0, v1, v0, v2}, Lby2;-><init>(Lrb3;Lt93;La24;)V

    .line 118
    .line 119
    .line 120
    sget-object v0, Laa3;->c:Lfw1;

    .line 121
    .line 122
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 123
    .line 124
    .line 125
    return-object p0
.end method
