.class public final Lhr3;
.super Lvm3;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field private static final zzb:Lhr3;


# instance fields
.field private zzd:Lan3;


# direct methods
.method static constructor <clinit>()V
    .locals 1

    .line 1
    new-instance v0, Lhr3;

    .line 2
    .line 3
    invoke-direct {v0}, Lhr3;-><init>()V

    .line 4
    .line 5
    .line 6
    sput-object v0, Lhr3;->zzb:Lhr3;

    .line 7
    .line 8
    invoke-static {v0}, Lvm3;->e(Lhr3;)V

    .line 9
    .line 10
    .line 11
    return-void
.end method

.method public constructor <init>()V
    .locals 1

    .line 1
    invoke-direct {p0}, Lvm3;-><init>()V

    .line 2
    .line 3
    .line 4
    sget-object v0, Lfp3;->Z:Lfp3;

    .line 5
    .line 6
    iput-object v0, p0, Lhr3;->zzd:Lan3;

    .line 7
    .line 8
    return-void
.end method

.method public static synthetic i()Lhr3;
    .locals 1

    .line 1
    sget-object v0, Lhr3;->zzb:Lhr3;

    .line 2
    .line 3
    return-object v0
.end method

.method public static j([B)Lhr3;
    .locals 7

    .line 1
    sget-object v0, Lhr3;->zzb:Lhr3;

    .line 2
    .line 3
    array-length v5, p0

    .line 4
    invoke-virtual {v0}, Lvm3;->b()Lvm3;

    .line 5
    .line 6
    .line 7
    move-result-object v2

    .line 8
    :try_start_0
    sget-object v0, Ldp3;->c:Ldp3;

    .line 9
    .line 10
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 11
    .line 12
    .line 13
    move-result-object v1

    .line 14
    invoke-virtual {v0, v1}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 15
    .line 16
    .line 17
    move-result-object v1

    .line 18
    new-instance v6, Loz;

    .line 19
    .line 20
    invoke-direct {v6}, Ljava/lang/Object;-><init>()V

    .line 21
    .line 22
    .line 23
    const/4 v4, 0x0

    .line 24
    move-object v3, p0

    .line 25
    invoke-virtual/range {v1 .. v6}, Lvo3;->j(Ljava/lang/Object;[BIILoz;)V

    .line 26
    .line 27
    .line 28
    invoke-virtual {v1, v2}, Lvo3;->h(Ljava/lang/Object;)V
    :try_end_0
    .catch Ljn3; {:try_start_0 .. :try_end_0} :catch_3
    .catch Laq3; {:try_start_0 .. :try_end_0} :catch_2
    .catch Ljava/io/IOException; {:try_start_0 .. :try_end_0} :catch_1
    .catch Ljava/lang/IndexOutOfBoundsException; {:try_start_0 .. :try_end_0} :catch_0

    .line 29
    .line 30
    .line 31
    const/4 p0, 0x1

    .line 32
    invoke-virtual {v2, p0}, Lvm3;->h(I)Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object v1

    .line 36
    check-cast v1, Ljava/lang/Byte;

    .line 37
    .line 38
    invoke-virtual {v1}, Ljava/lang/Byte;->byteValue()B

    .line 39
    .line 40
    .line 41
    move-result v1

    .line 42
    if-eq v1, p0, :cond_0

    .line 43
    .line 44
    if-eqz v1, :cond_1

    .line 45
    .line 46
    invoke-virtual {v2}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 47
    .line 48
    .line 49
    move-result-object p0

    .line 50
    invoke-virtual {v0, p0}, Ldp3;->a(Ljava/lang/Class;)Lvo3;

    .line 51
    .line 52
    .line 53
    move-result-object p0

    .line 54
    invoke-virtual {p0, v2}, Lvo3;->k(Ljava/lang/Object;)Z

    .line 55
    .line 56
    .line 57
    move-result p0

    .line 58
    const/4 v0, 0x2

    .line 59
    invoke-virtual {v2, v0}, Lvm3;->h(I)Ljava/lang/Object;

    .line 60
    .line 61
    .line 62
    if-eqz p0, :cond_1

    .line 63
    .line 64
    :cond_0
    check-cast v2, Lhr3;

    .line 65
    .line 66
    return-object v2

    .line 67
    :cond_1
    new-instance p0, Laq3;

    .line 68
    .line 69
    const-string v0, "Message was missing required fields.  (Lite runtime could not determine which fields were missing)."

    .line 70
    .line 71
    invoke-direct {p0, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 72
    .line 73
    .line 74
    new-instance v0, Ljn3;

    .line 75
    .line 76
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 77
    .line 78
    .line 79
    move-result-object p0

    .line 80
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 81
    .line 82
    .line 83
    throw v0

    .line 84
    :catch_0
    invoke-static {}, Ljn3;->c()Ljn3;

    .line 85
    .line 86
    .line 87
    move-result-object p0

    .line 88
    throw p0

    .line 89
    :catch_1
    move-exception v0

    .line 90
    move-object p0, v0

    .line 91
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 92
    .line 93
    .line 94
    move-result-object v0

    .line 95
    instance-of v0, v0, Ljn3;

    .line 96
    .line 97
    if-eqz v0, :cond_2

    .line 98
    .line 99
    invoke-virtual {p0}, Ljava/lang/Throwable;->getCause()Ljava/lang/Throwable;

    .line 100
    .line 101
    .line 102
    move-result-object p0

    .line 103
    check-cast p0, Ljn3;

    .line 104
    .line 105
    throw p0

    .line 106
    :cond_2
    new-instance v0, Ljn3;

    .line 107
    .line 108
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 109
    .line 110
    .line 111
    move-result-object v1

    .line 112
    invoke-direct {v0, v1, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 113
    .line 114
    .line 115
    throw v0

    .line 116
    :catch_2
    move-exception v0

    .line 117
    move-object p0, v0

    .line 118
    new-instance v0, Ljn3;

    .line 119
    .line 120
    invoke-virtual {p0}, Ljava/lang/Throwable;->getMessage()Ljava/lang/String;

    .line 121
    .line 122
    .line 123
    move-result-object p0

    .line 124
    invoke-direct {v0, p0}, Ljava/io/IOException;-><init>(Ljava/lang/String;)V

    .line 125
    .line 126
    .line 127
    throw v0

    .line 128
    :catch_3
    move-exception v0

    .line 129
    move-object p0, v0

    .line 130
    throw p0
.end method


# virtual methods
.method public final h(I)Ljava/lang/Object;
    .locals 1

    .line 1
    add-int/lit8 p1, p1, -0x1

    .line 2
    .line 3
    if-eqz p1, :cond_4

    .line 4
    .line 5
    const/4 p0, 0x2

    .line 6
    if-eq p1, p0, :cond_3

    .line 7
    .line 8
    const/4 p0, 0x3

    .line 9
    if-eq p1, p0, :cond_2

    .line 10
    .line 11
    const/4 p0, 0x4

    .line 12
    if-eq p1, p0, :cond_1

    .line 13
    .line 14
    const/4 p0, 0x5

    .line 15
    if-eq p1, p0, :cond_0

    .line 16
    .line 17
    const/4 p0, 0x0

    .line 18
    return-object p0

    .line 19
    :cond_0
    sget-object p0, Lhr3;->zzb:Lhr3;

    .line 20
    .line 21
    return-object p0

    .line 22
    :cond_1
    new-instance p0, Lfr3;

    .line 23
    .line 24
    invoke-direct {p0}, Lfr3;-><init>()V

    .line 25
    .line 26
    .line 27
    return-object p0

    .line 28
    :cond_2
    new-instance p0, Lhr3;

    .line 29
    .line 30
    invoke-direct {p0}, Lhr3;-><init>()V

    .line 31
    .line 32
    .line 33
    return-object p0

    .line 34
    :cond_3
    const-string p0, "zzd"

    .line 35
    .line 36
    filled-new-array {p0}, [Ljava/lang/Object;

    .line 37
    .line 38
    .line 39
    move-result-object p0

    .line 40
    sget-object p1, Lhr3;->zzb:Lhr3;

    .line 41
    .line 42
    new-instance v0, Lhp3;

    .line 43
    .line 44
    invoke-direct {v0, p1, p0}, Lhp3;-><init>(Lhr3;[Ljava/lang/Object;)V

    .line 45
    .line 46
    .line 47
    return-object v0

    .line 48
    :cond_4
    const/4 p0, 0x1

    .line 49
    invoke-static {p0}, Ljava/lang/Byte;->valueOf(B)Ljava/lang/Byte;

    .line 50
    .line 51
    .line 52
    move-result-object p0

    .line 53
    return-object p0
.end method

.method public final k()Lan3;
    .locals 0

    .line 1
    iget-object p0, p0, Lhr3;->zzd:Lan3;

    .line 2
    .line 3
    return-object p0
.end method
