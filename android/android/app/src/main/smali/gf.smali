.class public final Lgf;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"


# static fields
.field public static final e:Lgf;

.field public static final f:Lgf;

.field public static final g:Lgf;

.field public static final h:Lgf;

.field public static final i:Lgf;

.field public static final j:Lgf;

.field public static final k:Lgf;

.field public static final l:Lgf;

.field public static final m:Ljava/util/List;

.field public static final n:Ljava/util/Set;


# instance fields
.field public final a:I

.field public final b:I

.field public final c:Ljava/lang/String;

.field public final d:Ljava/util/List;


# direct methods
.method static constructor <clinit>()V
    .locals 12

    .line 1
    new-instance v0, Landroid/util/Size;

    .line 2
    .line 3
    const/16 v1, 0x2d0

    .line 4
    .line 5
    const/16 v2, 0x1e0

    .line 6
    .line 7
    invoke-direct {v0, v1, v2}, Landroid/util/Size;-><init>(II)V

    .line 8
    .line 9
    .line 10
    new-instance v3, Landroid/util/Size;

    .line 11
    .line 12
    const/16 v4, 0x280

    .line 13
    .line 14
    invoke-direct {v3, v4, v2}, Landroid/util/Size;-><init>(II)V

    .line 15
    .line 16
    .line 17
    filled-new-array {v0, v3}, [Landroid/util/Size;

    .line 18
    .line 19
    .line 20
    move-result-object v0

    .line 21
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 22
    .line 23
    .line 24
    move-result-object v0

    .line 25
    invoke-static {v0}, Ljava/util/Collections;->unmodifiableList(Ljava/util/List;)Ljava/util/List;

    .line 26
    .line 27
    .line 28
    move-result-object v0

    .line 29
    new-instance v2, Lgf;

    .line 30
    .line 31
    const/4 v3, 0x4

    .line 32
    const/16 v4, 0x7d2

    .line 33
    .line 34
    const-string v5, "SD"

    .line 35
    .line 36
    invoke-direct {v2, v3, v4, v5, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 37
    .line 38
    .line 39
    sput-object v2, Lgf;->e:Lgf;

    .line 40
    .line 41
    new-instance v0, Landroid/util/Size;

    .line 42
    .line 43
    const/16 v3, 0x500

    .line 44
    .line 45
    invoke-direct {v0, v3, v1}, Landroid/util/Size;-><init>(II)V

    .line 46
    .line 47
    .line 48
    invoke-static {v0}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 49
    .line 50
    .line 51
    move-result-object v0

    .line 52
    new-instance v1, Lgf;

    .line 53
    .line 54
    const/4 v3, 0x5

    .line 55
    const/16 v4, 0x7d3

    .line 56
    .line 57
    const-string v5, "HD"

    .line 58
    .line 59
    invoke-direct {v1, v3, v4, v5, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 60
    .line 61
    .line 62
    sput-object v1, Lgf;->f:Lgf;

    .line 63
    .line 64
    new-instance v0, Landroid/util/Size;

    .line 65
    .line 66
    const/16 v3, 0x780

    .line 67
    .line 68
    const/16 v4, 0x438

    .line 69
    .line 70
    invoke-direct {v0, v3, v4}, Landroid/util/Size;-><init>(II)V

    .line 71
    .line 72
    .line 73
    invoke-static {v0}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 74
    .line 75
    .line 76
    move-result-object v0

    .line 77
    new-instance v3, Lgf;

    .line 78
    .line 79
    const/4 v4, 0x6

    .line 80
    const/16 v5, 0x7d4

    .line 81
    .line 82
    const-string v6, "FHD"

    .line 83
    .line 84
    invoke-direct {v3, v4, v5, v6, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 85
    .line 86
    .line 87
    sput-object v3, Lgf;->g:Lgf;

    .line 88
    .line 89
    new-instance v0, Landroid/util/Size;

    .line 90
    .line 91
    const/16 v4, 0xf00

    .line 92
    .line 93
    const/16 v5, 0x870

    .line 94
    .line 95
    invoke-direct {v0, v4, v5}, Landroid/util/Size;-><init>(II)V

    .line 96
    .line 97
    .line 98
    invoke-static {v0}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 99
    .line 100
    .line 101
    move-result-object v0

    .line 102
    new-instance v4, Lgf;

    .line 103
    .line 104
    const/16 v5, 0x8

    .line 105
    .line 106
    const/16 v6, 0x7d5

    .line 107
    .line 108
    const-string v7, "UHD"

    .line 109
    .line 110
    invoke-direct {v4, v5, v6, v7, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 111
    .line 112
    .line 113
    sput-object v4, Lgf;->h:Lgf;

    .line 114
    .line 115
    new-instance v0, Landroid/util/Size;

    .line 116
    .line 117
    const/16 v5, 0xa00

    .line 118
    .line 119
    const/16 v6, 0x5a0

    .line 120
    .line 121
    invoke-direct {v0, v5, v6}, Landroid/util/Size;-><init>(II)V

    .line 122
    .line 123
    .line 124
    invoke-static {v0}, Ljava/util/Collections;->singletonList(Ljava/lang/Object;)Ljava/util/List;

    .line 125
    .line 126
    .line 127
    move-result-object v0

    .line 128
    new-instance v5, Lgf;

    .line 129
    .line 130
    const/16 v6, 0xb

    .line 131
    .line 132
    const/4 v7, -0x1

    .line 133
    const-string v8, "QHD"

    .line 134
    .line 135
    invoke-direct {v5, v6, v7, v8, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 136
    .line 137
    .line 138
    sput-object v5, Lgf;->i:Lgf;

    .line 139
    .line 140
    sget-object v0, Ljava/util/Collections;->EMPTY_LIST:Ljava/util/List;

    .line 141
    .line 142
    new-instance v6, Lgf;

    .line 143
    .line 144
    const/4 v8, 0x0

    .line 145
    const/16 v9, 0x7d0

    .line 146
    .line 147
    const-string v10, "LOWEST"

    .line 148
    .line 149
    invoke-direct {v6, v8, v9, v10, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 150
    .line 151
    .line 152
    sput-object v6, Lgf;->j:Lgf;

    .line 153
    .line 154
    new-instance v8, Lgf;

    .line 155
    .line 156
    const/4 v9, 0x1

    .line 157
    const/16 v10, 0x7d1

    .line 158
    .line 159
    const-string v11, "HIGHEST"

    .line 160
    .line 161
    invoke-direct {v8, v9, v10, v11, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 162
    .line 163
    .line 164
    sput-object v8, Lgf;->k:Lgf;

    .line 165
    .line 166
    new-instance v9, Lgf;

    .line 167
    .line 168
    const-string v10, "NONE"

    .line 169
    .line 170
    invoke-direct {v9, v7, v7, v10, v0}, Lgf;-><init>(IILjava/lang/String;Ljava/util/List;)V

    .line 171
    .line 172
    .line 173
    sput-object v9, Lgf;->l:Lgf;

    .line 174
    .line 175
    filled-new-array {v4, v5, v3, v1, v2}, [Lgf;

    .line 176
    .line 177
    .line 178
    move-result-object v0

    .line 179
    invoke-static {v0}, Ljava/util/Arrays;->asList([Ljava/lang/Object;)Ljava/util/List;

    .line 180
    .line 181
    .line 182
    move-result-object v0

    .line 183
    sput-object v0, Lgf;->m:Ljava/util/List;

    .line 184
    .line 185
    new-instance v1, Ljava/util/HashSet;

    .line 186
    .line 187
    invoke-direct {v1, v0}, Ljava/util/HashSet;-><init>(Ljava/util/Collection;)V

    .line 188
    .line 189
    .line 190
    invoke-virtual {v1, v6}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 191
    .line 192
    .line 193
    invoke-virtual {v1, v8}, Ljava/util/HashSet;->add(Ljava/lang/Object;)Z

    .line 194
    .line 195
    .line 196
    invoke-static {v1}, Ljava/util/Collections;->unmodifiableSet(Ljava/util/Set;)Ljava/util/Set;

    .line 197
    .line 198
    .line 199
    move-result-object v0

    .line 200
    sput-object v0, Lgf;->n:Ljava/util/Set;

    .line 201
    .line 202
    return-void
.end method

.method public constructor <init>(IILjava/lang/String;Ljava/util/List;)V
    .locals 0

    .line 1
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 2
    .line 3
    .line 4
    iput p1, p0, Lgf;->a:I

    .line 5
    .line 6
    iput p2, p0, Lgf;->b:I

    .line 7
    .line 8
    iput-object p3, p0, Lgf;->c:Ljava/lang/String;

    .line 9
    .line 10
    if-eqz p4, :cond_0

    .line 11
    .line 12
    iput-object p4, p0, Lgf;->d:Ljava/util/List;

    .line 13
    .line 14
    return-void

    .line 15
    :cond_0
    const-string p0, "Null typicalSizes"

    .line 16
    .line 17
    invoke-static {p0}, Lkk;->n(Ljava/lang/String;)V

    .line 18
    .line 19
    .line 20
    const/4 p0, 0x0

    .line 21
    throw p0
.end method

.method public static b()Ljava/util/ArrayList;
    .locals 2

    .line 1
    new-instance v0, Ljava/util/ArrayList;

    .line 2
    .line 3
    sget-object v1, Lgf;->m:Ljava/util/List;

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/util/ArrayList;-><init>(Ljava/util/Collection;)V

    .line 6
    .line 7
    .line 8
    return-object v0
.end method


# virtual methods
.method public final a(I)I
    .locals 1

    .line 1
    const/4 v0, 0x1

    .line 2
    if-eq p1, v0, :cond_1

    .line 3
    .line 4
    const/4 v0, 0x2

    .line 5
    if-ne p1, v0, :cond_0

    .line 6
    .line 7
    iget p0, p0, Lgf;->b:I

    .line 8
    .line 9
    return p0

    .line 10
    :cond_0
    const-string p0, "Unknown quality source: "

    .line 11
    .line 12
    invoke-static {p1, p0}, Lo50;->l(ILjava/lang/String;)Ljava/lang/String;

    .line 13
    .line 14
    .line 15
    move-result-object p0

    .line 16
    invoke-static {p0}, Lkk;->l(Ljava/lang/Object;)V

    .line 17
    .line 18
    .line 19
    const/4 p0, 0x0

    .line 20
    return p0

    .line 21
    :cond_1
    iget p0, p0, Lgf;->a:I

    .line 22
    .line 23
    return p0
.end method

.method public final equals(Ljava/lang/Object;)Z
    .locals 2

    .line 1
    if-eq p1, p0, :cond_0

    .line 2
    .line 3
    instance-of v0, p1, Lgf;

    .line 4
    .line 5
    if-eqz v0, :cond_1

    .line 6
    .line 7
    check-cast p1, Lgf;

    .line 8
    .line 9
    iget v0, p0, Lgf;->a:I

    .line 10
    .line 11
    iget v1, p1, Lgf;->a:I

    .line 12
    .line 13
    if-ne v0, v1, :cond_1

    .line 14
    .line 15
    iget v0, p0, Lgf;->b:I

    .line 16
    .line 17
    iget v1, p1, Lgf;->b:I

    .line 18
    .line 19
    if-ne v0, v1, :cond_1

    .line 20
    .line 21
    iget-object v0, p0, Lgf;->c:Ljava/lang/String;

    .line 22
    .line 23
    iget-object v1, p1, Lgf;->c:Ljava/lang/String;

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/String;->equals(Ljava/lang/Object;)Z

    .line 26
    .line 27
    .line 28
    move-result v0

    .line 29
    if-eqz v0, :cond_1

    .line 30
    .line 31
    iget-object p0, p0, Lgf;->d:Ljava/util/List;

    .line 32
    .line 33
    iget-object p1, p1, Lgf;->d:Ljava/util/List;

    .line 34
    .line 35
    invoke-interface {p0, p1}, Ljava/util/List;->equals(Ljava/lang/Object;)Z

    .line 36
    .line 37
    .line 38
    move-result p0

    .line 39
    if-eqz p0, :cond_1

    .line 40
    .line 41
    :cond_0
    const/4 p0, 0x1

    .line 42
    return p0

    .line 43
    :cond_1
    const/4 p0, 0x0

    .line 44
    return p0
.end method

.method public final hashCode()I
    .locals 3

    .line 1
    iget v0, p0, Lgf;->a:I

    .line 2
    .line 3
    const v1, 0xf4243

    .line 4
    .line 5
    .line 6
    xor-int/2addr v0, v1

    .line 7
    mul-int/2addr v0, v1

    .line 8
    iget v2, p0, Lgf;->b:I

    .line 9
    .line 10
    xor-int/2addr v0, v2

    .line 11
    mul-int/2addr v0, v1

    .line 12
    iget-object v2, p0, Lgf;->c:Ljava/lang/String;

    .line 13
    .line 14
    invoke-virtual {v2}, Ljava/lang/String;->hashCode()I

    .line 15
    .line 16
    .line 17
    move-result v2

    .line 18
    xor-int/2addr v0, v2

    .line 19
    mul-int/2addr v0, v1

    .line 20
    iget-object p0, p0, Lgf;->d:Ljava/util/List;

    .line 21
    .line 22
    invoke-interface {p0}, Ljava/util/List;->hashCode()I

    .line 23
    .line 24
    .line 25
    move-result p0

    .line 26
    xor-int/2addr v0, p0

    .line 27
    return v0
.end method

.method public final toString()Ljava/lang/String;
    .locals 2

    .line 1
    new-instance v0, Ljava/lang/StringBuilder;

    .line 2
    .line 3
    const-string v1, "ConstantQuality{value="

    .line 4
    .line 5
    invoke-direct {v0, v1}, Ljava/lang/StringBuilder;-><init>(Ljava/lang/String;)V

    .line 6
    .line 7
    .line 8
    iget v1, p0, Lgf;->a:I

    .line 9
    .line 10
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 11
    .line 12
    .line 13
    const-string v1, ", highSpeedValue="

    .line 14
    .line 15
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 16
    .line 17
    .line 18
    iget v1, p0, Lgf;->b:I

    .line 19
    .line 20
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(I)Ljava/lang/StringBuilder;

    .line 21
    .line 22
    .line 23
    const-string v1, ", name="

    .line 24
    .line 25
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 26
    .line 27
    .line 28
    iget-object v1, p0, Lgf;->c:Ljava/lang/String;

    .line 29
    .line 30
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 31
    .line 32
    .line 33
    const-string v1, ", typicalSizes="

    .line 34
    .line 35
    invoke-virtual {v0, v1}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 36
    .line 37
    .line 38
    iget-object p0, p0, Lgf;->d:Ljava/util/List;

    .line 39
    .line 40
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/Object;)Ljava/lang/StringBuilder;

    .line 41
    .line 42
    .line 43
    const-string p0, "}"

    .line 44
    .line 45
    invoke-virtual {v0, p0}, Ljava/lang/StringBuilder;->append(Ljava/lang/String;)Ljava/lang/StringBuilder;

    .line 46
    .line 47
    .line 48
    invoke-virtual {v0}, Ljava/lang/StringBuilder;->toString()Ljava/lang/String;

    .line 49
    .line 50
    .line 51
    move-result-object p0

    .line 52
    return-object p0
.end method
