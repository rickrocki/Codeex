.class public final Lgm0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final f:Lgm0;


# instance fields
.field public final a:Ldm0;

.field public final b:B

.field public final c:Ljava/util/LinkedHashMap;

.field public final d:Ljava/util/LinkedHashMap;

.field public final e:Ljava/util/Set;


# direct methods
.method static constructor <clinit>()V
    .locals 4

    .line 1
    new-instance v0, Lgm0;

    .line 2
    .line 3
    sget-object v1, Ldm0;->a:Lcm0;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    sget-object v3, Lyk0;->W:Lyk0;

    .line 7
    .line 8
    invoke-direct {v0, v1, v2, v3}, Lgm0;-><init>(Ldm0;ILjava/util/Set;)V

    .line 9
    .line 10
    .line 11
    sput-object v0, Lgm0;->f:Lgm0;

    .line 12
    .line 13
    return-void
.end method

.method public constructor <init>(Ldm0;ILjava/util/Set;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lgm0;->a:Ldm0;

    .line 5
    .line 6
    iput-byte p2, p0, Lgm0;->b:B

    .line 7
    .line 8
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 9
    .line 10
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 11
    .line 12
    .line 13
    iput-object p1, p0, Lgm0;->c:Ljava/util/LinkedHashMap;

    .line 14
    .line 15
    new-instance p1, Ljava/util/LinkedHashMap;

    .line 16
    .line 17
    invoke-direct {p1}, Ljava/util/LinkedHashMap;-><init>()V

    .line 18
    .line 19
    .line 20
    iput-object p1, p0, Lgm0;->d:Ljava/util/LinkedHashMap;

    .line 21
    .line 22
    invoke-interface {p3}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 23
    .line 24
    .line 25
    move-result-object p1

    .line 26
    :cond_0
    :goto_0
    invoke-interface {p1}, Ljava/util/Iterator;->hasNext()Z

    .line 27
    .line 28
    .line 29
    move-result p2

    .line 30
    if-eqz p2, :cond_1

    .line 31
    .line 32
    invoke-interface {p1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 33
    .line 34
    .line 35
    move-result-object p2

    .line 36
    check-cast p2, Lzi0;

    .line 37
    .line 38
    new-instance p3, Lej0;

    .line 39
    .line 40
    iget-object v0, p0, Lgm0;->a:Ldm0;

    .line 41
    .line 42
    invoke-direct {p3, v0, p2}, Lej0;-><init>(Ldm0;Lzi0;)V

    .line 43
    .line 44
    .line 45
    new-instance v0, Lfx;

    .line 46
    .line 47
    iget-byte v1, p0, Lgm0;->b:B

    .line 48
    .line 49
    invoke-direct {v0, p3, v1}, Lfx;-><init>(Lej0;I)V

    .line 50
    .line 51
    .line 52
    new-instance p3, Ljava/util/ArrayList;

    .line 53
    .line 54
    iget-object v1, v0, Lfx;->a:Ljava/util/LinkedHashMap;

    .line 55
    .line 56
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 57
    .line 58
    .line 59
    move-result-object v1

    .line 60
    invoke-direct {p3, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {p3}, Ljava/util/ArrayList;->isEmpty()Z

    .line 64
    .line 65
    .line 66
    move-result p3

    .line 67
    if-nez p3, :cond_0

    .line 68
    .line 69
    iget-object p3, p0, Lgm0;->c:Ljava/util/LinkedHashMap;

    .line 70
    .line 71
    invoke-interface {p3, p2, v0}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 72
    .line 73
    .line 74
    goto :goto_0

    .line 75
    :cond_1
    iget-object p1, p0, Lgm0;->c:Ljava/util/LinkedHashMap;

    .line 76
    .line 77
    invoke-virtual {p1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 78
    .line 79
    .line 80
    move-result-object p1

    .line 81
    iput-object p1, p0, Lgm0;->e:Ljava/util/Set;

    .line 82
    .line 83
    return-void
.end method


# virtual methods
.method public final a(Lzi0;)Lfx;
    .locals 9

    .line 1
    invoke-virtual {p1}, Lzi0;->b()Z

    .line 2
    .line 3
    .line 4
    move-result v0

    .line 5
    iget-object v1, p0, Lgm0;->c:Ljava/util/LinkedHashMap;

    .line 6
    .line 7
    if-eqz v0, :cond_0

    .line 8
    .line 9
    invoke-virtual {v1, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 10
    .line 11
    .line 12
    move-result-object p0

    .line 13
    check-cast p0, Lfx;

    .line 14
    .line 15
    return-object p0

    .line 16
    :cond_0
    iget-object v0, p0, Lgm0;->d:Ljava/util/LinkedHashMap;

    .line 17
    .line 18
    invoke-virtual {v0, p1}, Ljava/util/LinkedHashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 19
    .line 20
    .line 21
    move-result-object v2

    .line 22
    if-nez v2, :cond_9

    .line 23
    .line 24
    invoke-virtual {v1}, Ljava/util/LinkedHashMap;->keySet()Ljava/util/Set;

    .line 25
    .line 26
    .line 27
    move-result-object v1

    .line 28
    invoke-virtual {p1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 29
    .line 30
    .line 31
    invoke-virtual {v1}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 32
    .line 33
    .line 34
    invoke-virtual {p1}, Lzi0;->b()Z

    .line 35
    .line 36
    .line 37
    move-result v2

    .line 38
    const/4 v3, 0x0

    .line 39
    if-eqz v2, :cond_1

    .line 40
    .line 41
    invoke-interface {v1, p1}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 42
    .line 43
    .line 44
    move-result v1

    .line 45
    goto :goto_1

    .line 46
    :cond_1
    invoke-interface {v1}, Ljava/lang/Iterable;->iterator()Ljava/util/Iterator;

    .line 47
    .line 48
    .line 49
    move-result-object v1

    .line 50
    :cond_2
    invoke-interface {v1}, Ljava/util/Iterator;->hasNext()Z

    .line 51
    .line 52
    .line 53
    move-result v2

    .line 54
    const/4 v4, 0x1

    .line 55
    if-eqz v2, :cond_5

    .line 56
    .line 57
    invoke-interface {v1}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 58
    .line 59
    .line 60
    move-result-object v2

    .line 61
    move-object v5, v2

    .line 62
    check-cast v5, Lzi0;

    .line 63
    .line 64
    invoke-virtual {v5}, Lzi0;->b()Z

    .line 65
    .line 66
    .line 67
    move-result v6

    .line 68
    const-string v7, "Fully specified range is not actually fully specified."

    .line 69
    .line 70
    invoke-static {v7, v6}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 71
    .line 72
    .line 73
    iget v6, p1, Lzi0;->b:I

    .line 74
    .line 75
    if-eqz v6, :cond_3

    .line 76
    .line 77
    iget v8, v5, Lzi0;->b:I

    .line 78
    .line 79
    if-ne v6, v8, :cond_2

    .line 80
    .line 81
    :cond_3
    invoke-virtual {v5}, Lzi0;->b()Z

    .line 82
    .line 83
    .line 84
    move-result v6

    .line 85
    invoke-static {v7, v6}, Lsv3;->e(Ljava/lang/String;Z)V

    .line 86
    .line 87
    .line 88
    iget v6, p1, Lzi0;->a:I

    .line 89
    .line 90
    if-eqz v6, :cond_6

    .line 91
    .line 92
    iget v5, v5, Lzi0;->a:I

    .line 93
    .line 94
    const/4 v7, 0x2

    .line 95
    if-ne v6, v7, :cond_4

    .line 96
    .line 97
    if-eq v5, v4, :cond_4

    .line 98
    .line 99
    const/16 v7, 0x3e9

    .line 100
    .line 101
    if-ne v5, v7, :cond_6

    .line 102
    .line 103
    :cond_4
    if-ne v6, v5, :cond_2

    .line 104
    .line 105
    goto :goto_0

    .line 106
    :cond_5
    move-object v2, v3

    .line 107
    :cond_6
    :goto_0
    if-eqz v2, :cond_7

    .line 108
    .line 109
    move v1, v4

    .line 110
    goto :goto_1

    .line 111
    :cond_7
    const/4 v1, 0x0

    .line 112
    :goto_1
    if-eqz v1, :cond_8

    .line 113
    .line 114
    new-instance v1, Lej0;

    .line 115
    .line 116
    iget-object v2, p0, Lgm0;->a:Ldm0;

    .line 117
    .line 118
    invoke-direct {v1, v2, p1}, Lej0;-><init>(Ldm0;Lzi0;)V

    .line 119
    .line 120
    .line 121
    new-instance v2, Lfx;

    .line 122
    .line 123
    iget-byte p0, p0, Lgm0;->b:B

    .line 124
    .line 125
    invoke-direct {v2, v1, p0}, Lfx;-><init>(Lej0;I)V

    .line 126
    .line 127
    .line 128
    goto :goto_2

    .line 129
    :cond_8
    move-object v2, v3

    .line 130
    :goto_2
    invoke-interface {v0, p1, v2}, Ljava/util/Map;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 131
    .line 132
    .line 133
    :cond_9
    check-cast v2, Lfx;

    .line 134
    .line 135
    return-object v2
.end method
