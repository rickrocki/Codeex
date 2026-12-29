.class public final Lj42;
.super Li01;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final DEFAULT_INSTANCE:Lj42;

.field private static volatile PARSER:Lm12; = null
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lm12;"
        }
    .end annotation
.end field

.field public static final PREFERENCES_FIELD_NUMBER:I = 0x1


# instance fields
.field private preferences_:Lbp1;
    .annotation system Ldalvik/annotation/Signature;
        value = {
            "Lbp1;"
        }
    .end annotation
.end field


# direct methods
.method static constructor <clinit>()V
    .locals 2

    .line 1
    new-instance v0, Lj42;

    .line 2
    .line 3
    invoke-direct {v0}, Lj42;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 7
    .line 8
    const-class v1, Lj42;

    .line 9
    .line 10
    invoke-static {v1, v0}, Li01;->j(Ljava/lang/Class;Li01;)V

    .line 11
    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Li01;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lbp1;->X:Lbp1;

    .line 5
    .line 6
    iput-object v0, p0, Lj42;->preferences_:Lbp1;

    .line 7
    .line 8
    return-void
.end method

.method public static n()Lh42;
    .locals 2

    .line 1
    sget-object v0, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 2
    .line 3
    const/4 v1, 0x5

    .line 4
    invoke-virtual {v0, v1}, Lj42;->c(I)Ljava/lang/Object;

    .line 5
    .line 6
    .line 7
    move-result-object v0

    .line 8
    check-cast v0, Lg01;

    .line 9
    .line 10
    check-cast v0, Lh42;

    .line 11
    .line 12
    return-object v0
.end method

.method public static o(Ljava/io/FileInputStream;)Lj42;
    .locals 4

    .line 1
    sget-object v0, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 2
    .line 3
    new-instance v1, Lj20;

    .line 4
    .line 5
    invoke-direct {v1, p0}, Lj20;-><init>(Ljava/io/FileInputStream;)V

    .line 6
    .line 7
    .line 8
    invoke-static {}, Lkp0;->a()Lkp0;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    invoke-virtual {v0}, Li01;->i()Li01;

    .line 13
    .line 14
    .line 15
    move-result-object v0

    .line 16
    :try_start_0
    sget-object v2, La72;->c:La72;

    .line 17
    .line 18
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 19
    .line 20
    .line 21
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 22
    .line 23
    .line 24
    move-result-object v3

    .line 25
    invoke-virtual {v2, v3}, La72;->a(Ljava/lang/Class;)Lii2;

    .line 26
    .line 27
    .line 28
    move-result-object v2

    .line 29
    iget-object v3, v1, Lk20;->b:Lk12;

    .line 30
    .line 31
    if-nez v3, :cond_0

    .line 32
    .line 33
    new-instance v3, Lk12;

    .line 34
    .line 35
    invoke-direct {v3, v1}, Lk12;-><init>(Lk20;)V

    .line 36
    .line 37
    .line 38
    :cond_0
    invoke-interface {v2, v0, v3, p0}, Lii2;->g(Ljava/lang/Object;Lk12;Lkp0;)V

    .line 39
    .line 40
    .line 41
    invoke-interface {v2, v0}, Lii2;->b(Ljava/lang/Object;)V
    :try_end_0
    .catch Lfg1; {:try_start_0 .. :try_end_0} :catch_3
    .catch Lm13; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/RuntimeException; {:try_start_0 .. :try_end_0} :catch_0

    .line 42
    .line 43
    .line 44
    const/4 p0, 0x1

    .line 45
    invoke-static {v0, p0}, Li01;->f(Li01;Z)Z

    .line 46
    .line 47
    .line 48
    move-result p0

    .line 49
    if-eqz p0, :cond_1

    .line 50
    .line 51
    check-cast v0, Lj42;

    .line 52
    .line 53
    return-object v0

    .line 54
    :cond_1
    new-instance p0, Lm13;

    .line 55
    .line 56
    invoke-direct {p0}, Lm13;-><init>()V

    .line 57
    .line 58
    .line 59
    new-instance v0, Lfg1;

    .line 60
    .line 61
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 62
    .line 63
    .line 64
    move-result-object p0

    .line 65
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 66
    .line 67
    .line 68
    throw v0

    .line 69
    :catch_0
    move-exception p0

    .line 70
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 71
    .line 72
    .line 73
    move-result-object v0

    .line 74
    instance-of v0, v0, Lfg1;

    .line 75
    .line 76
    if-eqz v0, :cond_2

    .line 77
    .line 78
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 79
    .line 80
    .line 81
    move-result-object p0

    .line 82
    check-cast p0, Lfg1;

    .line 83
    .line 84
    throw p0

    .line 85
    :cond_2
    throw p0

    .line 86
    :catch_1
    move-exception p0

    .line 87
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 88
    .line 89
    .line 90
    move-result-object v0

    .line 91
    instance-of v0, v0, Lfg1;

    .line 92
    .line 93
    if-eqz v0, :cond_3

    .line 94
    .line 95
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 96
    .line 97
    .line 98
    move-result-object p0

    .line 99
    check-cast p0, Lfg1;

    .line 100
    .line 101
    throw p0

    .line 102
    :cond_3
    new-instance v0, Lfg1;

    .line 103
    .line 104
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 105
    .line 106
    .line 107
    move-result-object v1

    .line 108
    invoke-direct {v0, v1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 109
    .line 110
    .line 111
    throw v0

    .line 112
    :catch_2
    move-exception p0

    .line 113
    new-instance v0, Lfg1;

    .line 114
    .line 115
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 116
    .line 117
    .line 118
    move-result-object p0

    .line 119
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 120
    .line 121
    .line 122
    throw v0

    .line 123
    :catch_3
    move-exception p0

    .line 124
    iget-boolean v0, p0, Lfg1;->W:Z

    .line 125
    .line 126
    if-eqz v0, :cond_4

    .line 127
    .line 128
    new-instance v0, Lfg1;

    .line 129
    .line 130
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 131
    .line 132
    .line 133
    move-result-object v1

    .line 134
    invoke-direct {v0, v1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 135
    .line 136
    .line 137
    move-object p0, v0

    .line 138
    :cond_4
    throw p0
.end method


# virtual methods
.method public final c(I)Ljava/lang/Object;
    .locals 2

    .line 1
    invoke-static {p1}, Lc70;->w(I)I

    .line 2
    .line 3
    .line 4
    move-result p0

    .line 5
    const/4 p1, 0x0

    .line 6
    packed-switch p0, :pswitch_data_0

    .line 7
    .line 8
    .line 9
    invoke-static {}, Lw41;->l()V

    .line 10
    .line 11
    .line 12
    return-object p1

    .line 13
    :pswitch_0
    sget-object p0, Lj42;->PARSER:Lm12;

    .line 14
    .line 15
    if-nez p0, :cond_1

    .line 16
    .line 17
    const-class p1, Lj42;

    .line 18
    .line 19
    monitor-enter p1

    .line 20
    :try_start_0
    sget-object p0, Lj42;->PARSER:Lm12;

    .line 21
    .line 22
    if-nez p0, :cond_0

    .line 23
    .line 24
    new-instance p0, Lh01;

    .line 25
    .line 26
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 27
    .line 28
    .line 29
    sput-object p0, Lj42;->PARSER:Lm12;

    .line 30
    .line 31
    :cond_0
    monitor-exit p1

    .line 32
    return-object p0

    .line 33
    :goto_0
    monitor-exit p1
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 34
    throw p0

    .line 35
    :catchall_0
    move-exception p0

    .line 36
    goto :goto_0

    .line 37
    :cond_1
    return-object p0

    .line 38
    :pswitch_1
    sget-object p0, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 39
    .line 40
    return-object p0

    .line 41
    :pswitch_2
    new-instance p0, Lh42;

    .line 42
    .line 43
    sget-object p1, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 44
    .line 45
    invoke-direct {p0, p1}, Lg01;-><init>(Li01;)V

    .line 46
    .line 47
    .line 48
    return-object p0

    .line 49
    :pswitch_3
    new-instance p0, Lj42;

    .line 50
    .line 51
    invoke-direct {p0}, Lj42;-><init>()V

    .line 52
    .line 53
    .line 54
    return-object p0

    .line 55
    :pswitch_4
    const-string p0, "preferences_"

    .line 56
    .line 57
    sget-object p1, Li42;->a:Lap1;

    .line 58
    .line 59
    filled-new-array {p0, p1}, [Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    move-result-object p0

    .line 63
    const-string p1, "\u0001\u0001\u0000\u0000\u0001\u0001\u0001\u0001\u0000\u0000\u00012"

    .line 64
    .line 65
    sget-object v0, Lj42;->DEFAULT_INSTANCE:Lj42;

    .line 66
    .line 67
    new-instance v1, Lg92;

    .line 68
    .line 69
    invoke-direct {v1, v0, p1, p0}, Lg92;-><init>(Li01;Ljava/lang/String;[Ljava/lang/Object;)V

    .line 70
    .line 71
    .line 72
    return-object v1

    .line 73
    :pswitch_5
    return-object p1

    .line 74
    :pswitch_6
    const/4 p0, 0x1

    .line 75
    invoke-static {p0}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    .line 76
    .line 77
    .line 78
    move-result-object p0

    .line 79
    return-object p0

    .line 80
    nop

    .line 81
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_6
        :pswitch_5
        :pswitch_4
        :pswitch_3
        :pswitch_2
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final l()Ljava/util/Map;
    .locals 0

    .line 1
    iget-object p0, p0, Lj42;->preferences_:Lbp1;

    .line 2
    .line 3
    invoke-static {p0}, Ljava/util/Collections;->unmodifiableMap(Ljava/util/Map;)Ljava/util/Map;

    .line 4
    .line 5
    .line 6
    move-result-object p0

    .line 7
    return-object p0
.end method

.method public final m()Lbp1;
    .locals 2

    .line 1
    iget-object v0, p0, Lj42;->preferences_:Lbp1;

    .line 2
    .line 3
    iget-boolean v1, v0, Lbp1;->W:Z

    .line 4
    .line 5
    if-nez v1, :cond_0

    .line 6
    .line 7
    invoke-virtual {v0}, Lbp1;->c()Lbp1;

    .line 8
    .line 9
    .line 10
    move-result-object v0

    .line 11
    iput-object v0, p0, Lj42;->preferences_:Lbp1;

    .line 12
    .line 13
    :cond_0
    return-object v0
.end method
