.class public final Lwb0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Lhc1;


# instance fields
.field public final synthetic a:Lxb0;


# direct methods
.method public constructor <init>(Lxb0;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput-object p1, p0, Lwb0;->a:Lxb0;

    .line 5
    .line 6
    return-void
.end method


# virtual methods
.method public final a(Ldl0;ILce1;Lgc1;)Lu10;
    .locals 4

    .line 1
    invoke-virtual {p1}, Ldl0;->z()V

    .line 2
    .line 3
    .line 4
    iget-object v0, p1, Ldl0;->X:Ljc1;

    .line 5
    .line 6
    sget-object v1, Ljava/lang/Boolean;->FALSE:Ljava/lang/Boolean;

    .line 7
    .line 8
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 9
    .line 10
    .line 11
    sget-object v2, Lzb0;->a:Ljc1;

    .line 12
    .line 13
    const/4 v3, 0x0

    .line 14
    iget-object p0, p0, Lwb0;->a:Lxb0;

    .line 15
    .line 16
    if-ne v0, v2, :cond_1

    .line 17
    .line 18
    iget-object p0, p0, Lxb0;->b:Lz22;

    .line 19
    .line 20
    iget-object p4, p4, Lgc1;->a:Landroid/graphics/Bitmap$Config;

    .line 21
    .line 22
    invoke-interface {p0, p1, p4, p2, v3}, Lz22;->o(Ldl0;Landroid/graphics/Bitmap$Config;ILandroid/graphics/ColorSpace;)Lx10;

    .line 23
    .line 24
    .line 25
    move-result-object p0

    .line 26
    :try_start_0
    invoke-virtual {p0}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 27
    .line 28
    .line 29
    invoke-virtual {p1}, Ldl0;->z()V

    .line 30
    .line 31
    .line 32
    iget p2, p1, Ldl0;->Y:I

    .line 33
    .line 34
    invoke-virtual {p1}, Ldl0;->z()V

    .line 35
    .line 36
    .line 37
    iget p1, p1, Ldl0;->Z:I

    .line 38
    .line 39
    sget p4, Llb0;->e0:I

    .line 40
    .line 41
    new-instance p4, Llb0;

    .line 42
    .line 43
    invoke-direct {p4, p0, p3, p2, p1}, Llb0;-><init>(Lx10;Lce1;II)V

    .line 44
    .line 45
    .line 46
    const-string p1, "is_rounded"

    .line 47
    .line 48
    sget-object p2, Lch;->Y:Ljava/util/HashSet;

    .line 49
    .line 50
    invoke-virtual {p2, p1}, Ljava/util/HashSet;->contains(Ljava/lang/Object;)Z

    .line 51
    .line 52
    .line 53
    move-result p2

    .line 54
    if-eqz p2, :cond_0

    .line 55
    .line 56
    iget-object p2, p4, Lch;->W:Ljava/util/HashMap;

    .line 57
    .line 58
    invoke-virtual {p2, p1, v1}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;
    :try_end_0
    .catchall {:try_start_0 .. :try_end_0} :catchall_0

    .line 59
    .line 60
    .line 61
    :cond_0
    invoke-virtual {p0}, Lx10;->close()V

    .line 62
    .line 63
    .line 64
    return-object p4

    .line 65
    :catchall_0
    move-exception p1

    .line 66
    invoke-static {p0}, Lx10;->j(Lx10;)V

    .line 67
    .line 68
    .line 69
    throw p1

    .line 70
    :cond_1
    sget-object v1, Lzb0;->c:Ljc1;

    .line 71
    .line 72
    if-eq v0, v1, :cond_5

    .line 73
    .line 74
    sget-object v1, Lzb0;->j:Ljc1;

    .line 75
    .line 76
    if-eq v0, v1, :cond_5

    .line 77
    .line 78
    sget-object v1, Lzb0;->m:Ljc1;

    .line 79
    .line 80
    if-ne v0, v1, :cond_3

    .line 81
    .line 82
    iget-object p0, p0, Lxb0;->a:Lic3;

    .line 83
    .line 84
    if-eqz p0, :cond_2

    .line 85
    .line 86
    invoke-virtual {p0, p1, p2, p3, p4}, Lic3;->a(Ldl0;ILce1;Lgc1;)Lu10;

    .line 87
    .line 88
    .line 89
    move-result-object p0

    .line 90
    return-object p0

    .line 91
    :cond_2
    return-object v3

    .line 92
    :cond_3
    sget-object p2, Ljc1;->c:Ljc1;

    .line 93
    .line 94
    if-eq v0, p2, :cond_4

    .line 95
    .line 96
    invoke-virtual {p0, p1, p4}, Lxb0;->b(Ldl0;Lgc1;)Llb0;

    .line 97
    .line 98
    .line 99
    move-result-object p0

    .line 100
    return-object p0

    .line 101
    :cond_4
    new-instance p0, Lya0;

    .line 102
    .line 103
    const-string p2, "unknown image format"

    .line 104
    .line 105
    invoke-direct {p0, p2, p1}, Lya0;-><init>(Ljava/lang/String;Ldl0;)V

    .line 106
    .line 107
    .line 108
    throw p0

    .line 109
    :cond_5
    invoke-virtual {p1}, Ldl0;->z()V

    .line 110
    .line 111
    .line 112
    iget v1, p1, Ldl0;->a0:I

    .line 113
    .line 114
    const/4 v2, -0x1

    .line 115
    if-eq v1, v2, :cond_7

    .line 116
    .line 117
    invoke-virtual {p1}, Ldl0;->z()V

    .line 118
    .line 119
    .line 120
    iget v1, p1, Ldl0;->b0:I

    .line 121
    .line 122
    if-eq v1, v2, :cond_7

    .line 123
    .line 124
    iget-object v1, p0, Lxb0;->d:Ljava/util/HashMap;

    .line 125
    .line 126
    invoke-virtual {v1, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 127
    .line 128
    .line 129
    move-result-object v0

    .line 130
    check-cast v0, Lhc1;

    .line 131
    .line 132
    invoke-virtual {p4}, Ljava/lang/Object;->getClass()Ljava/lang/Class;

    .line 133
    .line 134
    .line 135
    if-eqz v0, :cond_6

    .line 136
    .line 137
    invoke-interface {v0, p1, p2, p3, p4}, Lhc1;->a(Ldl0;ILce1;Lgc1;)Lu10;

    .line 138
    .line 139
    .line 140
    move-result-object p0

    .line 141
    return-object p0

    .line 142
    :cond_6
    invoke-virtual {p0, p1, p4}, Lxb0;->b(Ldl0;Lgc1;)Llb0;

    .line 143
    .line 144
    .line 145
    move-result-object p0

    .line 146
    return-object p0

    .line 147
    :cond_7
    new-instance p0, Lya0;

    .line 148
    .line 149
    iget-object p2, v0, Ljc1;->a:Ljava/lang/String;

    .line 150
    .line 151
    const-string p3, " image width or height is incorrect"

    .line 152
    .line 153
    invoke-virtual {p2, p3}, Ljava/lang/String;->concat(Ljava/lang/String;)Ljava/lang/String;

    .line 154
    .line 155
    .line 156
    move-result-object p2

    .line 157
    invoke-direct {p0, p2, p1}, Lya0;-><init>(Ljava/lang/String;Ldl0;)V

    .line 158
    .line 159
    .line 160
    throw p0
.end method
