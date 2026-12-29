.class public final Lv14;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lq14;


# instance fields
.field public final a:Lhk1;

.field public final b:Ln14;


# direct methods
.method public constructor <init>(Landroid/content/Context;Ln14;)V
    .locals 2

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p2, p0, Lv14;->b:Ln14;

    .line 5
    .line 6
    sget-object p2, Lhm;->e:Lhm;

    .line 7
    .line 8
    invoke-static {p1}, Lqz2;->b(Landroid/content/Context;)V

    .line 9
    .line 10
    .line 11
    invoke-static {}, Lqz2;->a()Lqz2;

    .line 12
    .line 13
    .line 14
    move-result-object p1

    .line 15
    invoke-virtual {p1, p2}, Lqz2;->c(Lhm;)Lhi2;

    .line 16
    .line 17
    .line 18
    move-result-object p1

    .line 19
    sget-object p2, Lhm;->d:Ljava/util/Set;

    .line 20
    .line 21
    new-instance v0, Lkm0;

    .line 22
    .line 23
    const-string v1, "json"

    .line 24
    .line 25
    invoke-direct {v0, v1}, Lkm0;-><init>(Ljava/lang/String;)V

    .line 26
    .line 27
    .line 28
    invoke-interface {p2, v0}, Ljava/util/Set;->contains(Ljava/lang/Object;)Z

    .line 29
    .line 30
    .line 31
    move-result p2

    .line 32
    if-eqz p2, :cond_0

    .line 33
    .line 34
    new-instance p2, Lhk1;

    .line 35
    .line 36
    new-instance v0, Lu14;

    .line 37
    .line 38
    const/4 v1, 0x0

    .line 39
    invoke-direct {v0, p1, v1}, Lu14;-><init>(Lhi2;B)V

    .line 40
    .line 41
    .line 42
    invoke-direct {p2, v0}, Lhk1;-><init>(Le72;)V

    .line 43
    .line 44
    .line 45
    :cond_0
    new-instance p2, Lhk1;

    .line 46
    .line 47
    new-instance v0, Lu14;

    .line 48
    .line 49
    const/4 v1, 0x1

    .line 50
    invoke-direct {v0, p1, v1}, Lu14;-><init>(Lhi2;B)V

    .line 51
    .line 52
    .line 53
    invoke-direct {p2, v0}, Lhk1;-><init>(Le72;)V

    .line 54
    .line 55
    .line 56
    iput-object p2, p0, Lv14;->a:Lhk1;

    .line 57
    .line 58
    return-void
.end method


# virtual methods
.method public final a(Ltk2;)V
    .locals 4

    .line 1
    iget-object v0, p0, Lv14;->b:Ln14;

    .line 2
    .line 3
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 4
    .line 5
    .line 6
    iget-object p0, p0, Lv14;->a:Lhk1;

    .line 7
    .line 8
    invoke-virtual {p0}, Lhk1;->get()Ljava/lang/Object;

    .line 9
    .line 10
    .line 11
    move-result-object p0

    .line 12
    check-cast p0, Lpz2;

    .line 13
    .line 14
    invoke-virtual {v0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 15
    .line 16
    .line 17
    sget-object v0, Lgw1;->e0:Lgw1;

    .line 18
    .line 19
    iget-object v1, p1, Ltk2;->X:Ljava/lang/Object;

    .line 20
    .line 21
    check-cast v1, Ll8;

    .line 22
    .line 23
    iget-object v2, p1, Ltk2;->Y:Ljava/lang/Object;

    .line 24
    .line 25
    check-cast v2, Lp04;

    .line 26
    .line 27
    const/4 v3, 0x0

    .line 28
    invoke-static {v3}, Ljava/lang/Boolean;->valueOf(Z)Ljava/lang/Boolean;

    .line 29
    .line 30
    .line 31
    move-result-object v3

    .line 32
    iput-object v3, v2, Lp04;->i:Ljava/lang/Boolean;

    .line 33
    .line 34
    iget-object p1, p1, Ltk2;->Y:Ljava/lang/Object;

    .line 35
    .line 36
    check-cast p1, Lp04;

    .line 37
    .line 38
    sget-object v2, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 39
    .line 40
    iput-object v2, p1, Lp04;->g:Ljava/lang/Boolean;

    .line 41
    .line 42
    new-instance v2, Lq04;

    .line 43
    .line 44
    invoke-direct {v2, p1}, Lq04;-><init>(Lp04;)V

    .line 45
    .line 46
    .line 47
    iput-object v2, v1, Ll8;->W:Ljava/lang/Object;

    .line 48
    .line 49
    :try_start_0
    invoke-static {}, La24;->l()V

    .line 50
    .line 51
    .line 52
    new-instance p1, Luw3;

    .line 53
    .line 54
    invoke-direct {p1, v1}, Luw3;-><init>(Ll8;)V

    .line 55
    .line 56
    .line 57
    new-instance v1, Lmj3;

    .line 58
    .line 59
    const/4 v2, 0x4

    .line 60
    invoke-direct {v1, v2}, Lmj3;-><init>(B)V

    .line 61
    .line 62
    .line 63
    invoke-virtual {v0, v1}, Lgw1;->configure(Lll0;)V

    .line 64
    .line 65
    .line 66
    new-instance v0, Ljava/util/HashMap;

    .line 67
    .line 68
    iget-object v2, v1, Lmj3;->X:Ljava/lang/Object;

    .line 69
    .line 70
    check-cast v2, Ljava/util/HashMap;

    .line 71
    .line 72
    invoke-direct {v0, v2}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 73
    .line 74
    .line 75
    new-instance v2, Ljava/util/HashMap;

    .line 76
    .line 77
    iget-object v1, v1, Lmj3;->Y:Ljava/lang/Object;

    .line 78
    .line 79
    check-cast v1, Ljava/util/HashMap;

    .line 80
    .line 81
    invoke-direct {v2, v1}, Ljava/util/HashMap;-><init>(Ljava/util/Map;)V

    .line 82
    .line 83
    .line 84
    new-instance v1, Ljava/io/ByteArrayOutputStream;

    .line 85
    .line 86
    invoke-direct {v1}, Ljava/io/ByteArrayOutputStream;-><init>()V
    :try_end_0
    .catch Ljava/io/UnsupportedEncodingException; {:try_start_0 .. :try_end_0} :catch_1

    .line 87
    .line 88
    .line 89
    :try_start_1
    new-instance v3, Lsh3;

    .line 90
    .line 91
    invoke-direct {v3, v1, v0, v2}, Lsh3;-><init>(Ljava/io/ByteArrayOutputStream;Ljava/util/HashMap;Ljava/util/HashMap;)V

    .line 92
    .line 93
    .line 94
    const-class v2, Luw3;

    .line 95
    .line 96
    invoke-virtual {v0, v2}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 97
    .line 98
    .line 99
    move-result-object v0

    .line 100
    check-cast v0, Ldx1;

    .line 101
    .line 102
    if-eqz v0, :cond_0

    .line 103
    .line 104
    invoke-interface {v0, p1, v3}, Ljl0;->encode(Ljava/lang/Object;Ljava/lang/Object;)V

    .line 105
    .line 106
    .line 107
    goto :goto_0

    .line 108
    :cond_0
    new-instance p1, Llm0;

    .line 109
    .line 110
    invoke-static {v2}, Ljava/lang/String;->valueOf(Ljava/lang/Object;)Ljava/lang/String;

    .line 111
    .line 112
    .line 113
    move-result-object v0

    .line 114
    const-string v2, "No encoder for "

    .line 115
    .line 116
    invoke-virtual {v2, v0}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 117
    .line 118
    .line 119
    move-result-object v0

    .line 120
    invoke-direct {p1, v0}, Ljava/lang/RuntimeException;-><init>(Ljava/lang/String;)V

    .line 121
    .line 122
    .line 123
    throw p1
    :try_end_1
    .catch Ljava/io/IOException; {:try_start_1 .. :try_end_1} :catch_0

    .line 124
    :catch_0
    :goto_0
    :try_start_2
    invoke-virtual {v1}, Ljava/io/ByteArrayOutputStream;->toByteArray()[B

    .line 125
    .line 126
    .line 127
    move-result-object p1
    :try_end_2
    .catch Ljava/io/UnsupportedEncodingException; {:try_start_2 .. :try_end_2} :catch_1

    .line 128
    new-instance v0, Lke;

    .line 129
    .line 130
    sget-object v1, Lq52;->X:Lq52;

    .line 131
    .line 132
    invoke-direct {v0, p1, v1}, Lke;-><init>(Ljava/lang/Object;Lq52;)V

    .line 133
    .line 134
    .line 135
    invoke-virtual {p0, v0}, Lpz2;->a(Lrn0;)V

    .line 136
    .line 137
    .line 138
    return-void

    .line 139
    :catch_1
    move-exception p0

    .line 140
    new-instance p1, Ljava/lang/UnsupportedOperationException;

    .line 141
    .line 142
    const-string v0, "Failed to covert logging to UTF-8 byte array"

    .line 143
    .line 144
    invoke-direct {p1, v0, p0}, Ljava/lang/UnsupportedOperationException;-><init>(Ljava/lang/String;Ljava/lang/Throwable;)V

    .line 145
    .line 146
    .line 147
    throw p1
.end method
