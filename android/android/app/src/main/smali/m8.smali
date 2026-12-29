.class public final Lm8;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final b:Landroid/graphics/PorterDuff$Mode;

.field public static c:Lm8;


# instance fields
.field public a:Lje2;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    sget-object v0, Landroid/graphics/PorterDuff$Mode;->SRC_IN:Landroid/graphics/PorterDuff$Mode;

    .line 2
    .line 3
    sput-object v0, Lm8;->b:Landroid/graphics/PorterDuff$Mode;

    .line 4
    .line 5
    return-void
.end method

.method public static declared-synchronized a()Lm8;
    .locals 2

    .line 1
    const-class v0, Lm8;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Lm8;->c:Lm8;

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    invoke-static {}, Lm8;->c()V

    .line 9
    .line 10
    .line 11
    :cond_0
    sget-object v1, Lm8;->c:Lm8;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 12
    .line 13
    monitor-exit v0

    .line 14
    return-object v1

    .line 15
    :goto_0
    :try_start_1
    monitor-exit v0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 16
    throw v1

    .line 17
    :catchall_0
    move-exception v1

    .line 18
    goto :goto_0
.end method

.method public static declared-synchronized c()V
    .locals 7

    .line 1
    const-class v0, Lm8;

    .line 2
    .line 3
    monitor-enter v0

    .line 4
    :try_start_0
    sget-object v1, Lm8;->c:Lm8;

    .line 5
    .line 6
    if-nez v1, :cond_0

    .line 7
    .line 8
    new-instance v1, Lm8;

    .line 9
    .line 10
    invoke-direct {v1}, Ljava/lang/Object;-><init>()V

    .line 11
    .line 12
    .line 13
    sput-object v1, Lm8;->c:Lm8;

    .line 14
    .line 15
    invoke-static {}, Lje2;->c()Lje2;

    .line 16
    .line 17
    .line 18
    move-result-object v2

    .line 19
    iput-object v2, v1, Lm8;->a:Lje2;

    .line 20
    .line 21
    sget-object v1, Lm8;->c:Lm8;

    .line 22
    .line 23
    iget-object v1, v1, Lm8;->a:Lje2;

    .line 24
    .line 25
    new-instance v2, Ll8;

    .line 26
    .line 27
    invoke-direct {v2}, Ljava/lang/Object;-><init>()V

    .line 28
    .line 29
    .line 30
    const v3, 0x7f08004a

    .line 31
    .line 32
    .line 33
    const/high16 v4, 0x7f080000

    .line 34
    .line 35
    const v5, 0x7f08004c

    .line 36
    .line 37
    .line 38
    filled-new-array {v5, v3, v4}, [I

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    iput-object v3, v2, Ll8;->W:Ljava/lang/Object;

    .line 43
    .line 44
    const/4 v3, 0x7

    .line 45
    new-array v4, v3, [I

    .line 46
    .line 47
    fill-array-data v4, :array_0

    .line 48
    .line 49
    .line 50
    iput-object v4, v2, Ll8;->X:Ljava/lang/Object;

    .line 51
    .line 52
    new-array v3, v3, [I

    .line 53
    .line 54
    fill-array-data v3, :array_1

    .line 55
    .line 56
    .line 57
    iput-object v3, v2, Ll8;->Y:Ljava/lang/Object;

    .line 58
    .line 59
    const v3, 0x7f08000f

    .line 60
    .line 61
    .line 62
    const v4, 0x7f080030

    .line 63
    .line 64
    .line 65
    const v5, 0x7f080031

    .line 66
    .line 67
    .line 68
    filled-new-array {v5, v3, v4}, [I

    .line 69
    .line 70
    .line 71
    move-result-object v3

    .line 72
    iput-object v3, v2, Ll8;->Z:Ljava/lang/Object;

    .line 73
    .line 74
    const v3, 0x7f080043

    .line 75
    .line 76
    .line 77
    const v4, 0x7f08004d

    .line 78
    .line 79
    .line 80
    filled-new-array {v3, v4}, [I

    .line 81
    .line 82
    .line 83
    move-result-object v3

    .line 84
    iput-object v3, v2, Ll8;->a0:Ljava/lang/Object;

    .line 85
    .line 86
    const v3, 0x7f080004

    .line 87
    .line 88
    .line 89
    const v4, 0x7f08000a

    .line 90
    .line 91
    .line 92
    const v5, 0x7f080003

    .line 93
    .line 94
    .line 95
    const v6, 0x7f080009

    .line 96
    .line 97
    .line 98
    filled-new-array {v5, v6, v3, v4}, [I

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    iput-object v3, v2, Ll8;->b0:Ljava/lang/Object;

    .line 103
    .line 104
    monitor-enter v1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_1

    .line 105
    :try_start_1
    iput-object v2, v1, Lje2;->e:Ll8;
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 106
    .line 107
    :try_start_2
    monitor-exit v1
    :try_end_2
    .catchall {:try_start_2 .. :try_end_2} :catchall_1

    .line 108
    goto :goto_1

    .line 109
    :goto_0
    :try_start_3
    monitor-exit v1
    :try_end_3
    .catchall {:try_start_3 .. :try_end_3} :catchall_0

    .line 110
    :try_start_4
    throw v2
    :try_end_4
    .catchall {:try_start_4 .. :try_end_4} :catchall_1

    .line 111
    :catchall_0
    move-exception v2

    .line 112
    goto :goto_0

    .line 113
    :cond_0
    :goto_1
    monitor-exit v0

    .line 114
    return-void

    .line 115
    :goto_2
    :try_start_5
    monitor-exit v0
    :try_end_5
    .catchall {:try_start_5 .. :try_end_5} :catchall_1

    .line 116
    throw v1

    .line 117
    :catchall_1
    move-exception v1

    .line 118
    goto :goto_2

    .line 119
    :array_0
    .array-data 4
        0x7f080018
        0x7f08003b
        0x7f08001f
        0x7f08001a
        0x7f08001b
        0x7f08001e
        0x7f08001d
    .end array-data

    .line 120
    .line 121
    .line 122
    .line 123
    .line 124
    .line 125
    .line 126
    .line 127
    .line 128
    .line 129
    .line 130
    .line 131
    .line 132
    .line 133
    .line 134
    .line 135
    .line 136
    .line 137
    :array_1
    .array-data 4
        0x7f080049
        0x7f08004b
        0x7f080011
        0x7f080045
        0x7f080046
        0x7f080047
        0x7f080048
    .end array-data
.end method


# virtual methods
.method public final declared-synchronized b(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;
    .locals 1

    .line 1
    monitor-enter p0

    .line 2
    :try_start_0
    iget-object v0, p0, Lm8;->a:Lje2;

    .line 3
    .line 4
    invoke-virtual {v0, p1, p2}, Lje2;->d(Landroid/content/Context;I)Landroid/graphics/drawable/Drawable;

    .line 5
    .line 6
    .line 7
    move-result-object p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 8
    monitor-exit p0

    .line 9
    return-object p1

    .line 10
    :goto_0
    :try_start_1
    monitor-exit p0
    :try_end_1
    .catchall {:try_start_1 .. :try_end_1} :catchall_0

    .line 11
    throw p1

    .line 12
    :catchall_0
    move-exception p1

    .line 13
    goto :goto_0
.end method
