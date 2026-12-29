.class public final Lej0;
.super Ljava/lang/Object;
.source "r8-map-id-fecb147d1b6002c0a6bf48b1ddb6faebb45d957cf8c7296274b6646e1b22d017"

# interfaces
.implements Ldm0;


# instance fields
.field public final synthetic c:B

.field public final d:Ldm0;

.field public final e:Ljava/lang/Object;

.field public final f:Ljava/lang/Object;


# direct methods
.method public constructor <init>(Ldm0;Lf82;)V
    .locals 1

    const/4 v0, 0x1

    iput-byte v0, p0, Lej0;->c:B

    .line 23
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 24
    new-instance v0, Ljava/util/HashMap;

    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    iput-object v0, p0, Lej0;->e:Ljava/lang/Object;

    .line 25
    iput-object p1, p0, Lej0;->d:Ldm0;

    .line 26
    iput-object p2, p0, Lej0;->f:Ljava/lang/Object;

    return-void
.end method

.method public constructor <init>(Ldm0;Lzi0;)V
    .locals 1

    .line 1
    const/4 v0, 0x0

    .line 2
    iput-byte v0, p0, Lej0;->c:B

    .line 3
    .line 4
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 5
    .line 6
    .line 7
    new-instance v0, Ljava/util/HashMap;

    .line 8
    .line 9
    invoke-direct {v0}, Ljava/util/HashMap;-><init>()V

    .line 10
    .line 11
    .line 12
    iput-object v0, p0, Lej0;->e:Ljava/lang/Object;

    .line 13
    .line 14
    iput-object p1, p0, Lej0;->d:Ldm0;

    .line 15
    .line 16
    iput-object p2, p0, Lej0;->f:Ljava/lang/Object;

    .line 17
    .line 18
    return-void
.end method

.method public constructor <init>(Ldt;Ldm0;Lf82;)V
    .locals 1

    const/4 v0, 0x2

    iput-byte v0, p0, Lej0;->c:B

    .line 19
    invoke-direct {p0}, Ljava/lang/Object;-><init>()V

    .line 20
    iput-object p2, p0, Lej0;->d:Ldm0;

    .line 21
    iput-object p1, p0, Lej0;->f:Ljava/lang/Object;

    .line 22
    iput-object p3, p0, Lej0;->e:Ljava/lang/Object;

    return-void
.end method


# virtual methods
.method public final a(I)Z
    .locals 7

    .line 1
    iget-byte v0, p0, Lej0;->c:B

    .line 2
    .line 3
    iget-object v1, p0, Lej0;->d:Ldm0;

    .line 4
    .line 5
    const/4 v2, 0x1

    .line 6
    const/4 v3, 0x0

    .line 7
    packed-switch v0, :pswitch_data_0

    .line 8
    .line 9
    .line 10
    invoke-interface {v1, p1}, Ldm0;->a(I)Z

    .line 11
    .line 12
    .line 13
    move-result v0

    .line 14
    if-eqz v0, :cond_4

    .line 15
    .line 16
    sget-object v0, Lgf;->n:Ljava/util/Set;

    .line 17
    .line 18
    invoke-interface {v0}, Ljava/util/Set;->iterator()Ljava/util/Iterator;

    .line 19
    .line 20
    .line 21
    move-result-object v0

    .line 22
    :cond_0
    invoke-interface {v0}, Ljava/util/Iterator;->hasNext()Z

    .line 23
    .line 24
    .line 25
    move-result v1

    .line 26
    if-eqz v1, :cond_1

    .line 27
    .line 28
    invoke-interface {v0}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 29
    .line 30
    .line 31
    move-result-object v1

    .line 32
    check-cast v1, Lgf;

    .line 33
    .line 34
    iget v4, v1, Lgf;->a:I

    .line 35
    .line 36
    if-eq v4, p1, :cond_2

    .line 37
    .line 38
    iget v4, v1, Lgf;->b:I

    .line 39
    .line 40
    if-ne v4, p1, :cond_0

    .line 41
    .line 42
    goto :goto_0

    .line 43
    :cond_1
    const/4 v1, 0x0

    .line 44
    :cond_2
    :goto_0
    if-eqz v1, :cond_5

    .line 45
    .line 46
    iget-object p1, p0, Lej0;->e:Ljava/lang/Object;

    .line 47
    .line 48
    check-cast p1, Lf82;

    .line 49
    .line 50
    const-class v0, Landroidx/camera/video/internal/compat/quirk/VideoQualityQuirk;

    .line 51
    .line 52
    invoke-virtual {p1, v0}, Lf82;->c(Ljava/lang/Class;)Ljava/util/ArrayList;

    .line 53
    .line 54
    .line 55
    move-result-object p1

    .line 56
    invoke-virtual {p1}, Ljava/util/ArrayList;->size()I

    .line 57
    .line 58
    .line 59
    move-result v0

    .line 60
    move v4, v3

    .line 61
    :cond_3
    if-ge v4, v0, :cond_5

    .line 62
    .line 63
    invoke-virtual {p1, v4}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 64
    .line 65
    .line 66
    move-result-object v5

    .line 67
    add-int/lit8 v4, v4, 0x1

    .line 68
    .line 69
    check-cast v5, Landroidx/camera/video/internal/compat/quirk/VideoQualityQuirk;

    .line 70
    .line 71
    if-eqz v5, :cond_3

    .line 72
    .line 73
    iget-object v6, p0, Lej0;->f:Ljava/lang/Object;

    .line 74
    .line 75
    check-cast v6, Ldt;

    .line 76
    .line 77
    invoke-interface {v5, v6, v1}, Landroidx/camera/video/internal/compat/quirk/VideoQualityQuirk;->b(Ldt;Lgf;)Z

    .line 78
    .line 79
    .line 80
    move-result v6

    .line 81
    if-eqz v6, :cond_3

    .line 82
    .line 83
    instance-of v6, v5, Landroidx/camera/core/internal/compat/quirk/SurfaceProcessingQuirk;

    .line 84
    .line 85
    if-eqz v6, :cond_4

    .line 86
    .line 87
    check-cast v5, Landroidx/camera/core/internal/compat/quirk/SurfaceProcessingQuirk;

    .line 88
    .line 89
    invoke-interface {v5}, Landroidx/camera/core/internal/compat/quirk/SurfaceProcessingQuirk;->c()Z

    .line 90
    .line 91
    .line 92
    move-result v5

    .line 93
    if-nez v5, :cond_3

    .line 94
    .line 95
    :cond_4
    move v2, v3

    .line 96
    :cond_5
    return v2

    .line 97
    :pswitch_0
    invoke-interface {v1, p1}, Ldm0;->a(I)Z

    .line 98
    .line 99
    .line 100
    move-result v0

    .line 101
    if-eqz v0, :cond_6

    .line 102
    .line 103
    invoke-virtual {p0, p1}, Lej0;->d(I)Lfm0;

    .line 104
    .line 105
    .line 106
    move-result-object p0

    .line 107
    if-nez p0, :cond_7

    .line 108
    .line 109
    :cond_6
    move v2, v3

    .line 110
    :cond_7
    return v2

    .line 111
    :pswitch_1
    invoke-interface {v1, p1}, Ldm0;->a(I)Z

    .line 112
    .line 113
    .line 114
    move-result v0

    .line 115
    if-eqz v0, :cond_8

    .line 116
    .line 117
    invoke-virtual {p0, p1}, Lej0;->c(I)Lfm0;

    .line 118
    .line 119
    .line 120
    move-result-object p0

    .line 121
    if-nez p0, :cond_9

    .line 122
    .line 123
    :cond_8
    move v2, v3

    .line 124
    :cond_9
    return v2

    .line 125
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final b(I)Lfm0;
    .locals 1

    .line 1
    iget-byte v0, p0, Lej0;->c:B

    .line 2
    .line 3
    packed-switch v0, :pswitch_data_0

    .line 4
    .line 5
    .line 6
    invoke-virtual {p0, p1}, Lej0;->a(I)Z

    .line 7
    .line 8
    .line 9
    move-result v0

    .line 10
    if-nez v0, :cond_0

    .line 11
    .line 12
    const/4 p0, 0x0

    .line 13
    goto :goto_0

    .line 14
    :cond_0
    iget-object p0, p0, Lej0;->d:Ldm0;

    .line 15
    .line 16
    invoke-interface {p0, p1}, Ldm0;->b(I)Lfm0;

    .line 17
    .line 18
    .line 19
    move-result-object p0

    .line 20
    :goto_0
    return-object p0

    .line 21
    :pswitch_0
    invoke-virtual {p0, p1}, Lej0;->d(I)Lfm0;

    .line 22
    .line 23
    .line 24
    move-result-object p0

    .line 25
    return-object p0

    .line 26
    :pswitch_1
    invoke-virtual {p0, p1}, Lej0;->c(I)Lfm0;

    .line 27
    .line 28
    .line 29
    move-result-object p0

    .line 30
    return-object p0

    .line 31
    :pswitch_data_0
    .packed-switch 0x0
        :pswitch_1
        :pswitch_0
    .end packed-switch
.end method

.method public final c(I)Lfm0;
    .locals 7

    .line 1
    iget-object v0, p0, Lej0;->e:Ljava/lang/Object;

    .line 2
    .line 3
    check-cast v0, Ljava/util/HashMap;

    .line 4
    .line 5
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 6
    .line 7
    .line 8
    move-result-object v1

    .line 9
    invoke-virtual {v0, v1}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 10
    .line 11
    .line 12
    move-result v1

    .line 13
    if-eqz v1, :cond_0

    .line 14
    .line 15
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 16
    .line 17
    .line 18
    move-result-object p0

    .line 19
    invoke-virtual {v0, p0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 20
    .line 21
    .line 22
    move-result-object p0

    .line 23
    check-cast p0, Lfm0;

    .line 24
    .line 25
    return-object p0

    .line 26
    :cond_0
    iget-object v1, p0, Lej0;->d:Ldm0;

    .line 27
    .line 28
    invoke-interface {v1, p1}, Ldm0;->a(I)Z

    .line 29
    .line 30
    .line 31
    move-result v2

    .line 32
    const/4 v3, 0x0

    .line 33
    if-eqz v2, :cond_4

    .line 34
    .line 35
    invoke-interface {v1, p1}, Ldm0;->b(I)Lfm0;

    .line 36
    .line 37
    .line 38
    move-result-object v1

    .line 39
    iget-object p0, p0, Lej0;->f:Ljava/lang/Object;

    .line 40
    .line 41
    check-cast p0, Lzi0;

    .line 42
    .line 43
    if-eqz v1, :cond_3

    .line 44
    .line 45
    new-instance v2, Ljava/util/ArrayList;

    .line 46
    .line 47
    invoke-direct {v2}, Ljava/util/ArrayList;-><init>()V

    .line 48
    .line 49
    .line 50
    invoke-interface {v1}, Lfm0;->d()Ljava/util/List;

    .line 51
    .line 52
    .line 53
    move-result-object v4

    .line 54
    invoke-interface {v4}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 55
    .line 56
    .line 57
    move-result-object v4

    .line 58
    :cond_1
    :goto_0
    invoke-interface {v4}, Ljava/util/Iterator;->hasNext()Z

    .line 59
    .line 60
    .line 61
    move-result v5

    .line 62
    if-eqz v5, :cond_2

    .line 63
    .line 64
    invoke-interface {v4}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 65
    .line 66
    .line 67
    move-result-object v5

    .line 68
    check-cast v5, Lje;

    .line 69
    .line 70
    invoke-static {v5, p0}, Lij0;->a(Lje;Lzi0;)Z

    .line 71
    .line 72
    .line 73
    move-result v6

    .line 74
    if-eqz v6, :cond_1

    .line 75
    .line 76
    invoke-virtual {v2, v5}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 77
    .line 78
    .line 79
    goto :goto_0

    .line 80
    :cond_2
    invoke-virtual {v2}, Ljava/util/ArrayList;->isEmpty()Z

    .line 81
    .line 82
    .line 83
    move-result p0

    .line 84
    if-nez p0, :cond_3

    .line 85
    .line 86
    invoke-interface {v1}, Lfm0;->a()I

    .line 87
    .line 88
    .line 89
    move-result p0

    .line 90
    invoke-interface {v1}, Lfm0;->b()I

    .line 91
    .line 92
    .line 93
    move-result v3

    .line 94
    invoke-interface {v1}, Lfm0;->c()Ljava/util/List;

    .line 95
    .line 96
    .line 97
    move-result-object v1

    .line 98
    invoke-static {p0, v3, v1, v2}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 99
    .line 100
    .line 101
    move-result-object v3

    .line 102
    :cond_3
    invoke-static {p1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 103
    .line 104
    .line 105
    move-result-object p0

    .line 106
    invoke-virtual {v0, p0, v3}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 107
    .line 108
    .line 109
    :cond_4
    return-object v3
.end method

.method public final d(I)Lfm0;
    .locals 19

    .line 1
    move-object/from16 v0, p0

    .line 2
    .line 3
    move/from16 v1, p1

    .line 4
    .line 5
    iget-object v2, v0, Lej0;->e:Ljava/lang/Object;

    .line 6
    .line 7
    check-cast v2, Ljava/util/HashMap;

    .line 8
    .line 9
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 10
    .line 11
    .line 12
    move-result-object v3

    .line 13
    invoke-virtual {v2, v3}, Ljava/util/HashMap;->containsKey(Ljava/lang/Object;)Z

    .line 14
    .line 15
    .line 16
    move-result v3

    .line 17
    if-eqz v3, :cond_0

    .line 18
    .line 19
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 20
    .line 21
    .line 22
    move-result-object v0

    .line 23
    invoke-virtual {v2, v0}, Ljava/util/HashMap;->get(Ljava/lang/Object;)Ljava/lang/Object;

    .line 24
    .line 25
    .line 26
    move-result-object v0

    .line 27
    check-cast v0, Lfm0;

    .line 28
    .line 29
    return-object v0

    .line 30
    :cond_0
    iget-object v3, v0, Lej0;->d:Ldm0;

    .line 31
    .line 32
    invoke-interface {v3, v1}, Ldm0;->a(I)Z

    .line 33
    .line 34
    .line 35
    move-result v4

    .line 36
    if-eqz v4, :cond_7

    .line 37
    .line 38
    invoke-interface {v3, v1}, Ldm0;->b(I)Lfm0;

    .line 39
    .line 40
    .line 41
    move-result-object v3

    .line 42
    invoke-static {v3}, Ljava/util/Objects;->requireNonNull(Ljava/lang/Object;)Ljava/lang/Object;

    .line 43
    .line 44
    .line 45
    iget-object v0, v0, Lej0;->f:Ljava/lang/Object;

    .line 46
    .line 47
    check-cast v0, Lf82;

    .line 48
    .line 49
    const-class v4, Landroidx/camera/video/internal/compat/quirk/StretchedVideoResolutionQuirk;

    .line 50
    .line 51
    invoke-virtual {v0, v4}, Lf82;->c(Ljava/lang/Class;)Ljava/util/ArrayList;

    .line 52
    .line 53
    .line 54
    move-result-object v0

    .line 55
    invoke-virtual {v0}, Ljava/util/ArrayList;->size()I

    .line 56
    .line 57
    .line 58
    move-result v4

    .line 59
    const/4 v6, 0x0

    .line 60
    :cond_1
    if-ge v6, v4, :cond_4

    .line 61
    .line 62
    invoke-virtual {v0, v6}, Ljava/util/ArrayList;->get(I)Ljava/lang/Object;

    .line 63
    .line 64
    .line 65
    move-result-object v7

    .line 66
    add-int/lit8 v6, v6, 0x1

    .line 67
    .line 68
    check-cast v7, Landroidx/camera/video/internal/compat/quirk/StretchedVideoResolutionQuirk;

    .line 69
    .line 70
    if-eqz v7, :cond_1

    .line 71
    .line 72
    const/4 v0, 0x4

    .line 73
    if-eq v1, v0, :cond_3

    .line 74
    .line 75
    const/4 v0, 0x5

    .line 76
    if-eq v1, v0, :cond_2

    .line 77
    .line 78
    const/4 v0, 0x6

    .line 79
    if-ne v1, v0, :cond_4

    .line 80
    .line 81
    new-instance v0, Landroid/util/Size;

    .line 82
    .line 83
    const/16 v4, 0x5a0

    .line 84
    .line 85
    const/16 v6, 0x438

    .line 86
    .line 87
    invoke-direct {v0, v4, v6}, Landroid/util/Size;-><init>(II)V

    .line 88
    .line 89
    .line 90
    goto :goto_0

    .line 91
    :cond_2
    new-instance v0, Landroid/util/Size;

    .line 92
    .line 93
    const/16 v4, 0x3c0

    .line 94
    .line 95
    const/16 v6, 0x2d0

    .line 96
    .line 97
    invoke-direct {v0, v4, v6}, Landroid/util/Size;-><init>(II)V

    .line 98
    .line 99
    .line 100
    goto :goto_0

    .line 101
    :cond_3
    new-instance v0, Landroid/util/Size;

    .line 102
    .line 103
    const/16 v4, 0x280

    .line 104
    .line 105
    const/16 v6, 0x1e0

    .line 106
    .line 107
    invoke-direct {v0, v4, v6}, Landroid/util/Size;-><init>(II)V

    .line 108
    .line 109
    .line 110
    goto :goto_0

    .line 111
    :cond_4
    const/4 v0, 0x0

    .line 112
    :goto_0
    if-nez v0, :cond_5

    .line 113
    .line 114
    move-object v5, v3

    .line 115
    goto :goto_2

    .line 116
    :cond_5
    new-instance v4, Ljava/util/ArrayList;

    .line 117
    .line 118
    invoke-direct {v4}, Ljava/util/ArrayList;-><init>()V

    .line 119
    .line 120
    .line 121
    invoke-interface {v3}, Lfm0;->d()Ljava/util/List;

    .line 122
    .line 123
    .line 124
    move-result-object v6

    .line 125
    invoke-interface {v6}, Ljava/util/List;->iterator()Ljava/util/Iterator;

    .line 126
    .line 127
    .line 128
    move-result-object v6

    .line 129
    :goto_1
    invoke-interface {v6}, Ljava/util/Iterator;->hasNext()Z

    .line 130
    .line 131
    .line 132
    move-result v7

    .line 133
    if-eqz v7, :cond_6

    .line 134
    .line 135
    invoke-interface {v6}, Ljava/util/Iterator;->next()Ljava/lang/Object;

    .line 136
    .line 137
    .line 138
    move-result-object v7

    .line 139
    check-cast v7, Lje;

    .line 140
    .line 141
    iget v9, v7, Lje;->a:I

    .line 142
    .line 143
    iget-object v10, v7, Lje;->b:Ljava/lang/String;

    .line 144
    .line 145
    iget v11, v7, Lje;->c:I

    .line 146
    .line 147
    iget v12, v7, Lje;->d:I

    .line 148
    .line 149
    invoke-virtual {v0}, Landroid/util/Size;->getWidth()I

    .line 150
    .line 151
    .line 152
    move-result v13

    .line 153
    invoke-virtual {v0}, Landroid/util/Size;->getHeight()I

    .line 154
    .line 155
    .line 156
    move-result v14

    .line 157
    iget v15, v7, Lje;->g:I

    .line 158
    .line 159
    iget v8, v7, Lje;->h:I

    .line 160
    .line 161
    iget v5, v7, Lje;->i:I

    .line 162
    .line 163
    iget v7, v7, Lje;->j:I

    .line 164
    .line 165
    move/from16 v16, v8

    .line 166
    .line 167
    new-instance v8, Lje;

    .line 168
    .line 169
    move/from16 v17, v5

    .line 170
    .line 171
    move/from16 v18, v7

    .line 172
    .line 173
    invoke-direct/range {v8 .. v18}, Lje;-><init>(ILjava/lang/String;IIIIIIII)V

    .line 174
    .line 175
    .line 176
    invoke-virtual {v4, v8}, Ljava/util/ArrayList;->add(Ljava/lang/Object;)Z

    .line 177
    .line 178
    .line 179
    goto :goto_1

    .line 180
    :cond_6
    invoke-virtual {v4}, Ljava/util/ArrayList;->isEmpty()Z

    .line 181
    .line 182
    .line 183
    move-result v0

    .line 184
    if-nez v0, :cond_7

    .line 185
    .line 186
    invoke-interface {v3}, Lfm0;->a()I

    .line 187
    .line 188
    .line 189
    move-result v0

    .line 190
    invoke-interface {v3}, Lfm0;->b()I

    .line 191
    .line 192
    .line 193
    move-result v5

    .line 194
    invoke-interface {v3}, Lfm0;->c()Ljava/util/List;

    .line 195
    .line 196
    .line 197
    move-result-object v3

    .line 198
    invoke-static {v0, v5, v3, v4}, Lie;->f(IILjava/util/List;Ljava/util/List;)Lie;

    .line 199
    .line 200
    .line 201
    move-result-object v5

    .line 202
    goto :goto_2

    .line 203
    :cond_7
    const/4 v5, 0x0

    .line 204
    :goto_2
    invoke-static {v1}, Ljava/lang/Integer;->valueOf(I)Ljava/lang/Integer;

    .line 205
    .line 206
    .line 207
    move-result-object v0

    .line 208
    invoke-virtual {v2, v0, v5}, Ljava/util/HashMap;->put(Ljava/lang/Object;Ljava/lang/Object;)Ljava/lang/Object;

    .line 209
    .line 210
    .line 211
    return-object v5
.end method
